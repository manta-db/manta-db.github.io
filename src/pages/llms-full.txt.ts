import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { toMarkdown } from '../lib/docs-md';

// Every English docs page in one Markdown file, in sidebar order, for an assistant to read whole.
const ORDER = ['start', 'tutorials', 'guides', 'reference', 'help'];

export const GET: APIRoute = async () => {
	const docs = (await getCollection('docs')).filter(e => e.id.startsWith('docs/') && e.id.split('/').length === 3);
	const rank = (id: string) => ORDER.indexOf(id.split('/')[1]);
	docs.sort((a, z) => rank(a.id) - rank(z.id) || (a.data.sidebar.order ?? 99) - (z.data.sidebar.order ?? 99));
	return new Response(docs.map(toMarkdown).join('\n---\n\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
