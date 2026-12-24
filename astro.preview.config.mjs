// @ts-check
import { defineConfig } from 'astro/config';

// El adaptador de Netlify no proporciona servidor de preview. Solo se sirve el build existente.
export default defineConfig({ output: 'static', outDir: './dist' });
