import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const GROUPS = {
  Texto: ["ink", "ink-secondary", "ink-muted"],
  Linhas: ["line-strong", "line", "line-soft"],
  Verdes: [
    "forest-dark",
    "forest",
    "accent-strong",
    "accent",
    "leaf",
    "mint",
    "mint-soft",
    "mint-faint",
  ],
  Apoio: ["lilac", "lilac-soft", "cream", "cream-strong", "sky", "danger", "danger-soft"],
  Botões: ["button-brand", "button-mint", "button-mint-ink"],
  Gráficos: ["chart-1", "chart-2", "chart-3", "chart-4"],
};

const meta = { title: "Foundations/Colors" } satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-8">
      {Object.entries(GROUPS).map(([group, tokens]) => (
        <section key={group}>
          <h2 className="mb-3 text-xl">{group}</h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {tokens.map((token) => (
              <li key={token} className="overflow-hidden rounded-2xl border border-line-soft">
                <div className="h-16" style={{ background: `var(--color-${token})` }} />
                <p className="p-3 text-sm font-medium">{token}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  ),
};
