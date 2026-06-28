import { Difficulty } from '@/types/math'
import { random } from './random'

export function generateMultiplication(difficulty: Difficulty) {
  let max = 10

  if (difficulty === 'medium') {
    max = 20
  }

  if (difficulty === 'hard') {
    max = 50
  }

  const a = random(1, max)
  const b = random(1, max)

  return {
    question: `${a} × ${b}`,
    answer: a * b,
  }
}
