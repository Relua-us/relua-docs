// The docs as Markdown, for AI assistants and anything else that reads text instead of a web page.
// Everything here is built from the pages themselves, so it never falls behind them: the index
// (/llms.txt), every page in one file (/llms-full.txt), and each page on its own (/<page>.md).
import { getCollection, type CollectionEntry } from 'astro:content';

export type Page = CollectionEntry<'docs'>;

export const site = 'https://docs.relua.us';
export const name = 'Relua Docs';
export const summary =
  'How to install and use Relua, the free video review app for Mac and Windows. You draw on a frame, comment, and record a walkthrough that replays inside the video. Footage stays on your computer unless you send a share link.';

// The sidebar's groups, in the sidebar's order (astro.config.mjs).
export const sections: [folder: string, heading: string][] = [
  ['start', 'Start here'],
  ['guides', 'Using Relua'],
  ['share', 'Sharing'],
  ['reference', 'Reference'],
  ['help', 'Help'],
];

export const pageUrl = (page: Page) => `${site}/${page.id}/`;
export const markdownUrl = (page: Page) => `${site}/${page.id}.md`;

/** The section a page id belongs to, if it is one of the sidebar's pages. */
export const sectionOf = (id: string) => sections.find(([folder]) => id.startsWith(`${folder}/`));

/** Every page of the sidebar, grouped and ordered as the sidebar shows them. */
export async function pagesBySection(): Promise<{ heading: string; pages: Page[] }[]> {
  const all = (await getCollection('docs')).filter((page) => !page.data.draft);
  const order = (page: Page) => page.data.sidebar?.order ?? Number.MAX_VALUE;
  return sections
    .map(([folder, heading]) => ({
      heading,
      pages: all
        .filter((page) => page.id.startsWith(`${folder}/`))
        .sort((a, b) => order(a) - order(b) || a.data.title.localeCompare(b.data.title)),
    }))
    .filter((group) => group.pages.length);
}

const asideLabels: Record<string, string> = { note: 'Note', tip: 'Tip', caution: 'Caution', danger: 'Danger' };

/** A page's source with the parts only the website understands written as plain Markdown. */
export function plainMarkdown(body: string): string {
  return (
    body
      // <kbd>⌘</kbd><kbd>Enter</kbd> becomes `⌘+Enter`.
      .replace(/(?:<kbd>[^<]*<\/kbd>)+/g, (keys) => {
        const combo = [...keys.matchAll(/<kbd>([^<]*)<\/kbd>/g)].map((key) => key[1]).join('+');
        return '`' + combo + '`';
      })
      // :::note … ::: becomes a quoted "Note:".
      .replace(/^:::(\w+)(?:\[(.*?)\])?[ \t]*\n([\s\S]*?)\n:::[ \t]*$/gm, (_, kind: string, title: string | undefined, text: string) => {
        const label = title ?? asideLabels[kind] ?? kind;
        return text
          .trim()
          .split('\n')
          .map((line, index) => `> ${index === 0 ? `**${label}:** ` : ''}${line}`.trimEnd())
          .join('\n');
      })
      // Links between pages become full addresses, so they work wherever the text ends up.
      .replace(/\]\(\/(?!\/)/g, `](${site}/`)
      .trim()
  );
}

/** One page as a Markdown document: title, what it is about, where it lives, then the page. */
export function pageMarkdown(page: Page): string {
  const lines = [`# ${page.data.title}`, ''];
  if (page.data.description) lines.push(`> ${page.data.description}`, '');
  lines.push(`Source: ${pageUrl(page)}`, '', plainMarkdown(page.body ?? ''));
  return lines.join('\n') + '\n';
}

export const text = (body: string, type: 'plain' | 'markdown') =>
  new Response(body, { headers: { 'Content-Type': `text/${type}; charset=utf-8` } });
