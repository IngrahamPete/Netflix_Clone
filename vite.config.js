import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { movieApi } from './movie-api.mjs'

export default defineConfig(({ mode }) => {
  const { TMDB_READ_TOKEN } = loadEnv(mode, '.', 'TMDB_')
  const attach = (server) => {
    server.middlewares.use('/api/movies', movieApi(TMDB_READ_TOKEN))
  }
  return {
    plugins: [
      react(),
      { name: 'movie-metadata', configureServer: attach, configurePreviewServer: attach },
    ],
  }
})
