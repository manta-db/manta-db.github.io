import type { Lang } from './landing';

// The databases page: the 9 engines Manta ships (docs/guides/connections.md; the app's engine picker groups and order),
// then the families on the roadmap. `icon` is a file in public/brand (the app's own) or public/db (CC0 logo sets);
// no icon draws the app's fallback badge, `badge` its letters.
type Engine = { name: string; icon?: string; badge?: string; lang: string; port: string };
type Soon = { name: string; icon?: string; badge?: string };

const supported: { group: string; engines: Engine[] }[] = [
	{ group: 'Relational', engines: [
		{ name: 'SQLite', icon: 'brand/sqlite', lang: 'SQL', port: 'file' },
		{ name: 'PostgreSQL', icon: 'brand/postgresql', lang: 'SQL', port: '5432' },
		{ name: 'MySQL', icon: 'brand/mysql', lang: 'SQL', port: '3306' },
		{ name: 'MariaDB', icon: 'brand/mariadb', lang: 'SQL', port: '3306' },
		{ name: 'SQL Server', badge: 'MS', lang: 'SQL', port: '1433' },
	] },
	{ group: 'Analytics', engines: [
		{ name: 'DuckDB', icon: 'brand/duckdb', lang: 'SQL', port: 'file' },
		{ name: 'ClickHouse', icon: 'brand/clickhouse', lang: 'SQL', port: '8123' },
	] },
	{ group: 'Document & key-value', engines: [
		{ name: 'MongoDB', icon: 'brand/mongodb', lang: 'MQL', port: '27017' },
		{ name: 'Redis', icon: 'brand/redis', lang: 'Redis CLI', port: '6379' },
	] },
];

const soon: { id: string; engines: Soon[] }[] = [
	{ id: 'relational', engines: [
		{ name: 'Oracle', icon: 'db/oracle' }, { name: 'IBM Db2', badge: 'Db2' }, { name: 'CockroachDB', icon: 'db/cockroachlabs' },
		{ name: 'TiDB', icon: 'db/tidb' }, { name: 'YugabyteDB', icon: 'db/yugabyte-icon' }, { name: 'Cloud Spanner', icon: 'db/googlecloudspanner' },
	] },
	{ id: 'warehouse', engines: [
		{ name: 'Snowflake', icon: 'db/snowflake-icon' }, { name: 'BigQuery', icon: 'db/googlebigquery' }, { name: 'Amazon Redshift', icon: 'db/aws-redshift' },
		{ name: 'Databricks SQL', icon: 'db/databricks-icon' }, { name: 'Apache Druid', icon: 'db/apachedruid' }, { name: 'Trino', icon: 'db/trino' },
	] },
	{ id: 'document', engines: [
		{ name: 'Couchbase', icon: 'db/couchbase' }, { name: 'CouchDB', icon: 'db/couchdb-icon' }, { name: 'DynamoDB', icon: 'db/aws-dynamodb' },
		{ name: 'Firestore', icon: 'db/firebase-icon' }, { name: 'Valkey', icon: 'db/valkey-icon' }, { name: 'Memcached', icon: 'db/memcached' },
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

const en = {
	title: 'Databases: the engines Manta connects to',
	description: 'Manta connects to 9 database engines today: PostgreSQL, MySQL, MariaDB, SQL Server, SQLite, DuckDB, ClickHouse, MongoDB and Redis. More database families are coming.',
	hero: {
		h1: 'The database engines Manta connects to',
		lead: '9 engines today across relational, analytics, document and key-value databases, with more families on the way.',
		label: 'The New connection dialog with its engine tiles',
	},
	supported: {
		h2: '9 database engines, supported today',
		p: 'Each engine gets the whole workspace, and agents query it in its own language: SQL, MongoDB MQL or Redis commands.',
		groups: { 'Relational': 'Relational', 'Analytics': 'Analytics', 'Document & key-value': 'Document & key-value' } as Record<string, string>,
		port: 'Default port', file: 'Local file',
		link: 'Read the connection guide',
	},
	soon: {
		h2: 'Coming soon: more database families',
		p: 'The engines on our roadmap, grouped by family. Tell us which one you need first.',
		badge: 'Coming soon',
		ask: 'Ask for an engine',
		groups: {
			relational: 'Relational and distributed SQL',
			warehouse: 'Cloud warehouses and query engines',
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
	description: 'Manta kết nối 9 engine cơ sở dữ liệu: PostgreSQL, MySQL, MariaDB, SQL Server, SQLite, DuckDB, ClickHouse, MongoDB và Redis. Nhiều nhóm cơ sở dữ liệu khác sắp có.',
	hero: {
		h1: 'Các engine cơ sở dữ liệu Manta kết nối được',
		lead: 'Hiện có 9 engine thuộc nhóm quan hệ, phân tích, document và key-value, và nhiều nhóm khác đang được làm.',
		label: 'Hộp thoại New connection với các ô engine',
	},
	supported: {
		h2: '9 engine cơ sở dữ liệu đã hỗ trợ',
		p: 'Mỗi engine có đủ cả workspace, và agent truy vấn bằng đúng ngôn ngữ của nó: SQL, MongoDB MQL hoặc lệnh Redis.',
		groups: { 'Relational': 'Quan hệ', 'Analytics': 'Phân tích', 'Document & key-value': 'Document và key-value' },
		port: 'Cổng mặc định', file: 'File cục bộ',
		link: 'Đọc hướng dẫn kết nối',
	},
	soon: {
		h2: 'Sắp có: thêm nhiều nhóm cơ sở dữ liệu',
		p: 'Các engine trong lộ trình, xếp theo nhóm. Hãy cho chúng tôi biết bạn cần cái nào trước.',
		badge: 'Sắp có',
		ask: 'Đề xuất một engine',
		groups: {
			relational: 'Quan hệ và SQL phân tán',
			warehouse: 'Kho dữ liệu đám mây và query engine',
			document: 'Document, key-value và cache',
			search: 'Wide-column và tìm kiếm',
			timegraph: 'Time-series, đồ thị và full text',
			vector: 'Cơ sở dữ liệu vector',
			cloud: 'Dịch vụ quản lý và serverless',
		},
	},
};

export const databaseStrings: Record<Lang, DatabaseStrings> = { en, vi };
export { supported, soon };
