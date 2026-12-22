# Como contribuir

Obrigado por ajudar o WhatsJob. Issues e pull requests são bem-vindos.

## Preparando o ambiente

```bash
nvm use
npm install
cp .env.example .env.local
npm run dev
```

Não precisa de Docker, servidor de banco, número de WhatsApp nem chave de IA para começar: o bot
fica desligado por padrão e os testes não usam a rede.

## Testando o bot de verdade

Use **sempre um número de teste**. No `.env.local`:

```
BOT_ENABLED=true
BOT_ALLOWED_PHONES=55DDDNUMERO
```

`BOT_ALLOWED_PHONES` limita a quem o bot responde. Rode `npm run dev` e leia o QR no terminal.
Nunca faça commit da pasta `storage/`: ela guarda a sessão do WhatsApp e dados de usuários.

## Fluxo

1. Faça um fork e crie uma branch a partir da `main`: `feat/nome-curto` ou `fix/nome-curto`.
2. Faça commits pequenos no padrão Conventional Commits: `fix(bot): ignora mensagens antigas`.
3. Rode `npm run check` e `npm run build`.
4. Abra o pull request explicando o que mudou e como testar.

## Padrão de código

- Organização por assunto (`db`, `jobs`, `bot`, `app`), arquivos coesos e nomes em kebab-case.
- Código e identificadores em inglês; textos para o usuário em português.
- Sem comentários desnecessários: prefira nomes claros e funções pequenas.
- Antes de adicionar uma dependência, veja se dá para resolver sem ela.

## Interface

Use os componentes de `components/ui` e os tokens de `app/globals.css`. Uma peça parecida com outra
vira variante dela. Mostre o que criar em `/componentes` e confira em 1280 e 390 px, incluindo hover
e foco por teclado. Ícones são do `@solar-icons/react`.
