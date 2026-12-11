import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// llms.txt (https://llmstxt.org): the English docs as a list of Markdown links, for AI assistants.
const ORDER = ['start', 'tutorials', 'guides', 'reference', 'help'];
const NAMES: Record<string, string> = { start: 'Start', tutorials: 'Tutorials', guides: 'Guides', reference: 'Reference', help: 'Help' };

export const GET: APIRoute = async ({ site }) => {
	const b = import.meta.env.BASE_URL.replace(/\/?$/, '/');
	const docs = (await getCollection('docs')).filter(e => e.id.startsWith('docs/') && e.id.split('/').length === 3);
	const out = [
		'# Manta',
		'',
		'> Manta is a native desktop database workspace for Linux, macOS and Windows where coding agents work on your database and every write waits for your approval.',
		'',
		`The whole documentation in one file: ${new URL(`${b}llms-full.txt`, site).href}`,
	];
	for (const group of ORDER) {
		const pages = docs.filter(e => e.id.split('/')[1] === group).sort((a, z) => (a.data.sidebar.order ?? 99) - (z.data.sidebar.order ?? 99));
		if (!pages.length) continue;
		out.push('', `## ${NAMES[group]}`, '');
		for (const e of pages) out.push(`- [${e.data.title}](${new URL(`${b}${e.id}.md`, site).href}): ${e.data.description ?? ''}`.trimEnd());
	}
	return new Response(out.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
