import type { CollectionEntry } from 'astro:content';

// A docs entry as plain Markdown for readers and assistants: its title and description on top, and
// the MDX-only lines (imports, the <Steps> wrapper) dropped from the body.
export function toMarkdown(entry: CollectionEntry<'docs'>): string {
	const body = (entry.body ?? '')
		.split('\n')
		.filter(line => !/^import\s.+from\s/.test(line) && !/^\s*<\/?Steps>\s*$/.test(line))
		.join('\n')
		.replace(/\n{3,}/g, '\n\n')
		.trim();
	const desc = entry.data.description ? `\n\n> ${entry.data.description}` : '';
	return `# ${entry.data.title}${desc}\n\n${body}\n`;
}
