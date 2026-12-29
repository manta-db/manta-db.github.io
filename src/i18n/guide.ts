import type { Lang } from './landing';

// The guide page: ask an AI assistant about Manta (it reads llms-full.txt first), then prompts for an
// agent running inside Manta, then the docs. Agent names follow docs/guides/agents.md.
export const AGENTS = ['Claude Code', 'Codex', 'Gemini CLI', 'OpenCode', 'Antigravity', 'Cursor Agent', 'Aider', 'Goose', 'Devin', 'Pi'];

const en = {
	title: 'Guide: ask an AI about Manta',
	description: 'Ask Claude or ChatGPT about Manta: it reads the whole documentation first. Then copy prompts for the coding agent you run inside Manta.',
	hero: {
		h1: 'Ask AI about the Manta database workspace',
		lead: (pages: number) => `All ${pages} pages of the documentation sit in one text file. Type a question, and Claude or ChatGPT reads that file before it answers.`,
		label: 'Your question about Manta',
		placeholder: 'How do I connect over an SSH tunnel?',
		claude: 'Ask Claude',
		chatgpt: 'Ask ChatGPT',
		copy: 'Copy the prompt',
		copied: 'Prompt copied',
		docs: 'Read the full documentation',
		prompt: (url: string, q: string) => `Read the Manta documentation at ${url} and answer my question about Manta: ${q}`,
		empty: 'Write a question first',
		windowLabel: 'A coding agent in Manta checking a customer record through the manta CLI',
	},
	agents: {
		h2: 'Agents inside Manta know your database.',
		muted: 'No setup in your repository.',
		steps: [
			['Open a database', 'Connect to one of 24 engines; the agent works on the database you have open.'],
			['Start your agent', 'Pick it from the + menu in the tab row. Manta gives it the manta CLI and instructions for that engine.'],
			['Ask in plain words', 'Reads run at once. Every write waits for you in the approval drawer, with its reason.'],
		] as [string, string][],
		row: 'Runs the agent you already use',
		link: 'Read the agents guide',
	},
	prompts: {
		h2: 'Prompts to start with.',
		muted: 'Paste one into the agent tab.',
		copy: 'Copy',
		copied: 'Copied',
		windowLabel: 'The approval drawer in Manta holding a write from Claude Code',
		items: [
			['Maps the schema', 'Read the schema and explain the main tables and how they relate.', 'Uses manta schema; nothing changes.'],
			['Finds the biggest tables', 'List the 10 largest tables with their row counts.', 'A read: it runs at once.'],
			['Checks broken references', 'Find orders whose customer_id has no matching customer.', 'A read, with the rows in its answer.'],
			['Opens results in a tab', 'Count signups per day this month and open the result in a tab.', 'Uses --open-tab, so the grid opens beside the agent.'],
			['Proposes an index', 'Add an index on orders.created_at and tell me why.', 'A write: it waits in the approval drawer.'],
			['Cleans up with a preview', 'Delete test users created before 2024. Show me the count first.', 'The approval card shows the preview before you accept.'],
		] as [string, string, string][],
	},
	docs: {
		h2: 'The full documentation.',
		muted: 'For people, and as Markdown for agents.',
		groups: [
			['Start', 'docs/start/introduction/', 'Install, the first connection, how Manta works.'],
			['Tutorials', 'docs/tutorials/first-agent-session/', 'A first agent session, an approved write, an SSH tunnel.'],
			['Guides', 'docs/guides/workspace/', 'The workspace, agents, approvals, compare and sync, themes.'],
			['Reference', 'docs/reference/agent-cli/', 'The agent CLI, the MCP server, keyboard shortcuts.'],
			['Help', 'docs/help/faq/', 'Questions and fixes for common problems.'],
		] as [string, string, string][],
		files: 'For AI tools',
		llms: 'Open llms.txt',
		full: 'Open llms-full.txt',
		issues: 'Ask on GitHub',
	},
};

