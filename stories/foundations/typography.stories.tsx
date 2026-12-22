import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const SCALE = [
  { name: "Título de página", className: "font-display text-5xl font-semibold" },
  { name: "Título de seção", className: "font-display text-3xl font-semibold" },
  { name: "Título de card", className: "font-display text-xl font-semibold" },
  { name: "Texto grande", className: "text-lg" },
  { name: "Texto", className: "text-base" },
  { name: "Apoio", className: "text-sm text-ink-muted" },
  { name: "Rótulo", className: "text-xs font-semibold tracking-wide text-ink-muted uppercase" },
];

const meta = { title: "Foundations/Typography" } satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <ul className="flex flex-col gap-6">
      {SCALE.map(({ name, className }) => (
        <li key={name}>
          <p className="text-xs text-ink-muted">{name}</p>
          <p className={className}>Encontre sua chance ainda hoje</p>
        </li>
      ))}
    </ul>
  ),
};
