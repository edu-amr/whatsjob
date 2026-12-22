import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacidade",
  description: "Quais dados o WhatsJob guarda e como apagá-los.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 space-y-4 px-6 py-12">
      <h1 className="text-4xl text-forest-dark">Privacidade</h1>
      <p>
        Quem pede alertas de vagas tem guardados o identificador da conversa, o número de telefone,
        o nome exibido no WhatsApp e o perfil de vaga escolhido.
      </p>
      <p>
        Para apagar esses dados, envie <strong>parar</strong> na conversa.
      </p>
      <p>
        O texto das suas mensagens pode ser enviado ao Google Gemini para entender o pedido. No
        plano gratuito, o Google pode usar esse conteúdo para melhorar os produtos dele. Não envie
        dados sensíveis. Seu nome e telefone não são enviados.
      </p>
      <p>O site usa o Google Analytics para medir visitas.</p>
    </main>
  );
}
