import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { toMarkdown } from '../lib/docs-md';

// Every docs page also served as Markdown at its path plus .md (/docs/guides/approvals.md), for the
// page's "Copy as Markdown" and "Ask" actions and for agents that read the docs.
export const getStaticPaths = (async () => {
	const docs = await getCollection('docs');
	return docs.map(entry => ({ params: { slug: entry.id }, props: { entry } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
	new Response(toMarkdown(props.entry), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
