// Words for the blog and changelog pages, and helpers shared by both languages.
import type { Lang } from '../../i18n/landing';

export const ui = {
	en: {
		blogTitle: 'Blog',
		blogDesc: 'Posts from the Manta maintainers: releases, design notes and how the safety model works.',
		changelogTitle: 'Changelog',
		changelogDesc: 'What changed in each version of Manta.',
		readPost: 'Read the post',
		by: 'By',
		dateLocale: 'en-GB',
		weekOf: 'Version',
	},
	vi: {
		blogTitle: 'Blog',
		blogDesc: 'Bài viết từ nhóm phát triển Manta: phát hành, ghi chú thiết kế và cách cơ chế an toàn hoạt động.',
		changelogTitle: 'Nhật ký thay đổi',
		changelogDesc: 'Những gì thay đổi trong từng phiên bản Manta.',
		readPost: 'Đọc bài',
		by: 'Tác giả',
		dateLocale: 'vi-VN',
		weekOf: 'Phiên bản',
	},
} satisfies Record<Lang, Record<string, string>>;

export const slugOf = (id: string) => id.split('/').slice(1).join('/');
export const langOf = (id: string) => id.split('/')[0] as Lang;
export const fmtDate = (d: Date, lang: Lang) =>
	d.toLocaleDateString(ui[lang].dateLocale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
