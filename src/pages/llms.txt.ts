// A plain-text index of the docs for AI assistants and answer engines (llmstxt.org), built from the
// pages themselves so it never falls behind them.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const site = 'https://docs.relua.us';
const sections: [folder: string, heading: string][] = [
  ['start', 'Start here'],
  ['guides', 'Using Relua'],
  ['share', 'Sharing and syncing'],
  ['reference', 'Reference'],
  ['help', 'Help'],
];

export const GET: APIRoute = async () => {
  const pages = (await getCollection('docs')).sort((a, b) => a.data.title.localeCompare(b.data.title));
  const lines = [
    '# Relua Docs',
    '',
    '> How to install and use Relua, the free video review app for Mac and Windows. You draw on a frame, comment, and record a walkthrough that replays inside the video. Footage stays on your computer.',
    '',
    'The app and its pricing are described at https://relua.us/ (summary for assistants: https://relua.us/llms.txt).',
  ];
  for (const [folder, heading] of sections) {
    const group = pages.filter((page) => page.id.startsWith(`${folder}/`));
    if (!group.length) continue;
    lines.push('', `## ${heading}`, '');
    for (const page of group) {
      lines.push(`- [${page.data.title}](${site}/${page.id}/)${page.data.description ? `: ${page.data.description}` : ''}`);
    }
  }
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
