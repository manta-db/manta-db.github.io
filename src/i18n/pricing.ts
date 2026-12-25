import type { Lang } from './landing';

// Pricing page copy (EN & VI). Every price, limit and Pro feature matches
// crates/manta-app/src/license/mod.rs and manta-license/scripts/polar-setup.mjs.

const en = {
	title: 'Pricing: Manta database workspace Free and Pro',
	description:
		'Manta is free and open source for everyday database work. Manta Pro is a $49 one-time perpetual licence for up to 3 devices with 1 year of updates.',
	hero: {
		h1: 'Database workspace pricing, Free and Pro',
		lead: 'Free open-source core on every machine. One-time $49 Manta Pro licence for 3 devices and 1 year of updates.',
		ctaPrimary: 'Buy Manta Pro',
		ctaSecondary: 'Compare plans',
		windowLabel: 'Manta Settings showing an active Pro licence on 2 of 3 devices',
	},
	plans: {
		h2: 'Two plans: Free and Manta Pro',
		lead: 'Start free with all 21 database engines and coding agents. Upgrade once when you need sync, recovery or encrypted sharing.',
		free: {
			name: 'Free',
			badge: '',
			price: '$0',
			unit: 'forever · AGPL-3.0',
			summary: 'Full database workspace and agent bridge, open source.',
			cta: 'Get Manta Free',
			checks: [
				'All 21 database engines, 10 agent CLIs and local MCP',
				'Statement classifier, write approvals and read-only mode',
				'SQL editor, data grid, EXPLAIN tree and ER diagrams',
				'Unlimited machines, no account and no telemetry',
			],
		},
		pro: {
			name: 'Manta Pro',
			badge: 'Perpetual',
			price: '$49',
			unit: 'one-time · 3 devices · 1 year of updates',
			summary: 'Everything in Free, plus five local tools for sync and recovery.',
			cta: 'Buy Manta Pro',
			checks: [
				'Compare & Sync, Data Rewind and Query Insights',
				'Encrypted .manta export and Linked Connection Folders',
				'Keep every build released during your update year forever',
				'Up to 3 devices per key; optional $29/year renewal',
			],
		},
	},
	utility: {
		lead: 'Already own Manta Pro?',
		renew: 'Renew updates ($29)',
		manage: 'Manage devices',
		resend: 'Re-send key',
	},
	proFeatures: {
		h2: 'Five tools included in Manta Pro',
		p: 'Every Pro tool runs locally on your computer. Your data and credentials never leave your machine.',
		link: 'See all features',
		windowLabel: 'Manta Compare & Sync diffing schema between staging and production',
		items: [
			[
				'Compare & Sync',
				'Diff schema and rows between two connections, then sync in foreign-key order.',
			],
			[
				'Data Rewind',
				'Restore values your saved grid edits overwrote or deleted, up to 7 days back.',
			],
			[
				'Encrypted export',
				'Export connections with passwords and SSH keys, sealed with AES-256-GCM.',
			],
			[
				'Linked Connection Folders',
				'Keep connections in sync from a shared or Git folder on every machine.',
			],
			[
				'Query Insights',
				'Group your slowest, failing and most frequent queries from local history.',
			],
		] as [string, string][],
	},
	faq: {
		h2: 'Manta Pro licence questions',
		p: 'Activation, offline use and renewals.',
		link: 'Read the privacy policy',
		windowLabel: 'Device manager at billing.mantadb.dev showing 2 of 3 active devices',
		items: [
			[
				'What happens after 1 year of Manta Pro updates?',
				'Your licence is perpetual. Builds released on or before your end date keep working forever; renewing for $29 adds another year.',
			],
			[
				'How many devices can use one Manta Pro key?',
				'Up to 3 devices across macOS, Windows and Linux. Unlink old machines in Settings or at billing.mantadb.dev/manage; each extra $49 licence adds 3 devices.',
			],
			[
				'Does Manta Pro work offline?',
				'Yes. Activation needs internet once; after that Manta checks the signed lease offline on startup and re-validates in the background every 24 hours without locking offline machines.',
			],
			[
				'What stays open source in Manta Free?',
				'All 21 engines, 10 agent CLIs, approvals, SQL editor, grid, EXPLAIN and ER diagrams stay under AGPL-3.0-or-later.',
			],
		] as [string, string][],
	},
};

export type PricingStrings = typeof en;

