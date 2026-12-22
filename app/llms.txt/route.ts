import { GITHUB_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, WHATSAPP_URL } from "@/lib/site";

export function GET() {
  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

O ${SITE_NAME} é um projeto open source e gratuito. A pessoa descreve no WhatsApp a vaga que procura (tecnologia, nível, remoto) e recebe vagas recentes. Também pode pedir um resumo semanal com vagas novas e sair escrevendo "parar".

## Páginas

- [Início](${SITE_URL}/): como funciona.
- [Vagas](${SITE_URL}/vagas): vagas de TI recentes.
- [Privacidade](${SITE_URL}/privacidade): dados guardados e como apagar.
- [Conversar com o bot](${WHATSAPP_URL})
- [Código-fonte](${GITHUB_URL})
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
