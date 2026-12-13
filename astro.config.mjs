// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// The deploy workflow sets SITE_URL and BASE_PATH from actions/configure-pages
// ("/manta-web" for a project page, "" for a custom domain); local builds stay at the root.
const base = `${(process.env.BASE_PATH ?? '').replace(/\/+$/, '')}/`;

export default defineConfig({
	site: process.env.SITE_URL ?? 'https://mantadb.dev',
	base,
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: 'Manta',
			logo: { src: './src/assets/manta-128.png', alt: 'Manta' },
			favicon: '/favicon.png',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/manta-db/manta' }],
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				vi: { label: 'Tiếng Việt', lang: 'vi' },
			},
			customCss: ['./src/styles/starlight.css'],
			components: {
				PageTitle: './src/components/docs/PageTitle.astro',
				SocialIcons: './src/components/docs/SiteLinks.astro',
			},
			expressiveCode: {
				themes: ['github-dark-default', 'github-light-default'],
				styleOverrides: {
					borderRadius: '0.5rem',
					codeFontFamily: "'JetBrains Mono', ui-monospace, monospace",
					uiFontFamily: "'Epilogue', system-ui, sans-serif",
					codeBackground: ({ theme }) => (theme.type === 'dark' ? '#141518' : '#f6f7f8'),
					frames: { shadowColor: 'transparent' },
				},
			},
			sidebar: [
				{
					label: 'Start',
					translations: { vi: 'Bắt đầu' },
					items: [{ autogenerate: { directory: 'docs/start' } }],
				},
				{
					label: 'Tutorials',
					translations: { vi: 'Hướng dẫn từng bước' },
					items: [{ autogenerate: { directory: 'docs/tutorials' } }],
				},
				{
					label: 'Guides',
					translations: { vi: 'Hướng dẫn' },
					items: [{ autogenerate: { directory: 'docs/guides' } }],
				},
				{
					label: 'Reference',
					translations: { vi: 'Tham khảo' },
					items: [{ autogenerate: { directory: 'docs/reference' } }],
				},
				{
					label: 'Help',
					translations: { vi: 'Trợ giúp' },
					items: [{ autogenerate: { directory: 'docs/help' } }],
				},
				{
					label: 'Project',
					translations: { vi: 'Dự án' },
					items: [
						{ label: 'Blog', link: '/blog/' },
						{ label: 'Changelog', translations: { vi: 'Nhật ký thay đổi' }, link: '/changelog/' },
						{ label: 'Download', translations: { vi: 'Tải về' }, link: '/download/' },
						{ label: 'Ask an AI', translations: { vi: 'Hỏi AI' }, link: '/guide/' },
						{ label: 'Privacy policy', translations: { vi: 'Chính sách quyền riêng tư' }, link: '/privacy/' },
					],
				},
			],
		}),
	],
});
