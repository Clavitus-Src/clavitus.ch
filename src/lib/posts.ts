import fs from "node:fs";
import path from "node:path";

const BLOCK_POSTS_DIR = path.resolve("public/block-posts");
const KEYS_DIR = path.resolve("public/keys");

/** Every markdown post slug (derived from `public/block-posts/*.md`). */
export function getPostSlugs(): string[] {
  if (!fs.existsSync(BLOCK_POSTS_DIR)) return [];
  return fs
    .readdirSync(BLOCK_POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

/** File names of PGP keys in `public/keys/` (served under `/post/<name>`). */
export function getKeySlugs(): string[] {
  if (!fs.existsSync(KEYS_DIR)) return [];
  return fs.readdirSync(KEYS_DIR).filter((f) => !f.startsWith("."));
}

interface PostSource {
  slug: string;
  content: string;
}

/**
 * Resolve a `/post/<slug>` route to its raw file content, mirroring the
 * original runtime lookup order: `block-posts/<slug>.md` first, then `keys/<slug>`.
 */
export function resolvePost(slug: string): PostSource | null {
  const mdPath = path.join(BLOCK_POSTS_DIR, `${slug}.md`);
  if (fs.existsSync(mdPath)) {
    return { slug, content: fs.readFileSync(mdPath, "utf8") };
  }

  const keyPath = path.join(KEYS_DIR, slug);
  if (fs.existsSync(keyPath)) {
    return { slug, content: fs.readFileSync(keyPath, "utf8") };
  }

  return null;
}
