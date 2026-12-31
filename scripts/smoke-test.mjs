import assert from 'node:assert/strict'
import { createServer } from 'vite'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  const render = path => renderToString(React.createElement(MemoryRouter, { initialEntries: [path] }, React.createElement(App)))
  const home = render('/')
  for (const id of ['home', 'about', 'experience', 'skills', 'projects', 'insights', 'achievements', 'contact']) {
    assert.ok(home.includes(`id="${id}"`), `Missing section: ${id}`)
  }
  assert.ok(home.includes('CYRIL AYISU'))
  assert.ok(home.includes('Send Message'))
  assert.ok(render('/projects/mobile-money-fraud-detection').includes('To be confirmed'))
  assert.ok(render('/insights/learning-ict-through-projects').includes('Practical projects give ICT learners'))
  assert.ok(render('/projects/missing').includes('Page not found.'))
  assert.ok(render('/missing').includes('Page not found.'))
  console.log('Portfolio route and content smoke tests passed.')
} finally {
  await server.close()
}
