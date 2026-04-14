# 🚀 Guia de Deployment — MG Advocacia

## Checklist Pré-Deployment

### ✅ Verificações Técnicas
- [ ] Testar em mobile (iPhone, Android)
- [ ] Testar em navegadores: Chrome, Firefox, Safari, Edge
- [ ] Verificar console para erros JS
- [ ] Verificar responsividade (768px, 900px, 1200px)
- [ ] Testar todos os links internos (#âncoras)
- [ ] Testar links WhatsApp
- [ ] Testar formulário
- [ ] Verificar carregamento de imagens

### ✅ SEO & Performance
- [ ] Usar Lighthouse (DevTools → F12 → Lighthouse)
- [ ] Score mínimo: Performance 80+, Accessibility 90+, SEO 90+
- [ ] Testar em WebPageTest.org
- [ ] Verificar Core Web Vitals
- [ ] Minificar CSS e JS em produção
- [ ] Otimizar imagens (TinyPNG, ImageOptim)

### ✅ Conteúdo
- [ ] Trocar número WhatsApp (js/main.js)
- [ ] Trocar endereço (index.html)
- [ ] Trocar OAB/SP (index.html, funcionarios.html)
- [ ] Adicionar fotos reais dos funcionários (img/equipe/)
- [ ] Adicionar logo real (img/logo.png)
- [ ] Revisar textos para erros
- [ ] Adicionar favicon (img/favicon.ico)

### ✅ Segurança
- [ ] Ativar HTTPS (certificado SSL/TLS)
- [ ] Verificar .htaccess está em produção
- [ ] Configurar headers de segurança
- [ ] Não expor informações sensíveis

---

## 📦 Minificação (Antes de Deploy)

### Option 1: Usando Node.js (recomendado)

```bash
# Instalar ferramentas
npm install -g csso-cli terser

# Minificar CSS
csso css/style.css --output css/style.min.css

# Minificar JS
terser js/main.js --output js/main.min.js --compress --mangle

# Atualizar HTML para usar versões minificadas
# <link rel="stylesheet" href="css/style.min.css">
# <script src="js/main.min.js" defer></script>
```

### Option 2: Usando Online Tools
- CSS: https://cssminifier.com/
- JS: https://www.minifycode.com/javascript-minifier/

---

## 🖼️ Otimização de Imagens

### Redimensionar
```bash
# Usando ImageMagick
convert img/equipe/foto.jpg -quality 85 -resize 500x500 img/equipe/foto-otimizado.jpg

# Ou TinyPNG (app online)
```

### Converter para WebP
```bash
cwebp img/logo.png -o img/logo.webp
cwebp img/equipe/foto.jpg -o img/equipe/foto.webp
```

### Usar em HTML com fallback
```html
<picture>
  <source srcset="img/logo.webp" type="image/webp">
  <img src="img/logo.png" alt="MG Advocacia" width="320" height="80">
</picture>
```

---

## 🔧 Configuração do Servidor

### Apache (hospedagem compartilhada)
1. ✅ Arquivo `.htaccess` já preparado
2. Deixar na raiz: `/public_html/.htaccess`
3. Ativar `mod_rewrite`, `mod_deflate`, `mod_expires`
4. Verificar com host: "Suportam Apache modules?"

### Nginx (VPS/Dedicated)
```nginx
# nginx.conf
gzip on;
gzip_types text/css application/javascript;
gzip_min_length 1000;

# Cache
expires 1y (para assets)
add_header Cache-Control "max-age=31536000, immutable";

# Headers de segurança
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "SAMEORIGIN" always;
```

### Node.js/Express (app dinâmica)
```javascript
const compression = require('compression');
const express = require('express');
const app = express();

app.use(compression());
app.use(express.static('public', {
  maxAge: '1y',
  etag: false
}));
```

---

## 📊 Monitoramento Pós-Deployment

### Google Analytics 4
```html
<!-- Adicionar antes de </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Web Vitals Monitoring
```javascript
// Adicionar ao js/main.js
if ('web-vital' in window) {
  import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
    getCLS(console.log);
    getFID(console.log);
    getFCP(console.log);
    getLCP(console.log);
    getTTFB(console.log);
  });
}
```

### Email Alerts
- Uptime Monitoring: UptimeRobot, Pingdom
- Error Tracking: Sentry, Rollbar
- Notificações: Slack, email

---

## 🚨 Se Algo Quebrar

### Debug Checklist
```bash
# Console do navegador (F12)
# 1. Network tab — vem algum arquivo em red?
# 2. Console — há erros JavaScript?
# 3. Performance tab — identifica gargalos?

# Server-side
# 1. .htaccess está correto?
# 2. Extensões Apache ativas? (mod_rewrite, mod_deflate)
# 3. Permissões de arquivo corretas? (644 para arquivos, 755 para pastas)
# 4. Limite de memória PHP suficiente?
```

---

## 📈 Plano de Manutenção

**Semanal:**
- [ ] Verificar uptime (UptimeRobot)
- [ ] Revisar Google Analytics
- [ ] Testar WhatsApp link

**Mensal:**
- [ ] Backup completo
- [ ] Verificar logs de error
- [ ] Atualizar plugins (se houver)
- [ ] Testar formulário

**Trimestral:**
- [ ] Rodadas Lighthouse completas
- [ ] Teste de segurança
- [ ] Auditoria SEO
- [ ] Review de conteúdo

---

## 🎯 Métricas de Sucesso

| Métrica | Meta |Ferramenta |
|---------|------|-----------|
| Lighthouse Performance | 90+ | DevTools |
| Lighthouse SEO | 90+ | DevTools |
| Lighthouse Accessibility | 90+ | DevTools |
| Page Load Time | < 3s | GTmetrix, WebPageTest |
| FCP | < 1.8s | Lighthouse |
| LCP | < 2.5s | Lighthouse |
| CLS | < 0.1 | Lighthouse |
| Mobile Score | 90+ | PageSpeed Insights |

---

## 📞 Suporte & Recursos

- **Issues:** GitHub Issues, Sentry
- **Documentação:** OTIMIZACOES.md
- **DevTools:** F12 no navegador
- **Testing:** Lighthouse, WebPageTest, GTmetrix
- **Resources:**
  - https://web.dev/performance/
  - https://developers.google.com/search
  - https://www.w3.org/WAI/

---

**Última atualização:** 13 de abril de 2026
