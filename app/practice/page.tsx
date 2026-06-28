'use client'

import { useEffect, useState } from 'react'
import { Difficulty, Operation, ProblemResult } from '@/types/math'
import { generateProblem } from '@/lib/generators/generateProblem'
import { getSettings, saveSession } from '@/lib/storage'

export default function PracticePage() {
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner')
  const [operation, setOperation] = useState<Operation>('mixed')
  const [totalQuestions, setTotalQuestions] = useState(10)
  const [question, setQuestion] = useState<any>(null)
  const [answer, setAnswer] = useState('')
  const [index, setIndex] = useState(1)
  const [results, setResults] = useState<ProblemResult[]>([])
  const [startTime, setStartTime] = useState(Date.now())

  useEffect(() => {
    const settings = getSettings()

    setDifficulty(settings.difficulty)
    setOperation(settings.operation)
    setTotalQuestions(settings.totalQuestions)

    setQuestion(generateProblem(settings.difficulty, settings.operation))
  }, [])

  const submit = () => {
    if (answer === '') {
      return
    }
    const elapsed = Date.now() - startTime

    const userAnswer = Number(answer)

    const result: ProblemResult = {
      question: question.question,
      correctAnswer: question.answer,
      userAnswer,
      isCorrect: userAnswer === question.answer,
      solveTimeMs: elapsed,
    }

    const updatedResults = [...results, result]

    setResults(updatedResults)

    if (index >= totalQuestions) {
      localStorage.setItem('latestSession', JSON.stringify(updatedResults))

      saveSession(updatedResults)
      window.location.href = '/result'

      return
    }

    setQuestion(generateProblem(difficulty, operation))

    setAnswer('')
    setIndex((prev) => prev + 1)
    setStartTime(Date.now())
  }

  useEffect(() => {
    setStartTime(Date.now())
  }, [])

  if (!question) {
    return <div className='flex min-h-screen items-center justify-center'>Loading...</div>
  }

  return (
    <main className='flex min-h-screen items-center justify-center p-4'>
      <div className='w-full max-w-md space-y-6 rounded-xl border p-8 shadow'>
        <div className='flex justify-between'>
          <span>
            Question {index}/{totalQuestions}
          </span>
        </div>

        <h1 className='text-center text-4xl font-bold'>{question.question}</h1>

        <input
          type='number'
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              submit()
            }
          }}
          autoFocus
          className='w-full rounded border p-3 text-center text-2xl'
        />

        <button onClick={submit} className='w-full rounded bg-black py-3 text-white'>
          Submit
        </button>
      </div>
    </main>
  )
}
