import { it, expect } from 'vitest'
import { sum } from '~/src/utils/sum'

describe('sum function', () => {

  it('adds 1 + 2 to equal 3', () => {
    expect(sum(1, 2)).toBe(3)
  })

  it('adds negative numbers', () => {
    expect(sum(-1, -2)).toBe(-3)
  })

})