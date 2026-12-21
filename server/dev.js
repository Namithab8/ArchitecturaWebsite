import { createServer } from 'vite'
import { createServer as createHttpServer } from 'node:http'
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { handleEnquiry } from '../api/enquiry.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// Minimal .env / .env.local loader (no extra dependency).
// .env.local values take precedence over .env; real environment variables win over both.
function parseEnvFile(path) {
  if (!existsSync(path)) return {}
  const vars = {}
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
    if (match && !line.trim().startsWith('#')) {
      vars[match[1]] = match[2].replace(/^["']|["']$/g, '')
    }
  }
  return vars
}

const fileEnv = { ...parseEnvFile(resolve(root, '.env')), ...parseEnvFile(resolve(root, '.env.local')) }
for (const [key, value] of Object.entries(fileEnv)) {
  if (process.env[key] === undefined) process.env[key] = value
}

const vite = await createServer({
  root,
  server: { middlewareMode: true },
  appType: 'spa',
})

const server = createHttpServer((req, res) => {
  const url = new URL(req.url, 'http://localhost')

  if (url.pathname === '/api/enquiry') {
    if (req.method !== 'POST') {
      res.writeHead(405, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: false, error: 'Method not allowed.' }))
      return
    }
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
      if (raw.length > 1_000_000) req.destroy()
    })
    req.on('end', async () => {
      let body
      try {
        body = JSON.parse(raw)
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ ok: false, error: 'Invalid request body.' }))
        return
      }
      try {
        const result = await handleEnquiry(body)
        res.writeHead(result.statusCode, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify(result.body))
      } catch {
        res.writeHead(500, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ ok: false, error: 'Internal server error.' }))
      }
    })
    return
  }

  vite.middlewares(req, res)
})

const port = Number(process.env.PORT) || 5173
server.listen(port, () => {
  console.log(`Dev server running at http://localhost:${port}`)
})
