import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'

// Uygulama sürümü tek kaynaktan: android/app/build.gradle (versionName / versionCode).
// Menüde "Sürüm 2.5 (18)" olarak gösterilir; sürüm yükseltince elle güncellemeye gerek yok.
const appVersion = (() => {
  try {
    const gradle = readFileSync(new URL('./android/app/build.gradle', import.meta.url), 'utf8')
    const name = gradle.match(/versionName\s+"([^"]+)"/)?.[1]
    const code = gradle.match(/versionCode\s+(\d+)/)?.[1]
    return name ? `${name}${code ? ` (${code})` : ''}` : ''
  } catch {
    return ''
  }
})()

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
  },
})
