/** Gera css/site.css. Depois de editar o index.html, rode: npm run build */
module.exports = Object.assign({ content: ['./index.html'] }, {
      theme: {
        extend: {
          colors: {
            grafite: '#0B0F17', chumbo: '#131A26', metal: '#263042',
            eletrico: '#0088FF', ciano: '#0EA5E9',
            zap: '#16A34A', zaphover: '#15803D',
            prata: '#E2E8F0', prataTexto: '#94A3B8',
          },
          fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], tech: ['Rajdhani', 'Inter', 'sans-serif'], marca: ['Michroma', 'Inter', 'sans-serif'] },
          boxShadow: {
            glow: '0 0 0 1px rgba(0,136,255,.6), 0 10px 40px -10px rgba(0,136,255,.55)',
            zap: '0 10px 30px -8px rgba(22,163,74,.6)',
          },
        },
      },
    });
