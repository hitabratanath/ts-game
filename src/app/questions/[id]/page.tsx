// app/questions/[id]/page.tsx
'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Editor from '@monaco-editor/react';
import * as ts from 'typescript';
import { questions } from '@/questions/questions';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/context/ThemeContext';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { getFunctionName } from '@/lib/utils';

export default function QuestionPage() {
  const { id } = useParams();
  const question = questions.find((q) => q.id === Number(id));
  const { theme } = useTheme();

  const [code, setCode] = useState(question?.starterCode || '');
  const [result, setResult] = useState('');

  const runCode = () => {
    if (!question) return;
    const compiled = ts.transpile(code);
    try {
      const userFunc = new Function(
        `${compiled}; return ${getFunctionName(question.starterCode)};`
      )();
      const outputs = question.tests.map((test) => {
        const output = userFunc(...test.input);
        return output === test.expected
          ? `✅ Pass for input ${JSON.stringify(test.input)}`
          : `❌ Fail for input ${JSON.stringify(test.input)} (got ${output})`;
      });
      setResult(outputs.join('\n'));
    } catch (err) {
      setResult('Error: ' + err);
    }
  };

  if (!question) return <div className="p-6">Question not found.</div>;

  return (
    <main className="max-w-4xl mx-auto p-6 space-y-4">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">{question.title}</h1>
        <Link href={'/'}>
          <ArrowLeft size={24} color="white" />
        </Link>
      </div>
      <p className="text-muted-foreground">{question.description}</p>

      <Editor
        height="300px"
        defaultLanguage="typescript"
        value={code}
        onChange={(val) => setCode(val || '')}
        theme={theme}
      />

      <Button variant="default" onClick={runCode}>
        Run Code
      </Button>

      <pre className="mt-4 p-3 bg-gray-900 text-white rounded-lg whitespace-pre-wrap">
        {result}
      </pre>
    </main>
  );
}