const vi: PricingStrings = {
	title: 'Bảng giá: Manta Miễn phí và Manta Pro',
	description:
		'Manta miễn phí và mã nguồn mở cho công việc cơ sở dữ liệu hằng ngày. Manta Pro mua đứt $49 cho tối đa 3 thiết bị kèm 1 năm cập nhật.',
	hero: {
		h1: 'Bảng giá workspace cơ sở dữ liệu Manta',
		lead: 'Bản lõi mã nguồn mở miễn phí trên mọi máy. Mua đứt Manta Pro một lần với $49 cho 3 thiết bị và 1 năm cập nhật.',
		ctaPrimary: 'Mua Manta Pro',
		ctaSecondary: 'Xem các gói',
		windowLabel: 'Màn hình Settings → License trong Manta đang kích hoạt 2 trên 3 thiết bị',
	},
	plans: {
		h2: 'Hai gói: Miễn phí và Manta Pro',
		lead: 'Dùng miễn phí đủ 21 engine cơ sở dữ liệu và các coding agent. Nâng cấp một lần khi bạn cần đồng bộ, khôi phục hoặc chia sẻ mã hóa.',
		free: {
			name: 'Miễn phí',
			badge: '',
			price: '$0',
			unit: 'vĩnh viễn · AGPL-3.0',
			summary: 'Đầy đủ workspace cơ sở dữ liệu và cầu nối agent, mã nguồn mở.',
			cta: 'Tải bản Miễn phí',
			checks: [
				'Đủ 21 engine cơ sở dữ liệu, 10 agent CLI và MCP cục bộ',
				'Phân loại câu lệnh, duyệt lệnh ghi và chế độ chỉ đọc',
				'SQL editor, lưới dữ liệu, cây EXPLAIN và sơ đồ ER',
				'Không giới hạn máy, không tài khoản, không telemetry',
			],
		},
		pro: {
			name: 'Manta Pro',
			badge: 'Mua đứt',
			price: '$49',
			unit: 'một lần · 3 thiết bị · 1 năm cập nhật',
			summary: 'Mọi thứ ở bản Miễn phí, cộng năm công cụ đồng bộ và khôi phục cục bộ.',
			cta: 'Mua Manta Pro',
			checks: [
				'Compare & Sync, Data Rewind và Query Insights',
				'Xuất mã hóa .manta và Thư mục kết nối liên kết',
				'Dùng vĩnh viễn mọi bản phát hành trong năm cập nhật',
				'Tối đa 3 thiết bị mỗi key; gia hạn tùy chọn $29/năm',
			],
		},
	},
	utility: {
		lead: 'Đã có Manta Pro?',
		renew: 'Gia hạn cập nhật ($29)',
		manage: 'Quản lý thiết bị',
		resend: 'Gửi lại key',
	},
	proFeatures: {
		h2: 'Năm công cụ trong Manta Pro',
		p: 'Mọi công cụ Pro chạy cục bộ trên máy bạn. Dữ liệu và mật khẩu không bao giờ rời khỏi máy.',
		link: 'Xem tất cả tính năng',
		windowLabel: 'Manta Compare & Sync so sánh schema giữa staging và production',
		items: [
			[
				'Compare & Sync',
				'So sánh schema và dữ liệu giữa hai kết nối, rồi đồng bộ đúng thứ tự khóa ngoại.',
			],
			[
				'Data Rewind',
				'Khôi phục giá trị bạn vừa ghi đè hoặc xóa trên lưới dữ liệu, lùi tối đa 7 ngày.',
			],
			[
				'Xuất mã hóa (.manta)',
				'Xuất danh sách kết nối kèm mật khẩu và khóa SSH, bọc mã hóa AES-256-GCM.',
			],
			[
				'Thư mục kết nối liên kết',
				'Đồng bộ kết nối từ thư mục dùng chung hoặc kho Git trên mọi máy.',
			],
			[
				'Query Insights',
				'Nhóm các truy vấn chậm nhất, hay lỗi và chạy nhiều nhất từ lịch sử cục bộ.',
			],
		],
	},
	faq: {
		h2: 'Câu hỏi về giấy phép Manta Pro',
		p: 'Kích hoạt, dùng offline và gia hạn.',
		link: 'Đọc chính sách quyền riêng tư',
		windowLabel: 'Trang quản lý thiết bị tại billing.mantadb.dev với 2 trên 3 thiết bị đang dùng',
		items: [
			[
				'Sau 1 năm cập nhật Manta Pro thì sao?',
				'Giấy phép là mua đứt. Mọi bản phát hành vào hoặc trước ngày hết hạn chạy vĩnh viễn; gia hạn $29 cộng thêm 1 năm.',
			],
			[
				'Một key Manta Pro dùng được trên mấy thiết bị?',
				'Tối đa 3 thiết bị tính chung macOS, Windows và Linux. Gỡ máy cũ trong Settings hoặc tại billing.mantadb.dev/manage; mua thêm key $49 cùng email cộng thêm 3 máy.',
			],
			[
				'Manta Pro có chạy offline không?',
				'Có. Chỉ cần mạng một lần lúc kích hoạt; sau đó Manta xác thực chứng chỉ đã ký offline khi mở app và kiểm tra ngầm mỗi 24 giờ khi có mạng mà không khóa máy offline.',
			],
			[
				'Những gì vẫn là mã nguồn mở trong Manta Miễn phí?',
				'Đủ 21 engine, 10 agent CLI, cơ chế duyệt lệnh, SQL editor, lưới dữ liệu, EXPLAIN và sơ đồ ER theo AGPL-3.0-or-later.',
			],
		],
	},
};

export const pricingStrings: Record<Lang, PricingStrings> = { en, vi };
