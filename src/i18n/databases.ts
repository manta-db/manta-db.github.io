import type { Lang } from './landing';

// The databases page: the 24 engines Manta ships (docs/guides/connections.md; the app's engine picker groups and order),
// then the families on the roadmap. `icon` is a file in public/brand (the app's own) or public/db (CC0 logo sets);
// no icon draws the app's fallback badge: `badge` its letters, `color` its background (ui/brand.rs). The picker mock
// always draws the badge for a `db/` icon, as the app does; `short` is the app's tile label where it differs.
type Engine = { name: string; short?: string; icon?: string; badge?: string; color?: string; lang: string; port: string };
type Soon = { name: string; icon?: string; badge?: string };

const supported: { group: string; engines: Engine[] }[] = [
	{ group: 'Relational', engines: [
		{ name: 'SQLite', icon: 'brand/sqlite', lang: 'SQL', port: 'file' },
		{ name: 'PostgreSQL', icon: 'brand/postgresql', lang: 'SQL', port: '5432' },
		{ name: 'MySQL', icon: 'brand/mysql', lang: 'SQL', port: '3306' },
		{ name: 'MariaDB', icon: 'brand/mariadb', lang: 'SQL', port: '3306' },
		{ name: 'SQL Server', badge: 'MS', color: '#cc2927', lang: 'SQL', port: '1433' },
	] },
	{ group: 'Analytics', engines: [
		{ name: 'DuckDB', icon: 'brand/duckdb', lang: 'SQL', port: 'file' },
		{ name: 'ClickHouse', icon: 'brand/clickhouse', lang: 'SQL', port: '8123' },
		{ name: 'Amazon Redshift', short: 'Redshift', icon: 'db/aws-redshift', badge: 'RS', color: '#6d28d9', lang: 'SQL', port: '5439' },
		{ name: 'Apache Doris', short: 'Doris', badge: 'DR', color: '#0f766e', lang: 'SQL', port: '9030' },
		{ name: 'StarRocks', badge: 'SR', color: '#1d4ed8', lang: 'SQL', port: '9030' },
		{ name: 'QuestDB', badge: 'QD', color: '#be185d', lang: 'SQL', port: '8812' },
		{ name: 'Trino', icon: 'db/trino', badge: 'TR', color: '#9d174d', lang: 'SQL', port: '8080' },
		{ name: 'Presto', badge: 'PR', color: '#1e40af', lang: 'SQL', port: '8080' },
		{ name: 'Apache Druid', short: 'Druid', icon: 'db/apachedruid', badge: 'DU', color: '#0e7490', lang: 'SQL', port: '8888' },
		{ name: 'Apache Pinot', short: 'Pinot', badge: 'PN', color: '#9a3412', lang: 'SQL', port: '8099' },
		{ name: 'Snowflake', icon: 'db/snowflake-icon', badge: 'SF', color: '#0369a1', lang: 'SQL', port: 'cloud' },
		{ name: 'Google BigQuery', short: 'BigQuery', icon: 'db/googlebigquery', badge: 'BQ', color: '#1967d2', lang: 'SQL', port: 'cloud' },
		{ name: 'Databricks SQL', short: 'Databricks', icon: 'db/databricks-icon', badge: 'DB', color: '#b91c1c', lang: 'SQL', port: 'cloud' },
		{ name: 'Amazon Athena', short: 'Athena', badge: 'AT', color: '#5b21b6', lang: 'SQL', port: 'cloud' },
	] },
	{ group: 'Document & key-value', engines: [
		{ name: 'MongoDB', icon: 'brand/mongodb', lang: 'MQL', port: '27017' },
		{ name: 'Redis', icon: 'brand/redis', lang: 'Redis CLI', port: '6379' },
		{ name: 'Valkey', icon: 'db/valkey-icon', badge: 'VK', color: '#4338ca', lang: 'Redis CLI', port: '6379' },
		{ name: 'KeyDB', badge: 'KD', color: '#374151', lang: 'Redis CLI', port: '6379' },
		{ name: 'Dragonfly', badge: 'DF', color: '#7e22ce', lang: 'Redis CLI', port: '6379' },
	] },
];

