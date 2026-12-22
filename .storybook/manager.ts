import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "WhatsJob UI",
    brandUrl: "/",
    colorPrimary: "#155c47",
    colorSecondary: "#155c47",
    appBg: "#f6fdf1",
    appBorderColor: "#f0f0f0",
    appBorderRadius: 12,
    fontBase: "Inter, Arial, sans-serif",
  }),
});
