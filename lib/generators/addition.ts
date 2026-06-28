import { Difficulty } from '@/types/math'
import { getRange } from './range'
import { random } from './random'

export function generateAddition(difficulty: Difficulty) {
  const [min, max] = getRange(difficulty)

  const a = random(min, max)
  const b = random(min, max)

  return {
    question: `${a} + ${b}`,
    answer: a + b,
  }
}
