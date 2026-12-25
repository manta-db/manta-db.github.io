import type { Lang } from './landing';

// The features page: one section per feature, each with its own window. Facts come from the README and the docs guides.
// `href` is a docs page under the language root; `mock` names the window drawn beside the text.
const en = {
	title: 'Features: Manta, the database workspace for coding agents',
	description:
		'Approvals, agent panes, the SQL editor, data grid, EXPLAIN viewer, ER diagram, compare and sync, 21 engines and fourteen themes in Manta.',
	hero: {
		h1: 'Every feature of the database workspace for coding agents',
		lead: '21 engines, 10 agent CLIs and one rule: reads run, writes wait for you. Here is what each part of Manta does.',
	},
	pairs: { views: 'Explain plans and ER diagrams of your database', setup: 'Database connections and 14 themes' },
	sections: [
		{
			id: 'approvals', mock: 'review', name: 'Approvals',
			h2: 'Write approvals: reads run, writes wait for you',
			p: 'Agents reach your database only through the manta CLI or its MCP server. Manta classifies every statement before it reaches the driver, runs the reads and holds the writes for you.',
			points: [
				'Three policies per connection: read-only, approval required (the default) or auto-approve.',
				'SQL, MongoDB MQL and Redis commands are all classified.',
				'Approve & Run, Edit & Run, or Reject with a note the agent reads.',
			],
			link: 'Read about approvals', href: 'docs/guides/approvals/',
		},
		{
			id: 'agents', mock: 'agents', name: 'Agent panes',
			h2: 'Agent panes beside your tables',
			p: 'Launch Claude Code, Codex, Gemini CLI or seven more from the + menu. The agent opens in a terminal pane inside the workspace, scoped to one connection and one database.',
			points: [
				'Instructions and MCP config go to a private session folder, never into your repository.',
				'Each agent shows Working, Needs you, Done, Idle or Exited in the sidebar.',
				'Custom CLI profiles run any other agent.',
			],
			link: 'Read about agents', href: 'docs/guides/agents/',
		},
		{
			id: 'editor', mock: 'query', name: 'SQL editor',
			h2: 'A SQL editor that knows your database schema',
			p: 'Highlighting and autocomplete for tables, columns, aliases and CTEs. Run the statement at the cursor or the whole script, and every run lands in history.',
			points: [
				'Named :parameters get a field each before the query runs.',
				'History Insights ranks queries by P95, total time and errors.',
				'Saved queries, linked .sql folders and an optional Vim mode.',
			],
			link: 'Read about the workspace', href: 'docs/guides/workspace/',
		},
		{
			id: 'grid', mock: 'grid', name: 'Data grid',
			h2: 'A data grid that stages edits before your database sees them',
			p: 'Edit cells in place, add rows and delete rows. Nothing runs until you commit, and Preview SQL shows the exact statements first.',
			points: [
				'A filter builder with AND/OR groups, or a raw WHERE clause.',
				'Peek at the row a foreign key points to.',
				'Rewind restores committed rows to their earlier values for 7 days.',
			],
			link: 'Read about the data grid', href: 'docs/guides/workspace/#data-grid',
		},
		{
			id: 'explain', mock: 'plan', name: 'EXPLAIN viewer',
			h2: 'EXPLAIN plans drawn as a tree',
			p: 'Explain draws the plan of a read as a tree, with each node’s share of the cost. Explain Analyze runs it and measures each step on engines that support it, such as PostgreSQL, MySQL and MongoDB.',
			points: [
				'Diagram, Tree, Raw and Compare views.',
				'Pin a baseline in Compare to see what an index changed.',
				'Each engine’s own EXPLAIN format, read for you.',
			],
			link: 'Read about Explain', href: 'docs/guides/workspace/#explain',
		},
		{
			id: 'schema', mock: 'schema', name: 'Structure and ER',
			h2: 'Structure editor and ER diagram',
			p: 'Change columns, indexes and foreign keys as staged edits, read the DDL, then commit. The ER diagram draws tables and keys from the live schema.',
			points: [
				'Commit turns red when something will be dropped.',
				'Structure editing on 15 SQL engines, within what each one allows.',
				'Auto layout and export for the diagram.',
			],
			link: 'Read about the structure editor', href: 'docs/guides/workspace/#structure-editor',
		},
		{
			id: 'compare', mock: 'compare', name: 'Compare and sync',
			h2: 'Compare and sync two databases',
			p: 'Pick a source and a target. Manta marks every table, view and routine as Only Source, Different, Only Target or Identical, and writes the SQL that brings the target in line.',
			points: [
				'Rows mode compares data by key columns, up to 50,000 rows a side.',
				'Copy the SQL, open it in a query tab, or apply it after a confirmation.',
				'A target tagged prod asks you to type the database name.',
			],
			link: 'Read about compare and sync', href: 'docs/guides/compare-sync/',
		},
		{
			id: 'connections', mock: 'conn', name: 'Connections',
			h2: '21 database engines behind SSH and TLS',
			p: 'PostgreSQL, MySQL, SQL Server, MongoDB and Redis, plus 14 analytics engines such as ClickHouse, Snowflake and BigQuery. Secrets are kept in the system keyring.',
			points: [
				'SSH tunnels through a jump host, or your own command such as kubectl port-forward.',
				'TLS with a CA certificate and a client certificate.',
				'Tag a connection local, staging or prod, and the tag sets its colour.',
			],
			link: 'Read about connections', href: 'docs/guides/connections/',
		},
		{
			id: 'themes', mock: 'themes', name: 'Themes',
			h2: '14 themes, or import your own',
			p: 'Pick one dark and one light theme, and Manta follows your system. The theme editor changes any colour and shows contrast badges on the preview.',
			points: [
				'Import a VS Code colour theme from its JSON file.',
				'Custom themes are plain JSON files in the config folder.',
				'UI scale from 90 to 130 percent.',
			],
			link: 'Read about themes', href: 'docs/guides/themes/',
		},
	],
};

