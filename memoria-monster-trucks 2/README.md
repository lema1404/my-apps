# Memória Monster Trucks – Matteo

Jogo da memória feito para o Matteo, com cartas de Monster Trucks, voz motivacional e fogos de artifício no final.
Funciona no navegador (iPhone, iPad, Android e computador), em retrato e paisagem.

## Publicar no GitHub Pages

1. Crie um repositório novo no GitHub (ex.: `memoria-monster-trucks`).
2. Envie todos os arquivos desta pasta para a raiz do repositório:
   ```
   git init
   git add .
   git commit -m "Primeira versão"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/memoria-monster-trucks.git
   git push -u origin main
   ```
3. No GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Em 1 a 2 minutos o jogo estará em `https://SEU-USUARIO.github.io/memoria-monster-trucks/`.
5. No iPhone/iPad: abra o link no Safari → Compartilhar → **Adicionar à Tela de Início**. No Android: menu do Chrome → **Adicionar à tela inicial**.

## Estrutura

```
index.html          jogo (HTML + CSS + JavaScript)
assets/back.jpg     verso das cartas (logo + MATTEO)
assets/cards/       frentes das cartas (card-01.jpg … card-10.jpg)
.nojekyll           faz o GitHub Pages servir os arquivos como estão
```

## Como atualizar (teste de atualização)

1. Edite o arquivo (por exemplo `index.html`) e mude `const VERSION="1.0.0"` para `"1.0.1"`. A versão aparece pequena no canto inferior direito do jogo.
2. Envie a mudança:
   ```
   git add .
   git commit -m "Versão 1.0.1"
   git push
   ```
3. Espere cerca de 1 minuto e abra o link de novo. Se ainda aparecer a versão antiga, atualize a página ou feche e reabra o app da tela inicial (o navegador guarda cache).

## Adicionar mais cartas

1. Coloque a nova imagem em `assets/cards/` (mesmo formato: 343×512 px, JPG).
2. Inclua o caminho dela na lista `FR` dentro do `index.html`.
3. Cada 2 cartas novas liberam um tamanho maior de tabuleiro; os tamanhos ficam no seletor `<select id="sz">`.

## Observação

As imagens têm marcas e personagens da Hot Wheels/Mattel e de outras franquias. Use o repositório só para uso pessoal e familiar (de preferência privado ou sem divulgar o link).
