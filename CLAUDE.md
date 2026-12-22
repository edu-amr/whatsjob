# WhatsJob

Bot de WhatsApp que encontra vagas de TI no Brasil, mais um site com as vagas. Um único processo
Next.js, um deploy no Render, SQLite no disco.

## Regras do dono

- Responda em português. Código e identificadores em inglês, textos ao usuário em pt-BR.
- Código simples, que um humano consiga manter. Sem comentários desnecessários.
- Organização por assunto, arquivos coesos em kebab-case. Não crie pastas genéricas (`utils/`,
  `types/`) nem um arquivo para cada função pequena.
- Não precisa preservar o que o projeto antigo fazia: remova o que não for usado.
- Commits pequenos em Conventional Commits, **sem `Co-Authored-By` nem menção a IA**.
- No máximo 3 agentes em paralelo.
- Imagens (OG e outras): gerar com o Codex CLI.
- A home mantém o desenho original (foto do celular, botão pulsando, menu lateral). Não redesenhe sem
  o dono pedir.

Leia também o `AGENTS.md`: o Next 16 tem guias em `node_modules/next/dist/docs/`.

## Mapa

| Pasta           | Conteúdo                                                                         |
| --------------- | -------------------------------------------------------------------------------- |
| `app/`          | Site: home, `/vagas`, `/vagas/[slug]`, `/privacidade`, sitemap, robots, llms.txt |
| `bot/`          | Conexão, filtro de mensagens, conversa, IA, inscritos, alertas, agendamentos     |
| `jobs/`         | Coleta (`sources/`), classificação, consultas, formatação, `JobPosting`          |
| `db/`           | Esquema, cliente e migrações                                                     |
| `components/ui` | Botão e diálogo (Radix)                                                          |
| `lib/`          | Constantes do site e `cn`                                                        |

`instrumentation.ts` abre o banco e, com `BOT_ENABLED=true`, inicia o bot.

## Fluxo de uma mensagem

`bot/whatsapp.ts` → `bot/handle-message.ts` (só privado, recente, permitido e dentro do limite) →
`bot/conversation.ts` → `bot/intent.ts`. O Gemini só **escolhe** a ferramenta (`search`,
`subscribe`, `unsubscribe`) em uma única chamada; quem executa e escreve a lista de vagas é o
código. Sem chave ou sem cota, `parseIntent` assume.

## Armadilhas

- `serverExternalPackages: ["baileys"]` é obrigatório; sem isso o build quebra.
- `better-sqlite3` fica na 12: o Baileys não aceita a 13.
- TypeScript fica na 6: o lint do Next não suporta a 7.
- O WhatsApp entrega o remetente como `@lid`; o telefone vem em `key.remoteJidAlt`.
- Só pode haver uma instância conectada. Serverless não funciona.
- Nunca responda a `status@broadcast`, grupos ou canais. Há teste para isso.
- Himalayas proíbe repassar vagas ao Google Vagas: `noindex`, fora do sitemap e sem `JobPosting`.
  Himalayas e Jobicy exigem crédito e link original. Coletar no máximo uma vez por hora.

## Verificar

`npm run check` e `npm run build`. Para mudanças visuais, confira em 1280 e 390 px.

## Situação em dezembro de 2026

Testado: parear número de teste com protótipo, sessão sobrevivendo a restart, interpretação pelo
Gemini real, coleta das fontes, build e start de produção em cópia limpa (macOS).

Falta testar: conversa completa pelo WhatsApp com o código atual, alerta semanal real e deploy no
Render (Linux).

Pendências: importar inscritos do banco antigo (Postgres), se existirem; decidir se vagas do
Himalayas podem ir por WhatsApp (os termos não dizem); ícones novos, que o dono vai enviar como
referência; a foto `public/images/phone.png` ainda mostra a conversa do bot antigo.
