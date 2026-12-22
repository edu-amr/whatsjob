"use client";

import { BellIcon, HeartIcon, MapPointIcon } from "@solar-icons/react/linear";

import { Badge } from "@/components/ui/badge";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Spinner } from "@/components/ui/spinner";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { Example, Section } from "./showcase";

const VARIANTS: ButtonVariant[] = [
  "primary",
  "brand",
  "mint",
  "danger",
  "secondary",
  "ghost",
  "link",
];
const SIZES: ButtonSize[] = ["sm", "md", "lg"];
const BADGES = [
  "mint",
  "soft",
  "forest",
  "iris",
  "lavender",
  "dark",
  "outline",
  "highlight",
  "danger",
] as const;

export function Actions() {
  return (
    <Section title="Ações">
      <Example name="Button · variantes" wide>
        {VARIANTS.map((variant) => (
          <Button key={variant} variant={variant}>
            {variant}
          </Button>
        ))}
      </Example>
      <Example name="Button · tamanhos">
        {SIZES.map((size) => (
          <Button key={size} size={size}>
            Tamanho {size}
          </Button>
        ))}
        <Button size="icon" aria-label="Avisos">
          <BellIcon size={20} />
        </Button>
        <Button size="icon-sm" variant="secondary" aria-label="Favoritar">
          <HeartIcon size={18} />
        </Button>
      </Example>
      <Example name="Button · estados">
        <Button loading>Enviando</Button>
        <Button disabled>Desabilitado</Button>
        <Button variant="secondary" disabled>
          Desabilitado
        </Button>
        <Spinner className="text-forest" />
      </Example>
      <Example name="Badge" wide>
        {BADGES.map((variant) => (
          <Badge key={variant} variant={variant}>
            {variant}
          </Badge>
        ))}
        <Badge shape="rounded">rounded</Badge>
        <Badge variant="outline">
          <MapPointIcon size={14} />
          Remoto
        </Badge>
      </Example>
      <Example name="Toggle">
        <Toggle aria-label="Favoritar">
          <HeartIcon size={18} />
          Favoritar
        </Toggle>
        <Toggle variant="outline" defaultPressed>
          Ativo
        </Toggle>
        <Toggle variant="outline" size="sm" disabled>
          Inativo
        </Toggle>
      </Example>
      <Example name="ToggleGroup e Kbd">
        <ToggleGroup type="multiple" variant="outline" size="sm" defaultValue={["react"]}>
          <ToggleGroupItem value="react">React</ToggleGroupItem>
          <ToggleGroupItem value="java">Java</ToggleGroupItem>
          <ToggleGroupItem value="dados">Dados</ToggleGroupItem>
        </ToggleGroup>
        <span className="text-sm">
          <Kbd>⌘</Kbd> <Kbd>K</Kbd>
        </span>
      </Example>
    </Section>
  );
}
