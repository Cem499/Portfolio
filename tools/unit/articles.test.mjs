// The German and English version of every text page must have the same structure.
import assert from 'node:assert/strict'
import test from 'node:test'
import { articlePaths } from '../../src/data/articlePaths.js'
import { articles } from '../../src/data/articles.js'

const shape = (value) => {
  if (Array.isArray(value)) return value.map(shape)
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, shape(v)]))
  return typeof value
}

test('articles: one entry per path, same structure in DE and EN, no broken values', () => {
  assert.deepEqual(articles.map((article) => article.id), Object.keys(articlePaths))
  for (const article of articles) {
    assert.deepEqual(shape(article.de), shape(article.en), article.id)
    assert.doesNotMatch(JSON.stringify(article), /undefined|NaN|null/, article.id)
  }
})
