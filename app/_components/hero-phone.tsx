"use client";

import { BellIcon } from "@solar-icons/react/bold";
import { PauseIcon, PlayIcon } from "@solar-icons/react/linear";
import Image from "next/image";
import { type ComponentProps, useState } from "react";

import { AnimatedList } from "@/components/ui/animated-list";
import { useReducedMotion } from "@/components/ui/use-reduced-motion";
import { useSequence } from "@/components/ui/use-sequence";
import { cn } from "@/lib/cn";

const DURATIONS = [700, 900, 900, 2000, 900, 1100, 900, 900, 900, 900, 600, 4500];
const LAST_STEP = DURATIONS.length - 1;
const CHAT_STEP = 4;

const NOTIFICATIONS = [
  { logo: "react", text: "React · Júnior · Remoto" },
  { logo: "java", text: "Java · Pleno · Híbrido" },
  { logo: "python", text: "Dados · Júnior · Remoto" },
];

const PILLS = [
  { label: "Remoto", className: "max-sm:hidden left-[3%] top-[19.6%] w-[21%] bg-sky-faint" },
  { label: "Júnior", className: "max-sm:hidden left-[4.6%] top-[32.7%] w-[19.3%] bg-accent-soft" },
  { label: "React", className: "max-sm:hidden left-[5.7%] top-[45.4%] w-[18%] bg-mint" },
];

const INK_BORDER = "border-[0.6cqw] border-ink";
const CARD_SHADOW = "shadow-sticker";

function Appear({ show, className, ...props }: ComponentProps<"div"> & { show: boolean }) {
  return (
    <div
      className={cn(
        "absolute transition-all duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]",
        show ? "scale-100 opacity-100" : "translate-y-[2cqw] scale-75 opacity-0",
        className,
      )}
      {...props}
    />
  );
}

type JobProps = { title: string; details: string; logo: string };

function Job({ title, details, logo }: JobProps) {
  return (
    <div
      className={cn(
        "flex h-full items-center gap-[3cqw] rounded-[3.4cqw] bg-white px-[4cqw]",
        INK_BORDER,
        CARD_SHADOW,
      )}
    >
      <Image
        src={`/logos/${logo}.svg`}
        alt=""
        width={48}
        height={48}
        className="size-[8cqw] shrink-0 object-contain"
      />
      <span className="h-[10cqw] w-[0.4cqw] shrink-0 rounded-full bg-ink" />
      <span className="min-w-0 whitespace-nowrap">
        <span className="block text-[3.5cqw] leading-tight font-bold">{title}</span>
        <span className="block text-[2.9cqw] leading-snug">{details}</span>
      </span>
    </div>
  );
}

