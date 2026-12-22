import { createHash } from "node:crypto";

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "-",
  mdash: "-",
  lsquo: "'",
  rsquo: "'",
  ldquo: '"',
  rdquo: '"',
  bull: "-",
  hellip: "...",
};

export function normalizeText(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .trim()
    .toLowerCase();
}

export function decodeEntities(text: string) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, code: string) => {
    if (!code.startsWith("#")) return ENTITIES[code.toLowerCase()] ?? entity;

    const isHex = code[1].toLowerCase() === "x";
    const value = isHex ? parseInt(code.slice(2), 16) : Number(code.slice(1));

    return value <= 0x10ffff ? String.fromCodePoint(value) : entity;
  });
}

export function toPlainText(content: string, maxLength = 3000) {
  const withoutMarkup = content
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<(br|\/p|\/div|\/h[1-6]|\/ul|\/ol)[^>]*>/gi, "\n")
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^[ \t]*(#{1,6}|>)[ \t]+/gm, "")
    .replace(/\*\*|__|`/g, "");
  const text = decodeEntities(withoutMarkup)
    .replace(/\r/g, "")
    .replace(/[^\S\n]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return text.length > maxLength ? `${text.slice(0, maxLength - 3).trimEnd()}...` : text;
}

export function createSlug(title: string, url: string) {
  const name = normalizeText(title)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-/, "")
    .slice(0, 60)
    .replace(/-$/, "");
  const hash = createHash("sha256").update(url).digest("hex").slice(0, 10);

  return name ? `${name}-${hash}` : hash;
}