const soon: { id: string; engines: Soon[] }[] = [
	{ id: 'relational', engines: [
		{ name: 'Oracle', icon: 'db/oracle' }, { name: 'IBM Db2', badge: 'Db2' }, { name: 'CockroachDB', icon: 'db/cockroachlabs' },
		{ name: 'TiDB', icon: 'db/tidb' }, { name: 'YugabyteDB', icon: 'db/yugabyte-icon' }, { name: 'Cloud Spanner', icon: 'db/googlecloudspanner' },
	] },
	{ id: 'document', engines: [
		{ name: 'Couchbase', icon: 'db/couchbase' }, { name: 'CouchDB', icon: 'db/couchdb-icon' }, { name: 'DynamoDB', icon: 'db/aws-dynamodb' },
		{ name: 'Firestore', icon: 'db/firebase-icon' }, { name: 'Memcached', icon: 'db/memcached' },
	] },
	{ id: 'search', engines: [
		{ name: 'Cassandra', icon: 'db/cassandra' }, { name: 'ScyllaDB', icon: 'db/scylladb' }, { name: 'HBase', icon: 'db/hbase' },
		{ name: 'Elasticsearch', icon: 'db/elasticsearch' }, { name: 'OpenSearch', icon: 'db/opensearch-icon' }, { name: 'Meilisearch', icon: 'db/meilisearch' },
	] },
	{ id: 'timegraph', engines: [
		{ name: 'TimescaleDB', icon: 'db/timescale' }, { name: 'InfluxDB', icon: 'db/influxdata-icon' }, { name: 'Neo4j', icon: 'db/neo4j' },
		{ name: 'ArangoDB', icon: 'db/arangodb-icon' }, { name: 'Amazon Neptune', icon: 'db/aws-neptune' }, { name: 'Typesense', icon: 'db/typesense-icon' },
	] },
	{ id: 'vector', engines: [
		{ name: 'Qdrant', icon: 'db/qdrant-icon' }, { name: 'Weaviate', icon: 'db/weaviate-icon' }, { name: 'Milvus', icon: 'db/milvus-icon' },
		{ name: 'Pinecone', icon: 'db/pinecone-icon' },
	] },
	{ id: 'cloud', engines: [
		{ name: 'Supabase', icon: 'db/supabase-icon' }, { name: 'Neon', icon: 'db/neon-icon' }, { name: 'PlanetScale', icon: 'db/planetscale' },
		{ name: 'Turso', icon: 'db/turso' }, { name: 'Cloudflare D1', icon: 'db/cloudflare-icon' },
	] },
];

// How each cloud engine signs in: the auth modes of its connection form (engine_spec.rs).
const signin: { name: string; icon?: string; badge?: string; color?: string; modes: string[] }[] = [
	{ name: 'Snowflake', icon: 'db/snowflake-icon', modes: ['browser', 'keypair', 'token', 'password'] },
	{ name: 'Google BigQuery', icon: 'db/googlebigquery', modes: ['browser', 'service', 'adc'] },
	{ name: 'Databricks SQL', icon: 'db/databricks-icon', modes: ['browser', 'token', 'principal'] },
	{ name: 'Amazon Athena', badge: 'AT', color: '#5b21b6', modes: ['profile', 'sso', 'env', 'keys'] },
	{ name: 'Amazon Redshift', icon: 'db/aws-redshift', modes: ['password', 'iam'] },
];

const en = {
	title: 'Databases: the engines Manta connects to',
	description: 'Manta connects to 24 database engines, from PostgreSQL, MySQL and MongoDB to Snowflake, BigQuery, Databricks and Redshift. See each one and how it signs in.',
	hero: {
		h1: 'The database engines Manta connects to',
		lead: 'Relational, analytics, document and key-value: 24 engines in one app. Agents read them all, and every write still waits for you.',
		label: 'The New connection dialog with its engine tiles',
	},
	supported: {
		h2: '24 database engines, ready to connect',
		p: 'Browse, query and hand work to an agent on any of them, in the engine’s own language: SQL, MongoDB MQL or Redis commands.',
		groups: { 'Relational': 'Relational', 'Analytics': 'Analytics', 'Document & key-value': 'Document & key-value' } as Record<string, string>,
		port: 'Port', file: 'Local file', cloud: 'Cloud account',
		link: 'Read the connection guide',
	},
	mongo: {
		h2: 'MongoDB collections open in their own tab',
		p: 'Read documents as a table, a tree or JSON. Edit a field and Manta stages the change; committing updates only the fields you touched.',
		points: ['Create and drop indexes.', 'Sample a collection to see its fields and types.', 'Build an aggregation stage by stage.'],
		link: 'Read about collections',
		label: 'A MongoDB collection in Manta with one staged edit',
	},
	signin: {
		h2: 'Sign in the way your cloud team already does',
		p: 'Tokens and keys are stored in your system keyring.',
		link: 'Read about cloud sign-in',
		modes: {
			browser: 'Browser', keypair: 'Key pair', token: 'Access token', password: 'Password', service: 'Service account',
			adc: 'Google default credentials', principal: 'Service principal', profile: 'AWS profile', sso: 'AWS CLI SSO',
			env: 'Environment variables', keys: 'Access keys', iam: 'AWS IAM',
		} as Record<string, string>,
	},
	soon: {
		h2: 'Coming soon: more database families',
		p: 'The engines on our roadmap, grouped by family. Tell us which one you need first.',
		badge: 'Coming soon',
		ask: 'Ask for an engine',
		groups: {
			relational: 'Relational and distributed SQL',
			document: 'Document, key-value and cache',
			search: 'Wide-column and search',
			timegraph: 'Time-series, graph and full text',
			vector: 'Vector databases',
			cloud: 'Managed and serverless',
		} as Record<string, string>,
	},
};

