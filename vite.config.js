import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/math-inquiry-workbook/',
  plugins: [react()],
  server: {
    port: 3000,
    open: false
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // React 코어를 별도 vendor 청크로 분리 (캐시 최적화)
          'vendor-react': ['react', 'react-dom'],
          // KaTeX 수학 렌더링 엔진을 별도 청크로 분리
          'vendor-katex': ['katex'],
          // Lucide 아이콘 라이브러리를 별도 청크로 분리
          'vendor-icons': ['lucide-react'],
        }
      }
    }
  }
});
