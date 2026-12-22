<div align="center">
  <img alt="WhatsJob" src="public/brand/mark.png" width="100" height="100">
  <h3>Vagas de TI direto no seu WhatsApp</h3>
  <p><a href="https://whatsjob.com.br">whatsjob.com.br</a></p>
</div>

Bot open source que conversa com você, encontra vagas de TI e avisa quando aparecem novas. Junto
vem um site com as vagas.

## Como usar

Mande uma mensagem como você falaria com uma pessoa:

> oi, procuro vaga de react júnior remota

Responda **quero** para receber as vagas novas toda segunda e **parar** para sair.

## Stack

Next.js 16, SQLite com Drizzle, Baileys, Vercel AI SDK com Gemini, Tailwind 4 e uma biblioteca de
componentes própria (comportamento do Radix, ícones [Solar](https://solar-icons.dev), CC BY 4.0).
Site e bot rodam no mesmo processo. Não precisa de Docker. Os componentes podem ser vistos em
`/componentes`.

## Rodando localmente

Requer Node 24.

```bash
npm install
cp .env.example .env.local
npm run dev
```

O site abre em `http://localhost:3000`. O bot fica desligado até você ligar.

| Variável                       | Para que serve                                                                                       |
| ------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `BOT_ENABLED`                  | `true` liga o bot. O QR aparece no terminal                                                          |
| `BOT_ALLOWED_PHONES`           | Se preenchida, o bot só responde a esses números                                                     |
| `BOT_PAIRING_PHONE`            | Número do bot. Se preenchida, os logs mostram um código de 8 caracteres no lugar do QR               |
| `ADMIN_PHONE`                  | Número que pode usar `adicionar título \| link`                                                      |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Chave do [AI Studio](https://aistudio.google.com/apikey). Sem ela, o bot entende só comandos simples |
| `GITHUB_TOKEN`                 | Opcional. Token sem permissões, evita o limite de 60 acessos por hora                                |
| `STORAGE_DIR`                  | Onde ficam o banco e a sessão do WhatsApp                                                            |

## Scripts

| Script                | O que faz                            |
| --------------------- | ------------------------------------ |
| `npm run check`       | Tipos, lint, formatação e testes     |
| `npm run build`       | Build de produção                    |
| `npm run db:generate` | Gera a migração após mudar o esquema |

## Componentes

`npm run storybook` abre o Storybook em `http://localhost:6006`, com os controles de cada
componente. As stories ficam em `stories/`, um arquivo por componente.

## Deploy no Render

O `render.yaml` cria um serviço web com disco. Disco exige plano pago (cerca de US$ 7,25 por mês).

1. No Render, crie um **Blueprint** apontando para o repositório.
2. Preencha as variáveis pedidas.
3. Abra os logs do serviço no Render (aba **Logs**) e leia o QR no celular do bot, em
   **Aparelhos conectados**. O QR nunca aparece no site.
   O visor do Render costuma deformar o QR: nesse caso, preencha `BOT_PAIRING_PHONE` e use
   **Conectar com número de telefone**.

Sem `BOT_ALLOWED_PHONES`, o bot responde a qualquer pessoa que chamar o número no privado. Para
testar, preencha com o seu número. Quem tem acesso à conta do Render controla a sessão do
WhatsApp, então proteja essa conta com verificação em duas etapas.

Quedas reconectam sozinhas. Se o aparelho for desconectado pelo celular, um QR novo aparece nos
logs. Se outra instância assumir a mesma sessão, o bot para até o serviço reiniciar.

Sem o disco, o banco e a sessão do WhatsApp se perdem a cada deploy.

## Fontes de vagas

Issues de repositórios brasileiros no GitHub, [Himalayas](https://himalayas.app) e
[Jobicy](https://jobicy.com), coletadas a cada 6 horas.

## Aviso

O Baileys não é uma API oficial do WhatsApp e o número pode ser banido. Não use o bot para disparo
em massa.

## Contribuindo

Veja o [CONTRIBUTING.md](CONTRIBUTING.md). Licença [MIT](LICENSE).
