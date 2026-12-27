import { defineConfig } from 'deepsec/config'

export default defineConfig({
  projects: [{
    id: 'corners-apart-web',
    root: '..',
    promptAppend: 'Read-only defensive review of the local browser game. Focus on save integrity and handling of localStorage and DOM updates in Corners Apart.html. Do not exercise external services or run exploits.',
  }],
})
