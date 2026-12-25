import type { Lang } from './landing';

// The download page. Commands, package names and the signing policy follow packaging/ and
// .github/workflows/release.yml in the app repository; file names carry the version (manta-0.2.0-…).
export const INSTALL = {
	unix: 'curl -fsSL https://github.com/manta-db/manta/releases/latest/download/install.sh | sh',
	windows: 'irm https://github.com/manta-db/manta/releases/latest/download/install.ps1 | iex',
};

export type Os = 'linux' | 'macos' | 'windows';

// `match` finds the asset in the latest release for the package button, and each row's third field
// for its own link (GitHub's API, in the browser).
// A browser cannot see the Linux distribution, so the button offers the .deb (Ubuntu, Mint, Debian and their
// kin) unless the user agent names an rpm distribution; `alt` holds that user-agent test and its file.
export const PACKAGES: Record<Os, { match: string; alt?: { ua: string; match: string }; rows: [string, string, string][] }> = {
	linux: {
		match: '-linux-amd64\\.deb$',
		alt: { ua: 'fedora|red hat|centos|suse', match: '-linux-x86_64\\.rpm$' },
		rows: [
			['Ubuntu 22.04+, Mint 21+, Debian 12+ · .deb', 'sudo apt install ./manta-*-linux-amd64.deb', '-linux-amd64\\.deb$'],
			['Fedora 36+, RHEL 10, openSUSE Tumbleweed · .rpm', 'sudo dnf install ./manta-*-linux-x86_64.rpm', '-linux-x86_64\\.rpm$'],
			['Arch, Manjaro · .pkg.tar.zst', 'sudo pacman -U manta-*-linux-x86_64.pkg.tar.zst', '-linux-x86_64\\.pkg\\.tar\\.zst$'],
			['glibc 2.35+ · AppImage', 'chmod +x manta-*.AppImage && ./manta-*.AppImage', '-linux-x86_64\\.AppImage$'],
		],
	},
	macos: {
		match: '-macos-arm64\\.dmg$',
		rows: [
			['Apple silicon · .dmg', 'Manta-*-macos-arm64.dmg', '-macos-arm64\\.dmg$'],
			['Intel · .dmg', 'Manta-*-macos-x86_64.dmg', '-macos-x86_64\\.dmg$'],
		],
	},
	windows: {
		match: '-setup\\.exe$',
		rows: [
			['Installer · setup.exe', 'manta-*-setup.exe', '-setup\\.exe$'],
			['Portable · .zip', 'manta-*-windows-x86_64-portable.zip', '-windows-x86_64-portable\\.zip$'],
		],
	},
};

const en = {
	title: 'Download Manta for Linux, macOS and Windows',
	description: 'Download Manta, the database workspace for coding agents: one install command or a package for Linux, macOS and Windows. Free and open source.',
	hero: {
		pill: 'Free and open source',
		pillLink: 'AGPL-3.0',
		h1: 'Get the Manta database workspace',
		lead: 'One app for Linux on x86_64 or ARM64, macOS on Apple silicon or Intel, and Windows 10 1803 or newer. The manta CLI for agents comes in the same package.',
	},
	cmd: { copy: 'Copy', copied: 'Copied', label: 'Install command' },
	packages: {
		muted: 'Run the install command again to update.',
		gatekeeper: 'macOS blocks the first open of the app from the .dmg: open System Settings, then Privacy & Security, and choose Open Anyway. The install command above skips this step.',
		runsOn: 'Runs on',
		fileRpm: 'Download the .rpm',
		file: { linux: 'Download the .deb', macos: 'Download the Apple silicon .dmg', windows: 'Download the installer' } as Record<Os, string>,
		os: { linux: 'Linux', macos: 'macOS', windows: 'Windows' } as Record<Os, string>,
		releases: 'Open GitHub Releases',
		read: 'Read install.sh first',
		readWin: 'Read install.ps1 first',
	},
	statement: {
		label: 'Builds and checksums',
		text: ['GitHub Actions builds every release from the', 'public source', 'and attaches a SHA256SUMS.txt, so you can check the file you downloaded before you run it.'],
		cmd: 'sha256sum --check --ignore-missing SHA256SUMS.txt',
	},
	next: {
		h2: 'Three steps after installing Manta.',
		windowLabel: 'The approval drawer in Manta holding a write from Claude Code',
		muted: 'About five minutes to a first answer.',
		steps: [
			['Connect a database', 'Pick one of 21 engines, or import saved connections from DBeaver, DataGrip or TablePlus.', 'docs/start/first-connection/', 'Read the connection guide'],
			['Start your agent', 'Open the + menu in the tab row and pick Claude Code, Codex or another agent you have installed.', 'guide/', 'Open the agent guide'],
			['Approve the agent\'s writes', 'Reads run at once. A write waits in the approval drawer with its reason until you accept it.', 'docs/guides/approvals/', 'Read about approvals'],
		] as [string, string, string, string][],
	},
	signing: {
		h2: 'The Manta code signing policy.',
		muted: 'Free code signing by SignPath.io, certificate by SignPath Foundation.',
		rows: [
			['What is signed', 'The Windows installer (manta-*-setup.exe) and the programs inside it, manta-app.exe and manta.exe, built by the release workflow on GitHub Actions from a tagged commit of the public repository. Nothing built on a personal machine is signed.'],
			['Committers and reviewers', 'Members of the manta-db organization. Changes from anyone else arrive as pull requests and a committer reviews them before they are merged.'],
			['Approvers', 'Harry Nguyen, maintainer. Every signing request is approved by hand before the release is published.'],
			['Privacy', 'Manta sends nothing to other systems unless you ask it to, apart from the update check, which you can turn off, and Pro licence activation, which runs only when you enter a Pro key. Free installs never contact billing.mantadb.dev.'],
		] as [string, string][],
		privacy: 'Read the privacy policy',
		build: 'See the release workflow',
	},
};

