import { Difficulty, Operation } from '@/types/math'

import { generateAddition } from './addition'
import { generateSubtraction } from './subtraction'
import { generateMultiplication } from './multiplication'
import { generateDivision } from './division'

export function generateProblem(difficulty: Difficulty, operation: Operation) {
  if (operation === 'addition') {
    return generateAddition(difficulty)
  }

  if (operation === 'subtraction') {
    return generateSubtraction(difficulty)
  }

  if (operation === 'multiplication') {
    return generateMultiplication(difficulty)
  }

  if (operation === 'division') {
    return generateDivision(difficulty)
  }

  const operations = [generateAddition, generateSubtraction, generateMultiplication, generateDivision]

  const generator = operations[Math.floor(Math.random() * operations.length)]

  return generator(difficulty)
}
