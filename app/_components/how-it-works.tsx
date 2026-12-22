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
    image: "alert",
    title: "Receba as novas toda segunda",
    description: "Se quiser, o bot avisa só o que você ainda não viu. Envie “parar” para sair.",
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
          className="w-[85vw] shrink-0 snap-center sm:w-[max(24rem,min(46.875rem,calc(100dvh-7.5rem)))]"
        >
          <MediaCard
            image={`/images/scenes/${step.image}.jpg`}
            title={step.title}
            description={step.description}
            className="aspect-auto h-[min(38.375rem,calc(100dvh-7rem))] min-h-96 sm:h-[min(56.25rem,calc(100dvh-7rem))]"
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
