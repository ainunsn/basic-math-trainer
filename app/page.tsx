'use client'

import StatsChart from '@/components/StatsChart'
import { getHistory } from '@/lib/storage'
import { SessionHistory } from '@/types/math'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Home() {
  const [history, setHistory] = useState<SessionHistory[]>([])

  useEffect(() => {
    setHistory(getHistory())
  }, [])

  const totalSessions = history.length

  const totalQuestions = history.reduce((acc, session) => acc + session.results.length, 0)

  const totalCorrect = history.reduce((acc, session) => acc + session.results.filter((r) => r.isCorrect).length, 0)

  const accuracy = totalQuestions === 0 ? 0 : (totalCorrect / totalQuestions) * 100

  const averageTime = history.flatMap((s) => s.results).reduce((acc, r) => acc + r.solveTimeMs, 0) / totalQuestions || 0

  const chartData = history.map((session, index) => ({
    session: `S${index + 1}`,
    average: (session.results.filter((s) => s.isCorrect).length / session.results.length) * 100,
  }))

  console.log(chartData, 'g')

  return (
    <main className='flex min-h-screen items-center justify-center'>
      <div>
        <div className='space-y-6 text-center'>
          <h1 className='text-5xl font-bold'>Math Trainer</h1>

          <p className='text-gray-500'>Improve your mental math skills.</p>

          <div className='flex justify-center gap-4'>
            <Link href='/start' className='rounded bg-black px-6 py-3 text-white'>
              Start
            </Link>
          </div>
        </div>
        <div className='mt-4'>
          <div className='grid gap-4 md:grid-cols-4'>
            <div className='rounded-lg border p-4'>
              <p className='text-sm text-gray-500'>Sessions</p>
              <p className='text-3xl font-bold'>{totalSessions}</p>
            </div>

            <div className='rounded-lg border p-4'>
              <p className='text-sm text-gray-500'>Questions</p>
              <p className='text-3xl font-bold'>{totalQuestions}</p>
            </div>

            <div className='rounded-lg border p-4'>
              <p className='text-sm text-gray-500'>Accuracy</p>
              <p className='text-3xl font-bold'>{accuracy.toFixed(0)}%</p>
            </div>

            <div className='rounded-lg border p-4'>
              <p className='text-sm text-gray-500'>Average Time</p>
              <p className='text-3xl font-bold'>{(averageTime / 1000).toFixed(2)}s</p>
            </div>
          </div>

          <div className='mt-10 rounded-lg border p-6'>
            <h2 className='mb-4 text-xl font-semibold'>Accuracy Percentage (%)</h2>

            <StatsChart data={chartData} />
          </div>
        </div>
      </div>
    </main>
  )
}
