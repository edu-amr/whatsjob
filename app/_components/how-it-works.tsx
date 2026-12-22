import { MediaCard } from "@/components/ui/media-card";
import { ScrollTrack } from "@/components/ui/scroll-track";
import { GITHUB_URL } from "@/lib/site";

const STEPS = [
  {
    image: "chat",
    title: "Chame o bot como chama um amigo",
    description: "Abra a conversa no WhatsApp. Não precisa instalar nada nem criar conta.",
  },
  {
    image: "search",
    title: "Diga o que procura, do seu jeito",
    description: "“Vaga de react júnior remota” já basta. Sem menus numerados.",
  },
  {
    image: "apply",
    title: "Candidate-se na fonte",
    description: "Cada vaga mostra de onde veio e leva direto ao anúncio original.",
  },
  {
    image: "alert",
    title: "Receba as novas toda segunda",
    description: "Se quiser, o bot avisa só o que você ainda não viu.",
  },
  {
    image: "leave",
    title: "Saia quando quiser",
    description: "Envie “parar” na conversa e seus dados de inscrição são apagados.",
  },
  {
    image: "code",
    title: "Construa junto",
    description: "O código é aberto. Melhore o bot, sugira fontes ou reporte problemas.",
  },
];

export function HowItWorks() {
  return (
    <ScrollTrack
      id="como-funciona"
      header={
        <>
          <h2 className="text-4xl sm:text-5xl">Como funciona</h2>
          <p className="mt-3 text-ink-muted">
            Do primeiro “oi” ao aviso semanal, tudo acontece na conversa.
          </p>
        </>
      }
    >
      {STEPS.map((step) => (
        <li
          key={step.image}
          className="w-[min(78vw,20rem)] shrink-0 snap-center sm:w-[clamp(20rem,calc(100dvh-18.75rem),35.625rem)]"
        >
          <MediaCard
            image={`/images/scenes/${step.image}.jpg`}
            title={step.title}
            description={step.description}
            className="aspect-auto h-[clamp(24rem,calc(100dvh-18rem),27rem)] sm:h-[clamp(24rem,calc(100dvh-18.25rem),45rem)]"
          >
            {step.image === "code" && (
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="rounded font-medium text-leaf underline underline-offset-4 focus-ring"
              >
                Ver o código no GitHub
              </a>
            )}
          </MediaCard>
        </li>
      ))}
    </ScrollTrack>
  );
}
