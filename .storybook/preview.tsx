import "../app/globals.css";

import type { Preview } from "@storybook/nextjs-vite";
import { Bricolage_Grotesque, Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display-face" });

const preview: Preview = {
  decorators: [
    (Story) => {
      document.documentElement.classList.add(inter.variable, display.variable);

      return (
        <div className="font-sans">
          <Story />
        </div>
      );
    },
  ],
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    nextjs: { appDirectory: true },
    options: { storySort: { order: ["Foundations", "Components", ["Basics", "Charts"]] } },
  },
};

export default preview;
