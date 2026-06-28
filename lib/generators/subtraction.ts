import { Difficulty } from '@/types/math'
import { getRange } from './range'
import { random } from './random'

export function generateSubtraction(difficulty: Difficulty) {
  const [min, max] = getRange(difficulty)

  let a = random(min, max)
  let b = random(min, max)

  if (b > a) {
    ;[a, b] = [b, a]
  }

  return {
    question: `${a} - ${b}`,
    answer: a - b,
  }
}