const vi: typeof en = {
	title: 'Hướng dẫn: hỏi AI về Manta',
	description: 'Hỏi Claude hoặc ChatGPT về Manta: AI đọc toàn bộ tài liệu trước khi trả lời. Sau đó sao chép các prompt cho coding agent bạn chạy trong Manta.',
	hero: {
		h1: 'Hỏi AI về không gian làm việc cơ sở dữ liệu Manta',
		lead: (pages: number) => `Cả ${pages} trang tài liệu nằm trong một file văn bản. Gõ câu hỏi, Claude hoặc ChatGPT đọc file đó rồi mới trả lời.`,
		label: 'Câu hỏi của bạn về Manta',
		placeholder: 'Làm sao kết nối qua SSH tunnel?',
		claude: 'Hỏi Claude',
		chatgpt: 'Hỏi ChatGPT',
		copy: 'Sao chép prompt',
		copied: 'Đã chép prompt',
		docs: 'Đọc toàn bộ tài liệu',
		prompt: (url: string, q: string) => `Đọc tài liệu Manta tại ${url} rồi trả lời câu hỏi của tôi về Manta: ${q}`,
		empty: 'Hãy viết câu hỏi trước',
		windowLabel: 'Một coding agent trong Manta kiểm tra bản ghi khách hàng qua CLI manta',
	},
	agents: {
		h2: 'Agent trong Manta hiểu cơ sở dữ liệu của bạn.',
		muted: 'Không cần cấu hình trong repository.',
		steps: [
			['Mở một cơ sở dữ liệu', 'Kết nối tới một trong 24 engine; agent làm việc trên cơ sở dữ liệu bạn đang mở.'],
			['Mở agent của bạn', 'Chọn nó từ menu + trên hàng tab. Manta cấp cho nó CLI manta và hướng dẫn cho engine đó.'],
			['Hỏi bằng lời thường', 'Lệnh đọc chạy ngay. Mọi lệnh ghi chờ bạn trong ngăn duyệt, kèm lý do.'],
		],
		row: 'Chạy đúng agent bạn đang dùng',
		link: 'Đọc hướng dẫn agent',
	},
	prompts: {
		h2: 'Prompt để bắt đầu.',
		muted: 'Dán một prompt vào tab agent.',
		copy: 'Sao chép',
		copied: 'Đã chép',
		windowLabel: 'Ngăn duyệt trong Manta giữ một lệnh ghi từ Claude Code',
		items: [
			['Vẽ lại schema', 'Đọc schema và giải thích các bảng chính cùng quan hệ giữa chúng.', 'Dùng manta schema; không thay đổi gì.'],
			['Tìm bảng lớn nhất', 'Liệt kê 10 bảng lớn nhất kèm số dòng.', 'Lệnh đọc: chạy ngay.'],
			['Kiểm tra tham chiếu hỏng', 'Tìm các đơn hàng có customer_id không khớp khách hàng nào.', 'Lệnh đọc, các dòng nằm trong câu trả lời.'],
			['Mở kết quả trong tab', 'Đếm lượt đăng ký mỗi ngày trong tháng này và mở kết quả trong một tab.', 'Dùng --open-tab, lưới mở ngay cạnh agent.'],
			['Đề xuất một index', 'Thêm index cho orders.created_at và giải thích lý do.', 'Lệnh ghi: chờ trong ngăn duyệt.'],
			['Dọn dẹp có xem trước', 'Xóa user thử nghiệm tạo trước năm 2024. Cho tôi xem số lượng trước.', 'Thẻ duyệt hiện bản xem trước trước khi bạn chấp nhận.'],
		],
	},
	docs: {
		h2: 'Toàn bộ tài liệu.',
		muted: 'Cho người đọc, và dạng Markdown cho agent.',
		groups: [
			['Bắt đầu', 'docs/start/introduction/', 'Cài đặt, kết nối đầu tiên, cách Manta hoạt động.'],
			['Hướng dẫn từng bước', 'docs/tutorials/first-agent-session/', 'Phiên agent đầu tiên, một lệnh ghi được duyệt, SSH tunnel.'],
			['Hướng dẫn', 'docs/guides/workspace/', 'Workspace, agent, cơ chế duyệt, so sánh và đồng bộ, theme.'],
			['Tham khảo', 'docs/reference/agent-cli/', 'CLI cho agent, MCP server, phím tắt.'],
			['Trợ giúp', 'docs/help/faq/', 'Câu hỏi thường gặp và cách sửa lỗi phổ biến.'],
		],
		files: 'Cho công cụ AI',
		llms: 'Mở llms.txt',
		full: 'Mở llms-full.txt',
		issues: 'Hỏi trên GitHub',
	},
};

export const guideStrings: Record<Lang, typeof en> = { en, vi };
