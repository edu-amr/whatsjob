<div align="center">
  <img alt="WhatsJob" src="public/images/logo.png" width="100" height="100">
  <h3>Vagas de TI direto no seu WhatsApp</h3>
</div>

Plataforma open source em [whatsjob.com.br](https://whatsjob.com.br). A versão 2 está sendo
reconstruída com Next.js, SQLite e Baileys.

## Rodando localmente

Requer Node 24. Não precisa de Docker nem de servidor de banco.

```bash
npm install
cp .env.example .env
npm run dev
```

## Scripts

| Script                | O que faz                            |
| --------------------- | ------------------------------------ |
| `npm run check`       | Tipos, lint, formatação e testes     |
| `npm run lint:fix`    | Corrige o que o ESLint consegue      |
| `npm run format`      | Formata com Prettier                 |
| `npm run db:generate` | Gera a migração após mudar o esquema |

## Commits

[Conventional Commits](https://www.conventionalcommits.org), validados no `commit-msg`:
`feat(bot): responde busca de vagas`.
