// Every page of the docs in one Markdown file, in the sidebar's order, for an AI assistant that
// wants all of it at once (the companion to /llms.txt).
import type { APIRoute } from 'astro';
import { name, pageMarkdown, pagesBySection, site, summary, text } from '../lib/pages';

export const GET: APIRoute = async () => {
  const parts = [
    [
      `# ${name}`,
      '',
      `> ${summary}`,
      '',
      `This file is every page of ${site}/, one after another. Each starts with its title and a "Source" line: the address of that page, to give to a person. The app and its pricing are described at https://relua.us/ (summary for assistants: https://relua.us/llms.txt). Questions the docs do not answer go to support@relua.us.`,
      '',
    ].join('\n'),
  ];
  for (const { pages } of await pagesBySection()) {
    for (const page of pages) parts.push(pageMarkdown(page));
  }
  return text(parts.join('\n---\n\n'), 'plain');
};
