import { Difficulty } from '@/types/math'
import { random } from './random'

export function generateDivision(difficulty: Difficulty) {
  let max = 10

  if (difficulty === 'medium') {
    max = 20
  }

  if (difficulty === 'hard') {
    max = 50
  }

  const answer = random(1, max)
  const divisor = random(1, max)

  const dividend = answer * divisor

  return {
    question: `${dividend} ÷ ${divisor}`,
    answer,
  }
}
