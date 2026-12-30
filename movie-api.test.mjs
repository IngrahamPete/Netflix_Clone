import test from 'node:test'
import assert from 'node:assert/strict'
import { movieApi } from './movie-api.mjs'

async function call(url, { method = 'GET', token = 'mock-only', request } = {}) {
  const res = { setHeader() {}, end(body) { this.body = JSON.parse(body) } }
  await movieApi(token, request)({ method, url }, res)
  return res
}

test('only fixed catalogue paths and numeric video IDs reach the upstream', async () => {
  const urls = []
  const request = async (url, options) => {
    urls.push(url.href)
    assert.equal(options.headers.Authorization, 'Bearer mock-only')
    assert.equal(options.redirect, 'error')
    return { ok: true, json: async () => ({ results: [{ id: 1 }] }) }
  }
  for (const path of ['/now_playing', '/popular', '/upcoming', '/top_rated', '/15/videos']) {
    const res = await call(path + '?unrelated=ignored', { request })
    assert.equal(res.statusCode, 200)
    assert.deepEqual(res.body, { results: [{ id: 1 }] })
  }
  assert.equal(urls.length, 5)
  assert.equal(urls[1], 'https://api.themoviedb.org/3/movie/popular?language=en-US&page=1')
  assert.equal(urls[4], 'https://api.themoviedb.org/3/movie/15/videos?language=en-US')
})

test('rejects unsupported routes and missing configuration before fetching', async () => {
  let calls = 0
  const request = () => { calls += 1 }
  for (const url of ['/other', '/123', '//other', '/a/videos', '/15/videos/extra']) {
    assert.equal((await call(url, { request })).statusCode, 404)
  }
  assert.equal((await call('/popular', { request, method: 'POST' })).statusCode, 405)
  assert.equal((await call('/popular', { request, token: '' })).statusCode, 503)
  assert.equal(calls, 0)
})

test('upstream failures and unexpected JSON return a generic error', async () => {
  for (const request of [
    async () => ({ ok: false }),
    async () => ({ ok: true, json: async () => ({}) }),
    async () => { throw new Error('mock-only') },
  ]) {
    const res = await call('/popular', { request })
    assert.equal(res.statusCode, 502)
    assert.equal(JSON.stringify(res.body).includes('mock-only'), false)
  }
})