const vi: typeof en = {
	title: 'Tải Manta cho Linux, macOS và Windows',
	description: 'Tải Manta, không gian làm việc cơ sở dữ liệu cho coding agent: một lệnh cài đặt hoặc một gói cho Linux, macOS và Windows. Miễn phí và mã nguồn mở.',
	hero: {
		pill: 'Miễn phí, mã nguồn mở',
		pillLink: 'AGPL-3.0',
		h1: 'Tải không gian làm việc cơ sở dữ liệu Manta',
		lead: 'Một ứng dụng cho Linux x86_64 hoặc ARM64, macOS chip Apple hoặc Intel, và Windows 10 1803 trở lên. CLI manta cho agent đi kèm trong cùng gói.',
	},
	cmd: { copy: 'Sao chép', copied: 'Đã chép', label: 'Lệnh cài đặt' },
	packages: {
		muted: 'Chạy lại lệnh cài đặt để cập nhật.',
		gatekeeper: 'macOS chặn lần mở đầu tiên của app cài từ .dmg: mở System Settings, vào Privacy & Security rồi chọn Open Anyway. Cài bằng lệnh ở trên thì không gặp bước này.',
		runsOn: 'Chạy trên',
		fileRpm: 'Tải .rpm',
		file: { linux: 'Tải .deb', macos: 'Tải .dmg cho chip Apple', windows: 'Tải bộ cài' },
		os: { linux: 'Linux', macos: 'macOS', windows: 'Windows' },
		releases: 'Mở GitHub Releases',
		read: 'Đọc install.sh trước',
		readWin: 'Đọc install.ps1 trước',
	},
	statement: {
		label: 'Bản build và checksum',
		text: ['GitHub Actions build mọi bản phát hành từ', 'mã nguồn công khai', 'và đính kèm SHA256SUMS.txt, để bạn kiểm tra file đã tải trước khi chạy.'],
		cmd: 'sha256sum --check --ignore-missing SHA256SUMS.txt',
	},
	next: {
		h2: 'Ba bước sau khi cài Manta.',
		windowLabel: 'Ngăn duyệt trong Manta giữ một lệnh ghi từ Claude Code',
		muted: 'Khoảng năm phút tới câu trả lời đầu tiên.',
		steps: [
			['Kết nối cơ sở dữ liệu', 'Chọn một trong 21 engine, hoặc nhập các kết nối đã lưu từ DBeaver, DataGrip hay TablePlus.', 'docs/start/first-connection/', 'Đọc hướng dẫn kết nối'],
			['Mở agent của bạn', 'Mở menu + trên hàng tab và chọn Claude Code, Codex hay agent khác bạn đã cài.', 'guide/', 'Mở hướng dẫn agent'],
			['Duyệt lệnh ghi', 'Lệnh đọc chạy ngay. Lệnh ghi chờ trong ngăn duyệt kèm lý do cho tới khi bạn chấp nhận.', 'docs/guides/approvals/', 'Đọc về cơ chế duyệt'],
		],
	},
	signing: {
		h2: 'Chính sách ký mã của Manta.',
		muted: 'Ký mã miễn phí bởi SignPath.io, chứng chỉ của SignPath Foundation.',
		rows: [
			['Những gì được ký', 'Bộ cài Windows (manta-*-setup.exe) và các chương trình bên trong, manta-app.exe và manta.exe, do release workflow trên GitHub Actions build từ một commit có tag của repository công khai. Không có gì build trên máy cá nhân được ký.'],
			['Người commit và review', 'Thành viên tổ chức manta-db. Thay đổi từ người khác đến dưới dạng pull request và được một người commit review trước khi merge.'],
			['Người duyệt', 'Harry Nguyen, người bảo trì. Mọi yêu cầu ký đều được duyệt thủ công trước khi phát hành.'],
			['Quyền riêng tư', 'Manta không gửi gì tới hệ thống khác trừ khi bạn yêu cầu, ngoại trừ việc kiểm tra cập nhật (có thể tắt) và kích hoạt giấy phép Pro (chỉ chạy khi bạn nhập khóa Pro). Bản miễn phí không bao giờ liên lạc billing.mantadb.dev.'],
		],
		privacy: 'Đọc chính sách quyền riêng tư',
		build: 'Xem release workflow',
	},
};

export const downloadStrings: Record<Lang, typeof en> = { en, vi };
