import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: 'autoUpdate',
            manifest: {
                name: 'WhatsApp Clone PWA',
                short_name: 'WhatsApp Clone',
                description: 'A WhatsApp-like progressive web app',
                theme_color: '#25D366',
                icons: [
                    {
                        src: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg',
                        sizes: '192x192',
                        type: 'image/svg+xml'
                    },
                    {
                        src: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg',
                        sizes: '512x512',
                        type: 'image/svg+xml'
                    }
                ]
            }
        })
    ],
});
