import { describe, expect, it } from 'vitest'
import type { Product } from './products.types'
import {
  DEFAULT_FILTERS,
  getCategories,
  getVisibleProducts,
  matchesPrice,
  matchesQuery,
} from './products.logic'

const products: Product[] = [
  { id: 1, name: 'Wireless Mouse', category: 'Tech', price: 25, inStock: true },
  { id: 2, name: 'Standing Desk', category: 'Home', price: 300, inStock: false },
  { id: 3, name: 'USB Hub', category: 'Tech', price: 60, inStock: true },
]

const names = (list: Product[]) => list.map((product) => product.name)

describe('products logic', () => {
  it('lists each category once, in first-seen order', () => {
    expect(getCategories(products)).toEqual(['Tech', 'Home'])
  })

  it('matches price ranges at their boundaries', () => {
    expect(matchesPrice(49.99, 'under-50')).toBe(true)
    expect(matchesPrice(50, '50-100')).toBe(true)
    expect(matchesPrice(100, '50-100')).toBe(true)
    expect(matchesPrice(100, 'over-100')).toBe(false)
    expect(matchesPrice(1000, 'all')).toBe(true)
  })

  it('searches names case-insensitively and ignores extra spaces', () => {
    expect(matchesQuery('Wireless Mouse', '  MOUSE ')).toBe(true)
    expect(matchesQuery('Wireless Mouse', '')).toBe(true)
    expect(matchesQuery('Wireless Mouse', 'desk')).toBe(false)
  })

  it('returns every product with the default filters', () => {
    expect(names(getVisibleProducts(products, DEFAULT_FILTERS))).toEqual([
      'Wireless Mouse',
      'Standing Desk',
      'USB Hub',
    ])
  })

  it('combines category filter and price sorting', () => {
    const visible = getVisibleProducts(products, {
      ...DEFAULT_FILTERS,
      category: 'Tech',
      sort: 'price-desc',
    })
    expect(names(visible)).toEqual(['USB Hub', 'Wireless Mouse'])
  })

  it('does not reorder the original array when sorting', () => {
    getVisibleProducts(products, { ...DEFAULT_FILTERS, sort: 'price-asc' })
    expect(names(products)).toEqual(['Wireless Mouse', 'Standing Desk', 'USB Hub'])
  })
})
