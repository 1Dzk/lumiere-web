# lumiere-web

Frontend do Lumiere — catálogo de filmes e séries com onde assistir, inspirado no
[JustWatch](https://br.justwatch.com/br). React + Vite + Tailwind CSS, consumindo o
[gateway do backend Lumiere](https://github.com/1Dzk/lumiere) via HTTP.

## Regra de domínio

Navegar o catálogo (buscar, ver em alta, abrir detalhe e streamings de um título) é **público**,
sem login. Uma conta só é exigida para favoritar um título, adicionar à lista de desejos (aviso
quando chegar em algum streaming) ou seguir um serviço de streaming.

## Rodando localmente

Pré-requisito: o backend do Lumiere rodando (`docker compose up -d` no repo `lumiere`), expondo o
gateway em `http://localhost:8080`.

```bash
npm install
cp .env.example .env   # ajuste VITE_API_BASE_URL se o gateway não estiver em localhost:8080
npm run dev
```

Abre em `http://localhost:5173`.

## Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

- `src/api/` — client HTTP (`fetch`) por domínio (auth, catálogo, favoritos, desejos,
  streamings seguidos, notificações), com tratamento uniforme do contrato de erro do backend
  (`{status, mensagem, erros?}`).
- `src/context/` — estado global: sessão (`AuthContext`, persistida em `localStorage`),
  favoritos/desejos/streamings do usuário logado (`LibraryContext`), toasts de erro/sucesso
  (`ToastContext`) e abertura do modal de login (`ModalContext`).
- `src/components/` — peças de UI reutilizáveis (card de título, grid, badge de streaming, modal
  de login/registro, nav de abas, seção protegida por login).
- `src/pages/` — uma por rota: catálogo/busca, detalhe de título, favoritos, desejos, streamings
  seguidos e notificações.

## Limitações conhecidas

- `GET /notificacoes/enviadas` no backend não é autenticado nem filtrado por usuário — o front
  busca tudo e filtra pelo `usuarioId` do usuário logado.
- Sem paginação em nenhuma lista (catálogo, favoritos, desejos) — aceitável para o volume de dados
  de demonstração.
