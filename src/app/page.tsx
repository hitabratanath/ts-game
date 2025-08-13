'use client';

import { useState } from 'react';
import Editor from '@monaco-editor/react';
import * as ts from 'typescript';
import { questions } from '@/questions/questions';
import { useTheme } from '@/context/ThemeContext';
import ThemeSwitch from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const { theme } = useTheme();
  const [code, setCode] = useState(questions[0].starterCode);
  const [result, setResult] = useState('');

  const runCode = () => {
    const compiled = ts.transpile(code);
    try {
      const userFunc = new Function(`${compiled}; return add;`)();
      const outputs = questions[0].tests.map((test) => {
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

  return (
    <main className="bg-gray-800 min-h-screen p-4">
      <ThemeSwitch />
      <h1 className="mb-2 text-2xl">{questions[0].title}</h1>
      <p className="mb-2">{questions[0].description}</p>

      <Editor
        height="300px"
        defaultLanguage="typescript"
        value={code}
        onChange={(val) => setCode(val || '')}
        theme={theme}
      />
      <Button variant="outline" onClick={runCode}>
        Run Code
      </Button>

      <pre style={{ marginTop: 20, whiteSpace: 'pre-wrap' }}>{result}</pre>
    </main>
  );
}