export type FeatureStrings = typeof en;

const vi: FeatureStrings = {
	title: 'Tính năng: Manta, workspace cơ sở dữ liệu cho coding agent',
	description:
		'Duyệt lệnh ghi, pane agent, SQL editor, lưới dữ liệu, EXPLAIN, sơ đồ ER, so sánh và đồng bộ, 21 engine và mười bốn theme trong Manta.',
	hero: {
		h1: 'Mọi tính năng của workspace cơ sở dữ liệu cho coding agent',
		lead: '21 engine, 10 agent CLI và một luật: lệnh đọc chạy ngay, lệnh ghi chờ bạn. Đây là việc từng phần của Manta làm.',
	},
	pairs: { views: 'Plan EXPLAIN và sơ đồ ER của database', setup: 'Kết nối cơ sở dữ liệu và 14 theme' },
	sections: [
		{
			...en.sections[0], name: 'Duyệt lệnh ghi',
			h2: 'Duyệt lệnh: đọc chạy ngay, ghi chờ bạn',
			p: 'Agent chỉ chạm vào cơ sở dữ liệu qua manta CLI hoặc MCP server của nó. Manta phân loại từng câu lệnh trước khi tới driver, chạy lệnh đọc và giữ lệnh ghi lại cho bạn.',
			points: [
				'Ba chế độ cho mỗi kết nối: chỉ đọc, cần duyệt (mặc định) hoặc tự duyệt.',
				'Phân loại cả SQL, MongoDB MQL và lệnh Redis.',
				'Approve & Run, Edit & Run, hoặc Reject kèm ghi chú gửi agent.',
			],
			link: 'Đọc về cơ chế duyệt',
		},
		{
			...en.sections[1], name: 'Pane agent',
			h2: 'Pane agent ngay cạnh bảng dữ liệu',
			p: 'Mở Claude Code, Codex, Gemini CLI hoặc bảy agent khác từ menu +. Agent chạy trong một pane terminal của workspace, giới hạn ở một kết nối và một database.',
			points: [
				'Hướng dẫn và cấu hình MCP nằm trong thư mục phiên riêng, không vào repository của bạn.',
				'Mỗi agent hiện Working, Needs you, Done, Idle hoặc Exited ở thanh bên.',
				'Custom CLI profile chạy được agent bất kỳ.',
			],
			link: 'Đọc về agent',
		},
		{
			...en.sections[2], name: 'SQL editor',
			h2: 'SQL editor hiểu schema của bạn',
			p: 'Tô màu cú pháp và gợi ý tên bảng, cột, alias và CTE. Chạy câu lệnh tại con trỏ hoặc cả script, và mọi lần chạy đều vào lịch sử.',
			points: [
				'Mỗi :tham_số có một ô nhập trước khi query chạy.',
				'History Insights xếp query theo P95, tổng thời gian và số lỗi.',
				'Query đã lưu, thư mục .sql liên kết và chế độ Vim tùy chọn.',
			],
			link: 'Đọc về workspace',
		},
		{
			...en.sections[3], name: 'Lưới dữ liệu',
			h2: 'Lưới dữ liệu giữ mọi chỉnh sửa chờ commit',
			p: 'Sửa ô tại chỗ, thêm dòng và xóa dòng. Không gì chạy cho tới khi bạn commit, và Preview SQL hiện đúng các câu lệnh sẽ chạy.',
			points: [
				'Bộ lọc có nhóm AND/OR, hoặc gõ thẳng mệnh đề WHERE.',
				'Xem nhanh dòng mà khóa ngoại trỏ tới.',
				'Rewind khôi phục giá trị cũ của dòng đã commit trong 7 ngày.',
			],
			link: 'Đọc về lưới dữ liệu',
		},
		{
			...en.sections[4], name: 'EXPLAIN',
			h2: 'EXPLAIN vẽ thành cây',
			p: 'Explain vẽ plan của một lệnh đọc thành cây, kèm tỷ lệ chi phí của từng node. Explain Analyze chạy thật và đo từng bước trên các engine có hỗ trợ, như PostgreSQL, MySQL và MongoDB.',
			points: [
				'Bốn chế độ xem: Diagram, Tree, Raw và Compare.',
				'Ghim một baseline trong Compare để thấy index đã đổi gì.',
				'Đọc đúng định dạng EXPLAIN riêng của từng engine.',
			],
			link: 'Đọc về Explain',
		},
		{
			...en.sections[5], name: 'Cấu trúc và ER',
			h2: 'Sửa cấu trúc bảng và sơ đồ ER',
			p: 'Đổi cột, index và khóa ngoại dưới dạng thay đổi chờ commit, đọc DDL rồi mới commit. Sơ đồ ER vẽ bảng và khóa từ schema đang chạy.',
			points: [
				'Nút Commit chuyển đỏ khi có thứ sắp bị xóa.',
				'Sửa cấu trúc trên 15 engine SQL, trong phạm vi từng engine cho phép.',
				'Sơ đồ có tự sắp xếp và xuất file.',
			],
			link: 'Đọc về sửa cấu trúc',
		},
		{
			...en.sections[6], name: 'So sánh và đồng bộ',
			h2: 'So sánh và đồng bộ hai database',
			p: 'Chọn nguồn và đích. Manta đánh dấu từng bảng, view và routine là Only Source, Different, Only Target hoặc Identical, rồi viết SQL đưa đích về giống nguồn.',
			points: [
				'Chế độ Rows so sánh dữ liệu theo cột khóa, tối đa 50.000 dòng mỗi bên.',
				'Sao chép SQL, mở trong tab query, hoặc áp dụng sau khi xác nhận.',
				'Đích gắn nhãn prod bắt bạn gõ lại tên database.',
			],
			link: 'Đọc về so sánh và đồng bộ',
		},
		{
			...en.sections[7], name: 'Kết nối',
			h2: '21 engine cơ sở dữ liệu sau SSH và TLS',
			p: 'PostgreSQL, MySQL, SQL Server, MongoDB và Redis, cùng 14 engine phân tích như ClickHouse, Snowflake và BigQuery. Mật khẩu và khóa nằm trong keyring của hệ điều hành.',
			points: [
				'Tunnel SSH qua jump host, hoặc lệnh của riêng bạn như kubectl port-forward.',
				'TLS với chứng chỉ CA và chứng chỉ client.',
				'Gắn nhãn local, staging hoặc prod, và nhãn quyết định màu của kết nối.',
			],
			link: 'Đọc về kết nối',
		},
		{
			...en.sections[8], name: 'Theme',
			h2: '14 theme, hoặc tự nhập theme',
			p: 'Chọn một theme tối và một theme sáng, Manta đổi theo hệ thống. Trình sửa theme đổi được mọi màu và hiện nhãn độ tương phản ngay trên bản xem trước.',
			points: [
				'Nhập theme màu VS Code từ file JSON.',
				'Theme tự tạo là file JSON thường trong thư mục cấu hình.',
				'Cỡ giao diện từ 90 tới 130 phần trăm.',
			],
			link: 'Đọc về theme',
		},
	],
};

export const featureStrings: Record<Lang, FeatureStrings> = { en, vi };