export type DatabaseStrings = typeof en;

const vi: DatabaseStrings = {
	title: 'Cơ sở dữ liệu: các engine Manta kết nối được',
	description: 'Manta kết nối 24 engine cơ sở dữ liệu, từ PostgreSQL, MySQL và MongoDB tới Snowflake, BigQuery, Databricks và Redshift. Xem từng engine và cách đăng nhập.',
	hero: {
		h1: 'Các engine cơ sở dữ liệu Manta kết nối được',
		lead: 'Quan hệ, phân tích, document và key-value: 24 engine trong một ứng dụng. Agent đọc được tất cả, còn mọi lệnh ghi vẫn chờ bạn.',
		label: 'Hộp thoại New connection với các ô engine',
	},
	supported: {
		h2: '24 engine cơ sở dữ liệu, kết nối được ngay',
		p: 'Duyệt dữ liệu, truy vấn và giao việc cho agent trên engine bất kỳ, bằng đúng ngôn ngữ của nó: SQL, MongoDB MQL hoặc lệnh Redis.',
		groups: { 'Relational': 'Quan hệ', 'Analytics': 'Phân tích', 'Document & key-value': 'Document và key-value' },
		port: 'Cổng', file: 'File cục bộ', cloud: 'Tài khoản cloud',
		link: 'Đọc hướng dẫn kết nối',
	},
	mongo: {
		h2: 'Collection MongoDB mở trong tab riêng',
		p: 'Xem document dạng bảng, cây hoặc JSON. Sửa một trường thì Manta giữ thay đổi chờ commit; khi commit, chỉ những trường bạn đã sửa được cập nhật.',
		points: ['Tạo và xóa index.', 'Lấy mẫu collection để xem các trường và kiểu dữ liệu.', 'Dựng aggregation theo từng stage.'],
		link: 'Đọc về collection',
		label: 'Một collection MongoDB trong Manta với một chỉnh sửa đang chờ commit',
	},
	signin: {
		h2: 'Đăng nhập theo cách đội cloud của bạn đang dùng',
		p: 'Token và khóa được lưu trong keyring của hệ điều hành.',
		link: 'Đọc về đăng nhập cloud',
		modes: {
			browser: 'Trình duyệt', keypair: 'Cặp khóa', token: 'Access token', password: 'Mật khẩu', service: 'Service account',
			adc: 'Google default credentials', principal: 'Service principal', profile: 'AWS profile', sso: 'AWS CLI SSO',
			env: 'Biến môi trường', keys: 'Access key', iam: 'AWS IAM',
		},
	},
	soon: {
		h2: 'Sắp có: thêm nhiều nhóm cơ sở dữ liệu',
		p: 'Các engine trong lộ trình, xếp theo nhóm. Hãy cho chúng tôi biết bạn cần cái nào trước.',
		badge: 'Sắp có',
		ask: 'Đề xuất một engine',
		groups: {
			relational: 'Quan hệ và SQL phân tán',
			document: 'Document, key-value và cache',
			search: 'Wide-column và tìm kiếm',
			timegraph: 'Time-series, đồ thị và full text',
			vector: 'Cơ sở dữ liệu vector',
			cloud: 'Dịch vụ quản lý và serverless',
		},
	},
};

export const databaseStrings: Record<Lang, DatabaseStrings> = { en, vi };
export { supported, soon, signin };
