import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const RESUME_FILE = 'Anugraha_PJ_Resume.pdf'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    // The download button renders only when the PDF is really there, so it can never be a dead link.
    __RESUME_FILE__: JSON.stringify(existsSync(resolve(import.meta.dirname, 'public', RESUME_FILE)) ? RESUME_FILE : ''),
  },
})
