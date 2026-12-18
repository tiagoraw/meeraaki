# Meeraaki · site

Site one-page da Meeraaki, produtora audiovisual em São Paulo.
Segue o brand kit "Luz que atravessa": fonte M PLUS Rounded 1c, paleta do dia
(orvalho, pólen, pequi, urucum, copaíba, igarapé) e o meio-sol no horizonte.

## Estrutura

```
index.html               página única (português e inglês) com todo o SEO no <head>
assets/css/site.css      estilos, organizados em 10 partes numeradas
assets/js/site.js        textos PT/EN, relógio, projetos, pitch deck e o sol animado
assets/img/marca/        logo, nome, favicon, ícone do celular e imagem de compartilhamento
assets/img/<projeto>/    fotos e capas (showreel, aldeia-rizoma, byd, eventos, re-connected)
assets/video/<projeto>/  vídeos
site.webmanifest         nome e cores do site para celulares
robots.txt, sitemap.xml  o que o Google pode ler e o mapa do site
CNAME                    domínio meeraaki.com para o GitHub Pages
.nojekyll                publica a pasta como está
```

## SEO já pronto

- Título e descrição da página em português (o título muda para inglês no botão en).
- Endereço oficial (`canonical`) e idioma da página.
- Imagem de compartilhamento 1200 × 630 (`og-image.jpg`) para WhatsApp,
  Instagram, LinkedIn, Facebook e X.
- Dados estruturados (schema.org) para o Google: a empresa (serviços, e-mail,
  telefone, cidade, fundador e Behance), o site e o showreel como vídeo.
- `sitemap.xml` com as imagens e o vídeo do showreel, e `robots.txt` liberando tudo.
- Textos alternativos em todas as fotos e nomes em todos os vídeos.
- Títulos em ordem (h1 na abertura, h2 nas seções, h3 nos projetos).

Depois de colocar no ar, cadastre o site no Google Search Console
(search.google.com/search-console) e envie o endereço `https://meeraaki.com/sitemap.xml`.

## Ver no computador

Abra o Terminal nesta pasta e rode `python3 -m http.server 8000`.
Depois acesse http://localhost:8000 no navegador.

## Colocar no ar (GitHub Pages, gratuito)

1. Crie um repositório no GitHub, por exemplo `meeraaki-site`, e envie todo o
   conteúdo desta pasta para ele (pelo GitHub Desktop ou arrastando os
   arquivos em "Add file > Upload files").
2. No repositório: Settings > Pages > Source: "Deploy from a branch",
   branch `main`, pasta `/ (root)`. Salve.
3. Em Settings > Pages > Custom domain, confirme `meeraaki.com` (já está no
   arquivo CNAME) e marque "Enforce HTTPS" quando aparecer.
4. Na Squarespace (Domínios > meeraaki.com > DNS), aponte o domínio:
   - 4 registros A para `@`: 185.199.108.153, 185.199.109.153,
     185.199.110.153, 185.199.111.153
   - 1 registro CNAME para `www`: `<seu-usuario>.github.io`
   Não mexa nos registros MX do e-mail (Google Workspace).
5. A propagação leva de minutos a algumas horas.

Limites do GitHub: arquivos de até 100 MB (o maior aqui tem 30 MB) e site de
até 1 GB (este tem cerca de 215 MB).
