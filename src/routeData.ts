// Adds to each page's <head> what a search or answer engine reads instead of the page: where its
// Markdown is, and a description of the page as structured data (schema.org).
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { name, sectionOf, site, summary } from './lib/pages';

// Relua and its website describe themselves at relua.us; these point at those descriptions.
const app = { '@type': 'SoftwareApplication', '@id': 'https://relua.us/#app', name: 'Relua', url: 'https://relua.us/' };
const publisher = { '@type': 'Organization', '@id': 'https://relua.us/#org', name: 'Relua', url: 'https://relua.us/' };
const website = { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name, description: summary, inLanguage: 'en', about: app, publisher };

const json = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const { id, data } = route.entry;
  const section = sectionOf(id);
  const home = id === 'index' || id === '';
  if (!section && !home) return;

  let graph: object[];
  if (section) {
    const url = `${site}/${id}/`;
    route.head.push({ tag: 'link', attrs: { rel: 'alternate', type: 'text/markdown', href: `${site}/${id}.md`, title: 'This page as Markdown' } });
    graph = [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: data.title,
        ...(data.description && { description: data.description }),
        ...(route.lastUpdated && { dateModified: route.lastUpdated.toISOString() }),
        inLanguage: 'en',
        articleSection: section[1],
        isPartOf: { '@id': `${site}/#website` },
        about: app,
        publisher,
        encoding: { '@type': 'MediaObject', contentUrl: `${site}/${id}.md`, encodingFormat: 'text/markdown' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name, item: `${site}/` },
          { '@type': 'ListItem', position: 2, name: data.title, item: url },
        ],
      },
      { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name },
    ];
  } else {
    route.head.push({ tag: 'link', attrs: { rel: 'alternate', type: 'text/plain', href: `${site}/llms.txt`, title: 'Index of the docs for AI assistants' } });
    route.head.push({ tag: 'link', attrs: { rel: 'alternate', type: 'text/plain', href: `${site}/llms-full.txt`, title: 'All of the docs in one file' } });
    graph = [website];
  }
  route.head.push({ tag: 'script', attrs: { type: 'application/ld+json' }, content: json({ '@context': 'https://schema.org', '@graph': graph }) });
});
