import vue from '@vitejs/plugin-vue'
import {defineConfig} from 'vite'
export default defineConfig({plugins:[vue()],base:'./',build:{assetsInlineLimit:6000000,modulePreload:false}})
