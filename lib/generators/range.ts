import { Difficulty } from '@/types/math'

export function getRange(difficulty: Difficulty) {
  switch (difficulty) {
    case 'easy':
      return [1, 20]

    case 'beginner':
      return [20, 100]

    case 'medium':
      return [100, 1000]

    case 'hard':
      return [1000, 10000]

    case 'expert':
      return [10000, 1000000]

    default:
      return [1, 20]
  }
}