export function HeroPhone({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const playingStep = useSequence(DURATIONS, !paused && !reduced);
  const step = reduced ? LAST_STEP : playingStep;
  const chatting = step >= CHAT_STEP;
  const Icon = paused ? PlayIcon : PauseIcon;

  return (
    <div className={cn("w-full", className)}>
      <div className="@container max-sm:ml-[-30%] max-sm:w-[170%]">
        <div
          role="img"
          aria-label="Celular recebendo avisos de vagas e abrindo a conversa com o bot, que encontra vagas de React júnior remotas"
          className="relative aspect-7/6 text-left text-ink"
        >
          <div
            className={cn(
              "absolute top-[6%] left-[26.8%] h-[92%] w-[41.4%] overflow-hidden rounded-[7cqw] border-[0.9cqw] border-ink bg-mint-soft",
            )}
          >
            <span className="absolute top-[2.5cqw] left-1/2 h-[2.4cqw] w-[9.5cqw] -translate-x-1/2 rounded-full bg-ink" />
            <span className="absolute top-[2.5cqw] left-[65%] size-[2.2cqw] rounded-full bg-ink" />
            <div
              className={cn(
                "absolute inset-x-[2cqw] top-[9cqw] transition-all duration-300",
                chatting && "-translate-y-[6cqw] opacity-0",
              )}
            >
              <p className="text-center text-[2.6cqw] font-medium">segunda-feira</p>
              <p className="text-center font-display text-[10cqw] leading-none font-semibold">
                9:00
              </p>
              <AnimatedList visible={Math.min(step, NOTIFICATIONS.length)} className="mt-[3cqw]">
                {NOTIFICATIONS.map(({ logo, text }) => (
                  <div key={logo} className="pb-[1.4cqw]">
                    <div className="flex items-center gap-[1.6cqw] rounded-[2.6cqw] border-[0.35cqw] border-ink bg-white p-[1.6cqw]">
                      <Image
                        src={`/logos/${logo}.svg`}
                        alt=""
                        width={48}
                        height={48}
                        className="size-[5.4cqw] shrink-0 object-contain"
                      />
                      <span className="min-w-0">
                        <span className="block text-[2.3cqw] font-bold">Nova vaga para você</span>
                        <span className="block truncate text-[2cqw]">{text}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </AnimatedList>
            </div>
          </div>
          <Appear
            show={step >= 4}
            style={{ transitionDelay: step >= 4 ? "250ms" : "0ms" }}
            className={cn(
              "top-[23.5%] right-[35%] w-[31.6%] origin-bottom-right rounded-[3.6cqw] rounded-br-[1cqw] bg-mint py-[2.6cqw] pl-[3.4cqw]",
              INK_BORDER,
            )}
          >
            <p className="text-[3.2cqw] leading-[1.35] font-bold">
              Vaga React
              <br />
              júnior remota
            </p>
          </Appear>
          <Appear
            show={step >= 5}
            className={cn(
              "top-[43.8%] left-[30%] flex h-[10.6%] w-[30.7%] origin-bottom-left items-center justify-center rounded-[3.4cqw] rounded-bl-[1cqw] bg-white",
              INK_BORDER,
            )}
          >
            {step === 5 ? (
              <span className="flex gap-[1cqw]">
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    className="size-[1.4cqw] animate-bounce rounded-full bg-ink-muted"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </span>
            ) : (
              <span className="text-[3cqw] font-bold">Achei 3 vagas</span>
            )}
          </Appear>
          <Appear
            show={step >= 7}
            className="top-[59.8%] left-[11%] h-[19.4%] w-[55%] max-sm:left-[19%]"
          >
            <Job title="Dev Front-end" details="Júnior · Remoto" logo="react" />
          </Appear>
          <Appear
            show={step >= 8}
            className="top-[76.5%] left-[29.3%] h-[18.2%] w-[59.4%] max-sm:left-[22%] max-sm:w-[54%]"
          >
            <Job title="Back-end Java" details="Pleno · Híbrido" logo="java" />
          </Appear>
          <Appear
            show={step >= 9}
            className={cn(
              "top-[10.4%] left-[61.4%] flex h-[15%] w-[32.7%] items-center justify-center gap-[2cqw] rounded-[3cqw] bg-cream-strong max-sm:left-[43%]",
              INK_BORDER,
              CARD_SHADOW,
            )}
          >
            <BellIcon
              aria-hidden
              className={cn(
                "size-[7cqw] shrink-0 origin-top text-forest",
                step === 9 && "animate-ring",
              )}
            />
            <p className="text-[3.1cqw] leading-tight font-bold">
              Nova vaga
              <br />
              para você
            </p>
          </Appear>
          <Appear show={step >= 9} className="top-[3%] left-[86.5%] w-[8%] max-sm:hidden">
            <svg
              viewBox="0 0 110 70"
              className="w-full"
              stroke="currentColor"
              strokeWidth="11"
              strokeLinecap="round"
            >
              <path d="M10 14l12 30M62 8L52 40M100 36L80 58" />
            </svg>
          </Appear>
          {PILLS.map((pill, index) => (
            <Appear
              key={pill.label}
              show={step >= 6}
              style={{ transitionDelay: `${index * 120}ms` }}
              className={cn(
                "flex h-[9%] items-center justify-center rounded-full text-[3.2cqw] font-bold",
                INK_BORDER,
                CARD_SHADOW,
                pill.className,
              )}
            >
              {pill.label}
            </Appear>
          ))}
        </div>
      </div>
      {!reduced && (
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Retomar animação" : "Pausar animação"}
          className="absolute right-4 bottom-4 cursor-pointer rounded-full bg-white p-2.5 shadow-raised focus-ring"
        >
          <Icon size={16} />
        </button>
      )}
    </div>
  );
}
