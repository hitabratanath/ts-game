// app/page.tsx
'use client';

import Link from 'next/link';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { questions } from '@/questions/questions';

export default function HomePage() {
  return (
    <main className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">
        TypeScript Coding Challenges
      </h1>
      <div className="grid gap-4">
        {questions.map((q) => (
          <Link key={q.id} href={`/questions/${q.id}`}>
            <Card className="hover:shadow-lg hover:scale-[1.02] transition-transform duration-200 cursor-pointer border border-border">
              <CardHeader>
                <CardTitle className="text-xl font-semibold">
                  {q.title}
                </CardTitle>
                <CardDescription>{q.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
