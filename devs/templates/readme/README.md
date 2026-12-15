# README

Todo repositório da organização abre com o mesmo README: o **banner**, uma **descrição
rasa** do que é o projeto e **como clonar e começar a codar**. O resto (arquitetura,
operação, armadilhas) mora no `AGENTS.md`, em `docs/` ou no README de cada app, e o
README da raiz só linka.

## O modelo

````markdown
<p align="center"><img src=".github/assets/banner.png" alt="<Produto>" width="100%"></p>

# <repositório>

<1–2 frases: o que é e para quem.>

**Stack:** <uma linha, só o principal>

## Começando

**Requisitos:** Node <versão> (`.nvmrc`) · pnpm <versão> (`packageManager`) · Docker

```bash
git clone git@github.com:Softilux-Desenvolvimento-de-Sistemas/<repositório>.git
cd <repositório>
pnpm install
cp apps/<app>/.env.example apps/<app>/.env
docker compose up -d
pnpm dev
```

Web em http://localhost:3000 · API em http://localhost:3333

## Estrutura

| Pasta | Pacote | O que é |
| --- | --- | --- |
| `apps/api` | `@<produto>/api` | <uma linha> |
| `apps/web` | `@<produto>/web` | <uma linha> |

## Mais

- [AGENTS.md](AGENTS.md): convenções, comandos e armadilhas
- [docs/adr/](docs/adr/): decisões
- Deploy: `deploy --<repositório>` na VM, pelo repositório `ops`
````

- **Estrutura** só em monorepo. **Deploy** só no que sobe pelo `ops`.
- Sem badge, sem emoji, sem lista de funcionalidades. O "Começando" é o caminho do clone
  até o projeto rodando, com os comandos que existem de verdade no repositório.
- Conteúdo longo (runbook, release, histórico) vai para `docs/<tema>.md` com um link em **Mais**.

## O banner

PNG de 2560×640 em `.github/assets/banner.png`: fundo escuro do perfil da organização,
nome e frase à esquerda, logo do produto no canto direito. Repositório que não é um
produto usa o símbolo da Softilux (`logos/softilux.png`).

Para gerar o de um repositório novo, acrescente uma linha em
[`banner/banners.json`](banner/banners.json) e rode, de dentro de `banner/`:

```bash
npm install
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD:/gen" -w /gen \
  mcr.microsoft.com/playwright:v1.49.1-noble node render.mjs <nome>
npm run optimize            # paleta com dither: ~90 KB em vez de ~350 KB
```

E copie `out/<nome>.png` para `.github/assets/banner.png` do repositório.

O container é o caminho porque o Chromium do Playwright precisa de bibliotecas do
sistema que a máquina de dev nem sempre tem. Com elas instaladas, `npx playwright-core
install chromium-headless-shell` e `npm run render -- <nome>` também servem.

---

← [Voltar aos Templates](../README.md)
