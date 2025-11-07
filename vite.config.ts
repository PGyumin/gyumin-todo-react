import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT:
// 1) If deploying to https://{USER}.github.io/{REPO}/, set base to '/{REPO}/'.
// 2) For local dev, this value doesn't matter.
const repoName = process.env.REPO_NAME || 'todo-react-vite'

export default defineConfig({
  base: `/${repoName}/`,
  plugins: [react()],
})
