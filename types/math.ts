export type Difficulty = 'beginner' | 'easy' | 'medium' | 'hard' | 'expert'

export type Operation = 'addition' | 'subtraction' | 'multiplication' | 'division' | 'mixed'

export interface SessionSettings {
  difficulty: Difficulty
  operation: Operation
  totalQuestions: number
}

export interface SessionHistory {
  date: string
  results: ProblemResult[]
}

export interface Problem {
  question: string
  answer: number
}

export interface ProblemResult {
  question: string
  correctAnswer: number
  userAnswer: number
  isCorrect: boolean
  solveTimeMs: number
}

export interface SessionResult {
  difficulty: Difficulty
  operation: Operation
  startedAt: string
  endedAt: string
  averageTimeMs: number
  correctAnswers: number
  wrongAnswers: number
  results: ProblemResult[]
}
