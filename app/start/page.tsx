'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Difficulty, Operation } from '@/types/math'
import { saveSettings } from '@/lib/storage'

export default function StartPage() {
  const router = useRouter()

  const [difficulty, setDifficulty] = useState<Difficulty>('beginner')

  const [operation, setOperation] = useState<Operation>('mixed')

  const [totalQuestions, setTotalQuestions] = useState(10)

  function startGame() {
    saveSettings({
      difficulty,
      operation,
      totalQuestions,
    })

    router.push('/practice')
  }

  return (
    <main className='flex min-h-screen items-center justify-center p-4'>
      <div className='w-full max-w-md space-y-6 rounded-xl border p-8 shadow'>
        <h1 className='text-3xl font-bold'>New Session</h1>

        <div>
          <label className='mb-2 block'>Difficulty</label>

          <select
            className='w-full rounded border p-2'
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty)}
          >
            <option value='beginner'>Beginner</option>
            <option value='easy'>Easy</option>
            <option value='medium'>Medium</option>
            <option value='hard'>Hard</option>
            <option value='expert'>Expert</option>
          </select>
        </div>

        <div>
          <label className='mb-2 block'>Operation</label>

          <select
            className='w-full rounded border p-2'
            value={operation}
            onChange={(e) => setOperation(e.target.value as Operation)}
          >
            <option value='mixed'>Mixed</option>
            <option value='addition'>Addition</option>
            <option value='subtraction'>Subtraction</option>
            <option value='multiplication'>Multiplication</option>
            <option value='division'>Division</option>
          </select>
        </div>

        <div>
          <label className='mb-2 block'>Questions</label>

          <select
            className='w-full rounded border p-2'
            value={totalQuestions}
            onChange={(e) => setTotalQuestions(Number(e.target.value))}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>

        <button onClick={startGame} className='w-full rounded bg-black py-3 text-white'>
          Start
        </button>
      </div>
    </main>
  )
}
