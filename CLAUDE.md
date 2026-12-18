# Meeraaki Site

Site one-page da **Meeraaki**, produtora audiovisual de São Paulo do Tiago Carvalho (fotógrafo, videomaker e diretor de fotografia).
O nome é **Meeraaki**: dois E e dois A. Se o Tiago escrever "Meraki" ou "Merak", ele quer dizer Meeraaki.

## Como trabalhar com o Tiago

- Responda sempre em **português**.
- **Não acesse o Behance dele** (behance.net/tiagoraw), nem para ver o portfólio. Ele tem medo de que isso derrube o perfil. Um link simples para o Behance dentro do site pode ficar.
- **Antes de usar qualquer ferramenta externa paga** (ElevenLabs, vidIQ, Adobe, etc.), diga quantos créditos ou tokens ela vai consumir e quantos ele tem nessa ferramenta. Espere o ok.
- Em design: **melhore o que já existe, não substitua**. Nada de visual genérico de IA. Tudo tem que parecer único e feito para a Meeraaki.
- Conteúdo principal (logo, títulos) **centralizado**.
- Em rodadas de ajuste, releia as decisões anteriores e mantenha todas, não só o último pedido.
- Antes de dizer que terminou, abra o site no navegador e confira cada parte mudada, rolando para baixo e para cima.
- Cores: **só as do brand kit** (`Brand Kit/Brand Kit Meeraaki.pdf` na pasta meeraaki). Urucum forte é cor de texto, não de fundo.

## Estrutura

```
index.html              página única (PT e EN, troca pelo botão pt/en); SEO completo no <head>
assets/css/site.css     todo o CSS, em 10 partes numeradas
assets/js/site.js       todo o JS: textos PT/EN no objeto T, cores do brand kit no objeto C, sol no canvas #sun
assets/img/<projeto>/   imagens (máx. 2560 px de largura, JPG progressivo q82)
assets/video/<projeto>/ vídeos
CNAME                   meeraaki.com
robots.txt, sitemap.xml, site.webmanifest, .nojekyll, README.md (passo a passo de publicação)
```

Projetos: `showreel`, `aldeia-rizoma`, `byd`, `eventos`, `re-connected` (pitch deck do curta), `marca` (logo, nome, favicon, og-image).

Ver localmente:
```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Marca (brand kit)

- Fonte: **M PLUS Rounded 1c** (pesos 100, 300, 400).
- Paleta: Orvalho `#DCEAE6`, Pólen `#EEF0B4`, Pequi `#F6BE7A`, Urucum `#E9764A`, Copaíba `#1F3D2C`, Igarapé `#12343B`.
  Apoio: Capim `#D6E8C8`, Erva-mate `#6E9A72`, Verde mata `#577F5E`. Texto: Urucum forte `#B5442B`, Espuma `#F6F5EE`.
- Sem rosa nem roxo. Verdes para natureza, laranjas claros para luz.
- Conceito "Luz que atravessa": um meio-sol granulado nasce numa linha de horizonte de 2 px.
- Voz do texto: "a gente", próxima e direta.
- Fotos e vídeos em 16:9, cantos retos. Vídeos verticais (9:16) continuam verticais.
- E-mail de contato do site: contato@meeraaki.com · telefone +55 11 97656-1790.

## Como a abertura funciona (manter)

- A página **abre de noite**: fundo igarapé, sol em urucum e o nome "meeraaki" em espuma logo abaixo do horizonte. O script no `<head>` já pinta o fundo antes do primeiro quadro.
- As frases entram **pelo tempo**, como se o site estivesse carregando (`heroApply`): primeiro o nome desce de trás da linha, depois "são paulo", o título e o texto, com desfoque.
- A abertura fica uns **15% mais baixa** que o centro (`top = ... + H*.15` em `resize`).
- **Ao rolar** (0 a 24% da tela): o fundo vai da noite ao orvalho e o sol do urucum ao igarapé. Ao subir, tudo volta para a noite com o sol laranja.
- **Voo do logo** (0 a 38% da tela): o sol e o nome saem do centro e vão, juntos, exatamente até o logo do menu, no canto superior esquerdo, já na opacidade final (55%). Nos últimos 10% o logo do menu assume sem piscar. O sol e o nome são desenhados **no mesmo canvas**, na mesma conta, para não oscilarem um em relação ao outro.
- A poeira que sai do sol é proporcional ao tamanho do sol e tem sempre a cor do disco.
- Depois do pouso não há sol nas outras seções; o horizonte some no primeiro scroll.
- Sem o link "role ↓".

## Cores do fundo pela página (`measure` → `JOURNEY`)

Orvalho até o showreel → pólen no início de projetos → pequi na Aldeia Rizoma → **urucum** na BYD (com uma pausa) → volta ao pequi e entra no **capim** em "Eventos e conteúdos de marca" → erva-mate → **verde mata** no (Re) Connected → copaíba no Sobre → **igarapé** no contato, o mesmo tom do começo da página. Transições contínuas, sem quebra. O texto troca entre claro e escuro sozinho conforme o fundo.

## Outras decisões (manter)

- Granulado do fundo: opacidade `.045`, o mesmo no site inteiro (o (Re) Connected não tem granulado próprio).
- Showreel: ocupa **80% da largura** no desktop (100% no celular), capa estática com o logo em fundo igarapé, botão "assistir · 1:02"; o clique toca com os controles nativos.
- Eventos e conteúdo de marca: começa **fechado**, com o botão "mostrar tudo".
- Sobre: fluxo "como a gente trabalha" em 6 etapas.
- (Re) Connected: sessão de cinema com o pitch deck; setas sem caixa, sem contador.

## SEO

- `<head>`: título, descrição, canonical, Open Graph e Twitter com `assets/img/marca/og-image.jpg` (1200 × 630, a abertura do site), dados estruturados schema.org (ProfessionalService, WebSite, VideoObject do showreel).
- Ao mudar textos importantes, atualize também a descrição no `<head>` e no JSON-LD.
- `sitemap.xml`: atualize `lastmod` quando publicar mudanças.

## Vídeos

- Qualidade alta, comprimidos sem perda visível.
- **HDR**: o Safari só mostra HDR em **HDR10 (PQ)**. Fonte HDR: HEVC Main 10, tag `hvc1`, BT.2020, SMPTE 2084, com metadados HDR10; sempre com versão SDR H.264 de reserva como segundo `<source>`:
  ```html
  <source src="...hdr.mp4" type='video/mp4; codecs="hvc1.2.4.L150.B0"'>
  <source src="...-sdr.mp4" type='video/mp4; codecs="avc1.640033"'>
  ```
  Vídeos HDR atuais: Aldeia Rizoma (`rizoma-final.mp4`) e LW São Paulo (`ev-lw1/2/3.mp4`).
- Para converter HLG em PQ: `zscale=tin=arib-std-b67:t=smpte2084:pin=bt2020:p=bt2020:min=bt2020nc:m=bt2020nc:npl=1000` e libx265 com `hdr10=1:repeat-headers=1:colorprim=bt2020:transfer=smpte2084:colormatrix=bt2020nc`.
- Os vídeos dos projetos só tocam enquanto estão visíveis (IntersectionObserver).

## Publicação

- Hospedagem grátis no **GitHub Pages** (talvez Cloudflare depois). O Tiago não quer pagar hospedagem no Squarespace.
- O domínio meeraaki.com fica registrado no **Squarespace**. DNS: registros A `@` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 e CNAME `www` → `<usuario>.github.io`.
- **Não mexer nos registros MX**: o e-mail @meeraaki.com roda no Google Workspace.
- Detalhes no `README.md`.
