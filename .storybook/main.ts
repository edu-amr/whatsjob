import type { StorybookConfig } from "@storybook/nextjs-vite";

const config: StorybookConfig = {
  framework: "@storybook/nextjs-vite",
  stories: ["../stories/**/*.stories.tsx"],
  core: { disableTelemetry: true },
  addons: ["@storybook/addon-a11y"],
  staticDirs: ["../public"],
};

export default config;
