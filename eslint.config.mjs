import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import astro from "eslint-plugin-astro";
import prettier from "eslint-config-prettier/flat";

export default defineConfig(
  {
    ignores: ["dist/", ".astro/", "node_modules/", "public/"],
  },
  ...tseslint.configs.recommended,
  ...astro.configs["flat/recommended"],
  prettier,
);
