# Cermac Baby II – Jogo da memória

Jogo da memória com a turma Cermac Baby II do Matteo.
- Ao virar uma carta aparece a foto da criança (sem som).
- Ao acertar o par, as duas cartas mostram a animação da criança e a voz fala o nome dela.
- No final: fogos de artifício e "Good job, baby boy!".
- Tamanhos: 2×3, 3×4, 4×4, 4×5 e 4×6 (turma toda). O Matteo sempre aparece no jogo.
- Funciona em retrato e paisagem (iPhone, iPad com iOS 15, Galaxy S10 e computador).

## Arquivos
- `assets/verso.jpg` – verso das cartas
- `assets/fotos/<nome>.jpg` – foto parada de cada criança
- `assets/videos/<nome>.mp4` – animação (feita a partir dos GIFs)
- `assets/vozes/<nome>.mp3` – voz com o nome
- `assets/vozes/good-job.mp3` – fala do final do jogo

Para trocar uma foto, animação ou voz, substitua o arquivo mantendo o mesmo nome.
Para adicionar uma criança, coloque os 3 arquivos e acrescente o nome na lista `KIDS` do `index.html`.
A cada atualização, aumente `VERSION` no `index.html` (aparece no canto da tela).

## Publicar no GitHub Pages (repositório my-apps)
Copie esta pasta para dentro do repositório `my-apps` e envie:
```
git add memoria-cermac-baby-2
git commit -m "Cermac Baby II v1.0.0"
git push
```
O jogo fica em `https://lema1404.github.io/my-apps/memoria-cermac-baby-2/`.
No iPad/iPhone: abra no Safari → Compartilhar → Adicionar à Tela de Início.
