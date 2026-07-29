# Atenção em Jogo

Aplicativo responsivo de jogos curtos para praticar atenção visual, memória de
trabalho e controle da resposta. A experiência foi desenhada para crianças com
mediação de um adulto, sem anúncios, cronômetros punitivos ou comparação entre
usuários.

## O que o aplicativo oferece

- Três jogos com níveis Leve, Médio e Desafio.
- Rodadas curtas, instruções objetivas e alvos de toque confortáveis.
- Histórico local com precisão, tempo e tentativas reais de cada rodada.
- Orientações para adultos e linguagem que não substitui avaliação clínica.
- Layout adaptado a celular, tablet e desktop.
- Instalação como PWA, navegação em tela cheia e suporte offline.
- Dados armazenados somente no navegador do aparelho.

## Desenvolvimento

Requer Node.js 20 ou superior.

```bash
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Antes de publicar:

```bash
npm run lint
npm run build
```

## PWA

O manifesto é gerado por `app/manifest.ts`. O service worker fica em
`public/sw.js` e pré-armazenha as rotas principais, os ícones e os arquivos
estáticos necessários para a experiência offline.

Para que a instalação seja oferecida pelo navegador, a versão publicada precisa
usar HTTPS. No iPhone ou iPad, use **Compartilhar → Adicionar à Tela de Início**.
No Android e em navegadores compatíveis no computador, use **Instalar
aplicativo**.

Ao alterar rotas ou ativos do app shell, incremente `CACHE_VERSION` no service
worker para substituir os caches anteriores.

## Limites responsáveis

Os resultados descrevem apenas o desempenho dentro de cada rodada. Eles não
medem desenvolvimento, não estabelecem diagnóstico e não substituem avaliação
ou acompanhamento profissional.
