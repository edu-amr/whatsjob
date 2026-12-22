const config = {
  "*.{ts,tsx,mjs}": ["eslint --fix", "prettier --write"],
  "*.{json,md,css,yml}": ["prettier --write"],
};

export default config;
