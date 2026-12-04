// Each page as Markdown, at the page's own address with `.md` in place of the closing slash
// (/guides/comments/ is /guides/comments.md).
import type { APIRoute, GetStaticPaths } from 'astro';
import { pageMarkdown, pagesBySection, text, type Page } from '../lib/pages';

export const getStaticPaths: GetStaticPaths = async () =>
  (await pagesBySection()).flatMap(({ pages }) => pages.map((page) => ({ params: { slug: page.id }, props: { page } })));

export const GET: APIRoute = ({ props }) => text(pageMarkdown(props.page as Page), 'markdown');
