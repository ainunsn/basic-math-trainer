'use client'

import { useEffect, useState } from 'react'
import { ProblemResult } from '@/types/math'
import Link from 'next/link'

export default function ResultPage() {
  const [results, setResults] = useState<ProblemResult[]>([])

  useEffect(() => {
    const data = localStorage.getItem('latestSession')

    if (data) {
      setResults(JSON.parse(data))
    }
  }, [])

  const correct = results.filter((r) => r.isCorrect).length

  const average = results.reduce((acc, curr) => acc + curr.solveTimeMs, 0) / results.length || 0

  return (
    <main className='flex min-h-screen items-center justify-center p-4'>
      <div className='w-full max-w-xl space-y-6 rounded-xl border p-8'>
        <h1 className='text-4xl font-bold'>Session Complete 🎉</h1>
        <Link href='/' className='block rounded bg-black py-3 text-center text-white'>
          Back to Home
        </Link>

        <div>
          Correct: {correct}/{results.length}
        </div>

        <div>Average Time: {(average / 1000).toFixed(2)} sec</div>

        <div className='space-y-2'>
          {results.map((r, i) => (
            <div key={i} className={`rounded border p-3 ${r.isCorrect ? 'border-green-500' : 'border-red-500'}`}>
              <div>{r.question}</div>

              <div>Your answer: {r.userAnswer}</div>

              <div>Correct answer: {r.correctAnswer}</div>

              <div>{(r.solveTimeMs / 1000).toFixed(2)} sec</div>
            </div>
          ))}
        </div>

        <Link href='/practice' className='block rounded bg-black py-3 text-center text-white'>
          Try Again
        </Link>
      </div>
    </main>
  )
}
