// Local Vite middleware. Only the server reads the movie provider's token.
const routes = /^\/(?:now_playing|top_rated|popular|upcoming|[0-9]{1,10}\/videos)$/

export function movieApi(token, request = fetch) {
  return async (req, res) => {
    const reply = (code, data) => {
      res.statusCode = code
      res.setHeader('Content-Type', 'application/json')
      res.setHeader('Cache-Control', 'no-store')
      res.end(JSON.stringify(data))
    }
    if (req.method !== 'GET') return reply(405, { error: 'GET required' })
    const path = req.url.split('?')[0]
    if (!routes.test(path)) return reply(404, { error: 'Unknown movie route' })
    if (!token) return reply(503, { error: 'Missing TMDB_READ_TOKEN in local environment' })
    const endpoint = new URL('https://api.themoviedb.org/3/movie' + path)
    endpoint.searchParams.set('language', 'en-US')
    if (!path.endsWith('/videos')) endpoint.searchParams.set('page', '1')
    try {
      const result = await request(endpoint, {
        headers: { Accept: 'application/json', Authorization: 'Bearer ' + token },
        redirect: 'error',
        signal: AbortSignal.timeout(8000),
      })
      if (!result.ok) return reply(502, { error: 'Movie service request failed' })
      const data = await result.json()
      if (!Array.isArray(data.results)) return reply(502, { error: 'Unexpected movie data' })
      return reply(200, { results: data.results })
    } catch {
      return reply(502, { error: 'Movie service unavailable' })
    }
  }
}
