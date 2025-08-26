import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    css: {
        devSourcemap: true, // 개발 모드에서 소스맵 활성화
        preprocessorOptions: {
            scss: {
                // SCSS 전역 변수나 설정이 있다면 여기에 추가
                // additionalData: `@import "src/styles/variables.scss";`,

                // SCSS 컴파일러 옵션
                sassOptions: {
                    outputStyle: "expanded",
                },
            },
        },
    },
    // build: {
    //     sourcemap: true, // 빌드 시에도 소스맵 생성
    //     cssSourcemap: true, // CSS 빌드 시 소스맵
    // },
});
