import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base는 GitHub Actions에서 --base 플래그로 자동 주입됩니다.
export default defineConfig({
  plugins: [react()],
})
