import { expect, test } from 'vitest'
import { sum } from '../../src/components/helpers/sum.helper'

test('sum adds two numbers', () => {
  expect(sum(1, 2)).toBe(3)
  expect(sum(-1, 1)).toBe(0)
  expect(sum(0, 0)).toBe(0)
})
