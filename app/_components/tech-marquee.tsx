import Image from "next/image";

import { Marquee } from "@/components/ui/marquee";

const TECHNOLOGIES = [
  { name: "React", logo: "react" },
  { name: "Java", logo: "java" },
  { name: "Python", logo: "python" },
  { name: "TypeScript", logo: "typescript" },
  { name: "JavaScript", logo: "javascript" },
  { name: "Android", logo: "android" },
  { name: "PHP", logo: "php" },
];

export function TechMarquee() {
  return (
    <div className="overflow-clip py-16">
      <Marquee label="Tecnologias" className="-mx-4 -rotate-2 bg-forest-dark text-white">
        {[...TECHNOLOGIES, ...TECHNOLOGIES].map((technology, index) => (
          <li
            key={index}
            aria-hidden={index >= TECHNOLOGIES.length || undefined}
            className="flex items-center gap-3 font-display text-2xl font-semibold"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-white p-1.5">
              <Image
                src={`/logos/${technology.logo}.svg`}
                alt=""
                width={28}
                height={28}
                className="size-full object-contain"
              />
            </span>
            {technology.name}
          </li>
        ))}
      </Marquee>
    </div>
  );
}
