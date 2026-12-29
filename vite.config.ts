import fs from 'node:fs'
import path from 'node:path'
import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {VitePWA} from 'vite-plugin-pwa'

const readTotalMapCount = (): number => {
    const registryPath = path.resolve(__dirname, 'src/features/maps/config/mapRegistry.ts')
    const content = fs.readFileSync(registryPath, 'utf8')
    return (content.match(/\bloadPoints:/g) ?? []).length
}

const TOTAL_MAP_COUNT = readTotalMapCount()

const SDK_VERSION: string = JSON.parse(
    fs.readFileSync(path.resolve(__dirname, 'node_modules/istanbul-open-data-js/package.json'), 'utf8'),
).version

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        {
            name: 'inject-total-map-count',
            transformIndexHtml(html) {
                return html.replaceAll('__TOTAL_MAP_COUNT__', String(TOTAL_MAP_COUNT))
            },
        },
        {
            // istanbul-open-data-js reads its package.json with node:fs in dist/version.js (still true
            // in 0.4.0). Browsers have no node:fs, so inline the installed version at build time.
            name: 'shim-istanbul-sdk-version',
            enforce: 'pre',
            load(id) {
                if (id.endsWith('istanbul-open-data-js/dist/version.js')) {
                    return `export const PACKAGE_VERSION = ${JSON.stringify(SDK_VERSION)};\n`
                }
                return null
            },
        },
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['favicon/favicon.ico', 'favicon/apple-touch-icon.png', 'favicon/favicon.svg'],
            workbox: {
                globPatterns: ['**/*.{js,css,html,woff2}'],
                runtimeCaching: [
                    {
                        urlPattern: /^https:\/\/data\.ibb\.gov\.tr\/api\/.*/i,
                        handler: 'NetworkFirst',
                        options: {
                            cacheName: 'ibb-open-data-api',
                            networkTimeoutSeconds: 8,
                            expiration: {
                                maxEntries: 60,
                                maxAgeSeconds: 24 * 60 * 60,
                            },
                            cacheableResponse: {
                                statuses: [0, 200],
                            },
                        },
                    },
                    {
                        urlPattern: /^https:\/\/([a-z0-9-]+\.)?(tile\.openstreetmap\.org|basemaps\.cartocdn\.com)\/.*/i,
                        handler: 'CacheFirst',
                        options: {
                            cacheName: 'map-tiles-cache',
                            expiration: {
                                maxEntries: 250,
                                maxAgeSeconds: 7 * 24 * 60 * 60,
                            },
                            cacheableResponse: {
                                statuses: [0, 200],
                            },
                        },
                    },
                ],
            },
            manifest: {
                name: 'İstanbul Açık Veri Haritaları',
                short_name: 'İstanbul Haritaları',
                description: `İstanbul Büyükşehir Belediyesi'nin ${TOTAL_MAP_COUNT} farklı açık veri haritasını interaktif olarak keşfedin.`,
                theme_color: '#0284c7',
                background_color: '#0284c7',
                display: 'standalone',
                scope: '/ibb-acikveri-haritalari/',
                start_url: '/ibb-acikveri-haritalari/',
                icons: [
                    {
                        src: 'favicon/web-app-manifest-192x192.png',
                        sizes: '192x192',
                        type: 'image/png',
                        purpose: 'any'
                    },
                    {
                        src: 'favicon/web-app-manifest-512x512.png',
                        sizes: '512x512',
                        type: 'image/png',
                        purpose: 'any'
                    }
                ],
                categories: ['maps', 'utilities', 'productivity'],
                screenshots: [
                    {
                        src: 'favicon/web-app-manifest-512x512.png',
                        sizes: '512x512',
                        type: 'image/png',
                        form_factor: 'wide'
                    }
                ]
            }
        })
    ],
    base: '/ibb-acikveri-haritalari/'
})
