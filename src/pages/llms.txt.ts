// A plain-text index of the docs for AI assistants and answer engines (llmstxt.org). Each link goes
// to the page as Markdown.
import type { APIRoute } from 'astro';
import { markdownUrl, name, pagesBySection, site, summary, text } from '../lib/pages';

export const GET: APIRoute = async () => {
  const lines = [
    `# ${name}`,
    '',
    `> ${summary}`,
    '',
    `Every page below is Markdown. The same page for a person to read is at the same address without \`.md\`, ending in \`/\` (\`${site}/start/install.md\` is \`${site}/start/install/\`): give people that one. All the pages in one file: ${site}/llms-full.txt`,
    '',
    'The app and its pricing are described at https://relua.us/ (summary for assistants: https://relua.us/llms.txt).',
  ];
  for (const { heading, pages } of await pagesBySection()) {
    lines.push('', `## ${heading}`, '');
    for (const page of pages) {
      lines.push(`- [${page.data.title}](${markdownUrl(page)})${page.data.description ? `: ${page.data.description}` : ''}`);
    }
  }
  return text(lines.join('\n') + '\n', 'plain');
};
