---
title: Connections
description: Engines, SSH tunnels, TLS, keyring secrets, organizing connections, and importing them from other clients and project folders.
sidebar:
  order: 1
---

A connection is a saved database endpoint plus the policy agents work under. You create it once, and Manta stores the settings in a config file and the secrets in the OS keyring.

## Engines

| Engine | Picker group | Default port | Default database | User when Username is blank |
|---|---|---|---|---|
| SQLite | Relational | file | `main` | n/a |
| PostgreSQL | Relational | 5432 | `postgres` | `postgres` |
| MySQL | Relational | 3306 | none | `root` |
| MariaDB | Relational | 3306 | none | `root` |
| SQL Server | Relational | 1433 | `master` | none |
| DuckDB | Analytics | file | `main` | n/a |
| ClickHouse | Analytics | 8123 | `default` | none |
| Amazon Redshift | Analytics | 5439 | `dev` | `postgres` |
| Apache Doris | Analytics | 9030 | none | `root` |
| StarRocks | Analytics | 9030 | none | `root` |
| QuestDB | Analytics | 8812 | `qdb` | `admin` |
| Trino | Analytics | 8080 | none | `manta` |
| Presto | Analytics | 8080 | none | `manta` |
| Apache Druid | Analytics | 8888 | `druid` | none |
| Apache Pinot | Analytics | 8099 | `default` | none |
| Snowflake | Analytics | cloud | none | n/a |
| Google BigQuery | Analytics | cloud | none | n/a |
| Databricks SQL | Analytics | cloud | none | n/a |
| Amazon Athena | Analytics | cloud | none | n/a |
| MongoDB | Document & key-value | 27017 | `admin` | none |
| Redis | Document & key-value | 6379 | `db0` | none |
| Valkey | Document & key-value | 6379 | `db0` | none |
| KeyDB | Document & key-value | 6379 | `db0` | none |
| Dragonfly | Document & key-value | 6379 | `db0` | none |

The default database is the one Manta opens when **Database** is left empty. For Redis, Valkey, KeyDB and Dragonfly, **Database** takes a database number, written `db3` or `3`.

SQL engines are queried with SQL, MongoDB with MQL (`db.<collection>.<op>(...)`), and Redis, Valkey, KeyDB and Dragonfly with Redis CLI commands. Agent statements in all three languages are classified. See [Approvals and access policy](/docs/guides/approvals/).

## Creating a connection

Click **New Connection** in the Connection Hub, the **+** button in the sidebar, or run **New Connection…** from the command palette.

1. Pick the engine. **Search engines…** matches the engine name and common aliases, such as `pg`, `psql`, `sqlite3`, `tsql`, `ch`, `mongo` or `valkey`.
2. Fill in the form. Its title is **New \<engine\> connection**.
3. Click **Test connection** to check it, then **Save**.

When you edit a connection, the form is titled **Edit "\<name\>"** and the button reads **Save changes**. The engine cannot be changed after the connection is created. **Delete** is in the edit form footer.

### Tabs

The form has up to four tabs: **General**, **Tunnel**, **TLS** and **Safety**.

| Engine | Tabs |
|---|---|
| Server engines, such as PostgreSQL, ClickHouse, Trino or MongoDB | General, Tunnel, TLS, Safety |
| Snowflake, BigQuery, Databricks SQL, Athena | General, TLS, Safety |
| SQLite | General, Tunnel, Safety |
| DuckDB | General, Safety |

A dot on a tab shows that its feature is on, or that one of its fields has an error. When you save with errors, the form opens the first tab that has one.

### Validation

| Field | Rule | Message |
|---|---|---|
| **Name** | Required | `Name is required` |
| **Host** (server engines) | Required | `Host is required` |
| **Port** | 1 to 65535 | `Port must be 1-65535` |
| **Database file** (SQLite, DuckDB) | Required | `Database file path is required` |
| **Agent query timeout (seconds)** | Whole number, `0` or more | `Agent query timeout must be a whole number of seconds (0 = no limit)` |

The tunnel and TLS fields have their own rules, listed in their sections below.

## General tab

### Name and environment

- **Name**: shown in the sidebar, tabs and approval cards.
- **Environment**: `local` (default), `staging` or `prod`. The environment sets the connection's colour everywhere it appears. A `prod` target also changes how [Compare & Sync](/docs/guides/compare-sync/) asks for confirmation, and a `prod` connection set to auto-approve shows a warning on the **Safety** tab.

### Server engines: connect by Host or URL

**Connect by** switches between two ways to enter the address.

**Host** shows these fields:

| Field | Notes |
|---|---|
| **Host** | Required. IPv6 addresses work. |
| **Port** | Prefilled with the engine's default port. |
| **Database** | Optional. Empty means the engine's default database. |
| **Username** | Optional. See the table above for the fallback. |
| **Password** | Optional. Stored in the keyring. |

Below the fields, a read-only **URL** line shows the address as a URL, without the username or password.

**URL** takes one connection URL and fills the fields from it. Switching from Host to URL pre-fills the URL from the current fields. See [Connection URLs](#connection-urls).

### Engine settings

Some server engines have extra fields on the General tab. All are optional.

| Engine | Fields |
|---|---|
| ClickHouse | **Native TCP port**, used only to open `clickhouse-client` |
| Amazon Redshift | **AWS Region**, **AWS Profile**, **Cluster identifier**, **Serverless workgroup**. Fill in a region and a cluster or workgroup to sign in with IAM. |
| Trino, Presto | **Catalog**, **Schema**, **Bearer Token** |
| Apache Druid | **Bearer Token** |
| Apache Pinot | **Controller URL**, which lets Manta list tables, and **Bearer Token** |
| MongoDB | **SRV DNS discovery (mongodb+srv)**, **Additional hosts**, **Auth source**, **Replica set**, **Read preference** |
| Redis, Valkey, KeyDB | **Topology**. See [Redis Sentinel and Cluster](#redis-sentinel-and-cluster). |
| Redis, Valkey, KeyDB, Dragonfly | **Key separator (optional)**, which splits key names into folders. The default is `:`. |

Trino, Presto, Druid and Pinot use the bearer token when it is set, then the username and password, then no sign-in.

### Redis Sentinel and Cluster

**Topology** says how the servers behind the connection work together. The default is **Standalone**.

| Topology | Engines | Fill in |
|---|---|---|
| **Sentinel** | Redis, Valkey, KeyDB | **First Sentinel host**, **Sentinel port**, **Master name**, and your other Sentinels in **Other nodes (optional)** |
| **Cluster** | Redis, Valkey | **Host** and **Port** of one node, and more in **Other nodes (optional)**. Manta finds the rest. |

- With Sentinel, Manta finds the primary, and finds the new one after a failover without a reconnect. It asks Sentinel for the primary before each change. If another server took over, Manta does not send the change and asks you to refresh and try again.
- A cluster has only database 0, and does not work with SSH tunnels or proxies. Rows whose keys are in different slots cannot be saved together.
- Around a failover, the servers themselves can lose changes that they had confirmed.

### Cloud engines

Snowflake, BigQuery, Databricks SQL and Athena have no host and port to fill in. Pick how to sign in, then fill in the fields that mode shows.

| Engine | Always needed | Sign-in modes |
|---|---|---|
| Snowflake | **Account** | **Key-Pair (RSA JWT)**, **Programmatic Access Token (PAT)**, **Browser SSO (ExternalBrowser)**, **OAuth 2.0 (PKCE)**, **Password (Legacy)** |
| Google BigQuery | **Project ID** | **Service Account JSON**, **Google Application Default Credentials (ADC)**, **Google OAuth 2.0 (Browser PKCE)** |
| Databricks SQL | **Workspace Host**, **HTTP Path** | **Personal Access Token (PAT)**, **OAuth 2.0 Service Principal (M2M)**, **OAuth 2.0 User-to-Machine (Browser PKCE)** |
| Amazon Athena | **AWS Region**, **Workgroup** | **AWS Profile**, **Environment Variables**, **Static Access Keys**, **AWS CLI SSO / Credential Process** |

The browser modes open your default browser and return to Manta when you finish. Tokens, private keys and service account JSON are stored in the keyring.

- On BigQuery, **Max Bytes Billed (optional)** caps what one query may scan. Browsing a table reads its rows without running a query.
- On Athena, set **S3 Output Location** if the workgroup has none.
- These engines have no Tunnel tab.

### File engines: SQLite and DuckDB

- **Database file**: the path to the file, with **Browse…** to pick it. Required.
- **SQLCipher key** (SQLite only): optional. See [SQLCipher](#sqlcipher).

If the file does not exist, **Test connection** reports `File not found — it will be created when you first connect`.

### Credential Profile and AWS IAM

On server engines the General tab also has:

- **Credential Profile (overrides password)**: pick a saved profile, or **None**. When a profile is selected, the password comes from it instead of the **Password** field. See [Credential profiles](#credential-profiles).
- **AWS IAM Region (optional)** and **AWS Profile** (PostgreSQL, MySQL and MariaDB only). See [AWS RDS IAM](#aws-rds-iam).

### Group, tags and favorites

- **Group**: a dropdown of your groups, **None**, and **New group…**, which turns the field into a text box for a new group name.
- **Tags**: comma-separated. See [Tags](#tags) for the limits.
- **Pin to Favorites**: shows the connection in the **Favorites** section at the top of the sidebar.

## Connection URLs

The URL field accepts these schemes. The scheme must match the engine you picked. MySQL and MariaDB accept each other's scheme, and so do Redis, Valkey, KeyDB and Dragonfly.

| Engine | Schemes |
|---|---|
| PostgreSQL | `postgres://`, `postgresql://` |
| MySQL, MariaDB | `mysql://`, `mariadb://` |
| SQL Server | `mssql://`, `sqlserver://` |
| ClickHouse | `clickhouse://`, `clickhouses://` |
| Amazon Redshift | `redshift://`, `redshifts://` |
| Apache Doris, StarRocks | `doris://`, `starrocks://` |
| QuestDB | `questdb://` |
| Trino, Presto | `trino://`, `trinos://`, `presto://`, `prestos://` |
| Apache Druid, Apache Pinot | `druid://`, `druids://`, `pinot://`, `pinots://` |
| Snowflake | `snowflake://` |
| Google BigQuery | `bigquery://`, `bq://` |
| Databricks SQL, Amazon Athena | `databricks://`, `athena://` |
| MongoDB | `mongodb://`, `mongodb+srv://` |
| Redis | `redis://`, `rediss://` |
| Valkey, KeyDB, Dragonfly | `valkey://`, `valkeys://`, `keydb://`, `keydbs://`, `dragonfly://`, `dragonflys://` |

A `jdbc:` prefix is ignored. A scheme can end in `+ssh`, for example `postgres+ssh://`, to turn on the SSH tunnel.

What Manta reads from the URL:

- **Host**, **Port**, **Database**, **Username** and **Password**, percent-decoded. A part the URL leaves out is reset: the port goes back to the engine default and the database becomes empty.
- `user` or `username`, and `password`, in the query string, when the URL has no credentials before the `@`.
- **TLS** is turned on by `sslmode=require`, `sslmode=verify-ca` or `sslmode=verify-full`, by `ssl`, `usessl` or `tls` set to `true` or `1`, and by the schemes that end in `s`, such as `clickhouses`, `rediss` and `trinos`, and `mongodb+srv`. A URL never turns TLS off.
- **SSH tunnel** settings, which also switch the Tunnel tab to **SSH**:

| Parameter | Sets |
|---|---|
| `ssh=user@host:port` | SSH username, host and port in one value. `[host]:port` works for IPv6. |
| `sshhost`, `ssh_host` | SSH host |
| `sshport`, `ssh_port` | SSH port |
| `sshuser`, `ssh_user`, `sshusername`, `ssh_username` | SSH username |
| `sshpassword`, `ssh_password` | SSH password, and password authentication |
| `sshkey`, `ssh_key`, `sshkeypath`, `ssh_key_path` | Private key path, and key authentication |
| `sshpassphrase`, `ssh_passphrase` | Key passphrase |

Other query parameters are ignored.

While the URL cannot be read, **Save** and **Test connection** wait. The field shows why:

| Message | Cause |
|---|---|
| `Not a connection URL (e.g. postgres://user@host:5432/db)` | No scheme, or no `//` after it |
| `“<scheme>” URLs are not supported — ...` | A scheme Manta does not know |
| `Not a <engine> URL (<scheme>://…)` | A scheme for a different engine than the form's |
| `Port must be 1-65535` | Port is 0, not a number, or out of range (also for `sshport`) |

The error text never repeats the URL, so a password in it is not shown.

## Environment variables in fields

These fields expand `$VAR`, `${VAR}` and `${VAR:-fallback}` from Manta's environment each time it connects:

- host, username and database
- database file path
- SSH host, SSH username and private key path
- jump host and jump username
- tunnel command
- SOCKS5 host

`$$` gives a literal `$`. A variable that is not set and has no fallback stays as typed. In `${VAR:-fallback}`, an empty variable also uses the fallback.

## Tunnel tab

Pick **Off**, **SSH** or **Command**. Only one tunnel is active at a time.

### Off

With the tunnel off, you can still route the connection through:

- **Reusable SSH Tunnel Profile**: a saved SSH profile, or **None**. See [SSH tunnel profiles](#ssh-tunnel-profiles). If you have no profiles yet, the tab says `SSH Tunnel Profiles: none saved yet (manage in Hub → Tools → Profiles…)`.
- **SOCKS5 Proxy Host (optional)** and **SOCKS5 Port** (default 1080), shown when no SSH profile is selected.

### SSH

| Field | Default | Required |
|---|---|---|
| **SSH host** | | Yes |
| **Port** | 22 | Yes, 1 to 65535 |
| **SSH username** | | Yes |
| Authentication | **Password** | One of **Password**, **Private key**, **SSH Agent** |

Authentication methods:

- **Password**: **SSH password**, stored in the keyring.
- **Private key**: **Private key path** (required, for example `~/.ssh/id_ed25519`; a leading `~` is expanded) and **Key passphrase** (optional, stored in the keyring).
- **SSH Agent**: uses the keys loaded in your running agent. On Linux and macOS that is the agent at `SSH_AUTH_SOCK`. On Windows Manta tries the OpenSSH agent pipe first, then Pageant.

Validation messages: `SSH host is required`, `SSH port must be 1-65535`, `SSH username is required`, `Private key path is required`.

#### Jump host

Turn on **Connect via jump host (bastion)** to add one hop. Manta connects to the jump host first and reaches the SSH host through it. The jump host has its own fields:

| Field | Default |
|---|---|
| **Jump host** | required |
| **Port** | 22 |
| **Jump username** | required |
| Authentication | **Password**, **Private key** or **SSH Agent** |
| **Jump password** | for password authentication |
| **Jump private key path** and **Jump key passphrase** | for key authentication |

Only one jump host is supported.

#### Host keys

Manta always verifies the SSH server's host key, for the jump host and the SSH host alike.

- It reads `~/.ssh/known_hosts` and never writes to it.
- It keeps its own `known_hosts` file in its data directory, where keys you trust are added.
- Plain, `[host]:port` and hashed entries are supported. `@cert-authority` and `@revoked` markers, wildcard patterns and SSH host certificates are not. Lines Manta cannot parse are skipped.

The first time you reach an unknown host, Manta shows the key's SHA256 fingerprint: `Unknown SSH host key <host>:<port> (<fingerprint>)`. Click **Trust & retry** in the form, or **Trust and connect** when connecting from the sidebar or a workspace. If a known host's key has changed, Manta refuses to connect and reports `SSH host key changed for <host>:<port>`.

### Command

Runs your own tunnel program before connecting, for example:

```bash
kubectl port-forward svc/postgres {local_port}:5432
```

| Field | Default | Notes |
|---|---|---|
| **Tunnel command** | | Required. Runs with `sh -c` on Linux and macOS, `cmd /C` on Windows. |
| **Fixed local port (optional)** | **Auto (uses {local_port})** | Leave empty to let Manta pick a free port. |
| **Ready timeout (s)** | 15 | At least 1. |

Placeholders in the command: `{local_port}`, `{remote_host}` and `{remote_port}`. The remote host and port are the connection's **Host** and **Port**. The same values are in the `MANTA_LOCAL_PORT`, `MANTA_REMOTE_HOST` and `MANTA_REMOTE_PORT` environment variables.

Without a fixed local port, the command must use `{local_port}` or `MANTA_LOCAL_PORT`, or the form shows `Include {local_port} in the command or set a fixed local port`.

Manta waits until the local port accepts a TCP connection. If the command exits first, the connection fails with `tunnel command exited (...)` and the start of the command's error output. The command is stopped when the connection closes.

Other validation messages: `Tunnel command is required`, `Local port must be 1-65535`, `Ready timeout must be at least 1 second`.

## TLS tab

| Control | Default | Notes |
|---|---|---|
| **Encrypt with TLS** | Off | Turns TLS on. A URL with TLS parameters also turns it on. |
| **CA certificate** | empty | Optional path to a PEM CA file. |
| **Client certificate** | empty | Optional path, for mutual TLS. |
| **Client key** | empty | Optional path to the PEM private key, for mutual TLS. |
| **Accept invalid server certificates (insecure)** | Off | Skips server certificate checks. |

A client certificate and a client key go together. Without the other, the form shows `Client key is required with a client certificate` or `Client certificate is required with a client key`. A leading `~` in the paths is expanded.

Manta reads the client key file when you save and stores its contents in the keyring, not the path. When you edit the connection later, the **Client key** field is empty and shows `(unchanged)`. If the file cannot be read, saving fails with `Cannot read client key <path>: ...`.

Server certificates are checked against the system root certificates plus your CA file. **Accept invalid server certificates** lets expired, self-signed and wrong-host certificates through. Use it only for local or development servers.

Support differs per engine:

| Engine | CA file | Client certificate | Accept invalid certificates |
|---|---|---|---|
| PostgreSQL | Yes | Yes | Yes |
| MySQL, MariaDB | Yes | Yes | Yes |
| ClickHouse | Yes | Yes | Yes |
| Redis, Valkey, KeyDB, Dragonfly | Yes | Yes | Yes |
| Trino, Presto, Druid, Pinot and the cloud engines | Yes | Yes | Yes |
| MongoDB | Yes | Yes, with the certificate and key in one PEM file | Yes |
| SQL Server | No | No | Yes, as "trust the server certificate" |

On SQL Server, TLS on means encryption is required. TLS off means encryption is not used.

## Safety tab

| Control | Default | Notes |
|---|---|---|
| **Project repo path** | none | The folder agents start in for this connection. **Choose…** opens a folder picker and **Clear** removes it. You can also type the path. Without it, agents start in a scratch folder. See [Agents](/docs/guides/agents/). |
| **Read-only** | Off | Blocks every write, from agents and from you. |
| **Auto-approve AI writes** | Off | Agent writes run without asking. |
| **Agent query timeout (seconds)** | 30 | Limit for agent reads. `0` means no limit. |

The two switches are exclusive. Both off means approval required, the default. When the environment is `prod` and auto-approve is on, the tab shows `Warning: this is a prod connection. AI agents will be able to write to it without asking for approval.` See [Approvals and access policy](/docs/guides/approvals/) for what each mode does.

## Test connection

**Test connection** opens a fresh connection with the values in the form, including the tunnel, and closes it again. It does not save anything.

| Result | Shown as |
|---|---|
| Connected | `✓ Connected · <time> ms` (`<1 ms` when under a millisecond) |
| File engine, file missing | `File not found — it will be created when you first connect` |
| Unknown SSH host key | The fingerprint and **Trust & retry** |
| Error | The error message |
| No answer within 20 seconds | `timed out after 20 s` |

While it runs, the footer shows `Testing…`. Any edit to the form clears the last result.

## Secrets in the system keyring

Manta stores secrets in the OS keyring under the service name `manta`, one entry per connection:

| OS | Keyring |
|---|---|
| macOS | Keychain |
| Windows | Credential Manager |
| Linux | Secret Service (for example GNOME Keyring or KWallet) |

What goes in the keyring:

- database password
- SSH password and key passphrase, and those of the jump host
- TLS client key (its PEM contents)
- SQLCipher key

The connection list itself, without secrets, is saved as `connections.json` in Manta's config folder: `~/.config/manta/` on Linux, `~/Library/Application Support/manta/` on macOS and `%APPDATA%\manta\` on Windows. On Linux and macOS the file is readable only by you.

When you edit a connection, a stored secret shows `(unchanged)`. Leave it empty to keep it, type a new value to replace it, or click **Clear** to remove it on save. **Duplicate** copies the secrets to a new keyring entry. Deleting a connection removes its keyring entry.

## Credential and SSH profiles

Profiles are reusable settings shared by several connections. Open them from **Tools → Credential & SSH Profiles…** in the Connection Hub, **Profiles…** in an empty hub, or **Credential & SSH Tunnel Profiles…** in the command palette. They are saved in `profiles.json` in Manta's config folder.

### Credential profiles

A credential profile tells Manta where to read a password when it connects, instead of storing it:

| Source | Value | Example |
|---|---|---|
| **Env Var** | Environment variable name | `DB_PASSWORD` |
| **File** | Secret file path | `/run/secrets/db_password` |
| **Command** | Shell command; its output is the password | `aws ssm get-parameter --name /prod/db --query Parameter.Value --output text` |
| **1Password** | 1Password secret reference, read with `op read` | `op://Engineering/Prod DB/password` |
| **Vault** | Vault secret path, read with `vault kv get`, plus **Vault field** (default `password`) | `secret/data/prod/db` |

**Test** checks a profile. Deleting a profile that connections still use asks `Used by <n> connection(s). Delete anyway?`.

### SSH tunnel profiles

An SSH tunnel profile holds **Profile name**, **SSH host**, **Port**, **SSH username**, and either **Private key path (optional)** or **Authenticate with SSH Agent**. Select it on a connection's Tunnel tab with the tunnel set to **Off**.

## AWS RDS IAM

For PostgreSQL, MySQL and MariaDB, set **AWS IAM Region (optional)** to sign in with a short-lived IAM token instead of a password. **AWS Profile** picks the AWS profile. Each token is valid for 15 minutes.

Manta signs the token itself from AWS environment variables or `~/.aws/credentials`. For SSO and assumed-role profiles it falls back to `aws rds generate-db-auth-token`.

**Cloud / RDS Discovery…** in the hub's **Tools** menu, or **Cloud Auth & AWS RDS Discovery…** in the palette, has two tabs:

- **AWS RDS & IAM**: **Discover RDS / Aurora** lists your instances with `aws rds describe-db-instances` for an **AWS CLI profile** and **AWS region**, then **Import Selected** saves them. Instances you already have are marked **Exists**. **Enable AWS IAM SigV4 token auth for IAM-enabled instances** sets IAM sign-in on the ones that support it. This needs the AWS CLI installed and signed in.
- **Cloud SQL · Cloudflare · SOCKS5**: creates a connection with a tunnel preset for the Google Cloud SQL Auth Proxy, Cloudflare Access (`cloudflared access tcp`) or a SOCKS5 proxy. Connections made here go into a group named `Cloud SQL`, `Cloudflare Access` or `SOCKS5`.

## Organizing connections

### Groups

- Create a group with **New group** in the sidebar's **Connection options** menu, or **New group…** in the form's **Group** dropdown.
- Right-click a group header for **Rename…**, **New connection in group** and **Delete group**.
- Drag groups to reorder them, and drag connections between groups.
- Group names are unique regardless of case. Renaming a group to the name of another group merges the two.
- Deleting a group leaves its connections ungrouped.

### Tags

Tags are free text, entered comma-separated. Manta trims them, drops duplicates regardless of case, keeps up to 16 per connection, and cuts each tag to 48 characters.

### Favorites

**Pin to Favorites** in the form, or **Add to Favorites** in the right-click menu, shows the connection in its own **Favorites** section at the top. **Remove from Favorites** takes it out.

### Display options

The sidebar's **Display** menu sets:

| Option | Choices |
|---|---|
| **Group by** | **None**, **Group**, **Tag**, **Engine** |
| **Sort** | **Manual**, **Name A–Z** |
| **Group order** | **Manual**, **Name A–Z** (shown when grouping by **Group**) |
| **Show on row** | **Group**, **Tags** |
| **Favorites only** | On or off |

A row shows at most two tags. The rest are summarised.

### Search

Sidebar search matches name, group, host, database, file path, engine name and badge, environment and tags. Every word you type must match, ignoring case. **Clear filters** resets the search and **Favorites only**.

### Connection menu

Right-click a connection for:

| Item | Does |
|---|---|
| **Connect** | Opens the connection. |
| **Reconnect** | Closes and reopens it. |
| **Copy URL** | Copies the address as a URL without credentials, or the file path for SQLite and DuckDB. |
| **Duplicate** | Copies the connection and its secrets as "\<name\> copy", placed after the original. |
| **Add to Favorites** / **Remove from Favorites** | Pins or unpins it. |
| **Move to group** | Moves it to a group, or **Ungrouped**. |
| **Edit…** | Opens the form. |
| **Delete…** | Deletes it after a confirmation. |

## Import from other clients

Open **Import / Detect…** in the Connection Hub or sidebar, or run **Import Connections from Client…** from the command palette. The **From Database Client** tab reads:

| Client | What it reads | Default location searched |
|---|---|---|
| TablePlus | `Connections.plist`. Passwords are not imported. | macOS, Linux and Windows |
| DBeaver | `data-sources.json`, and its saved credentials when DBeaver uses its default key. With a custom master password you get a warning instead. | macOS, Linux and Windows |
| DataGrip and other JetBrains IDEs | `options/dataSources.xml` from the IDE config, and `.idea/dataSources.xml` in a project | JetBrains config folder |
| Sequel Ace, Sequel Pro (macOS) | `Favorites.plist` | macOS |
| Beekeeper Studio | Its `app.db` (read-only, passwords not read) or a JSON export | macOS, Linux and Windows |
| Navicat | An `.ncx` export file. Passwords are not decrypted. | none, use **Browse file…** |

When the dialog opens, Manta scans every client's default location. **Browse file…** picks a file elsewhere. If nothing is found, the dialog says so and suggests browsing to an export.

What is imported:

- Only PostgreSQL, MySQL, MariaDB and SQLite connections. Others are skipped, and the dialog shows how many with `Skipped <n> unsupported or incomplete ...`. In-memory SQLite databases are skipped.
- SSH tunnel settings from DBeaver, DataGrip and Sequel Ace/Pro.
- TLS, when the client had it on. A client certificate is not imported. You get the warning `<name>: TLS client certificate skipped — select the client certificate and key in Edit to enable mTLS`.
- For TablePlus and DBeaver, the environment is guessed from the client's labels: anything containing `prod` becomes `prod`; `stag`, `test`, `qa` or `uat` becomes `staging`; everything else `local`. Connections from other clients are `local`.

Every imported connection gets the approval required policy. Connections you already have are marked **Already saved**, and those without a password show **Needs password**. Use **Select all** or **Select none**, set an optional **Group:** for the whole import, and click **Import \<n\> connections**.

## Detect from a project folder

The **Detect from Project** tab, or **Detect Connections from Project Folder…** in the palette, scans a folder you choose. It runs only when you click **Scan**. It reads:

| Source | What it finds |
|---|---|
| `.env` and `.env.*` files | Database URLs, Laravel `DB_*` keys, and `PG*`, `POSTGRES_*` and `MYSQL_*` variables |
| `docker-compose*.yml`, `compose*.yml` | Services using `postgres`, `postgis`, `timescaledb`, `pgvector`, `mysql` and `mariadb` images |
| `prisma/schema.prisma` | The datasource URL, including `env("...")` references resolved from `.env` files |
| Rails `config/database.yml` | The `production`, `prod`, `staging`, `development`, `dev` and `test` sections |
| SQLite files | `.sqlite`, `.sqlite3` and `.db` files that really are SQLite |

Rules:

- `.env` files ending in `.example`, `.sample`, `.template`, `.dist` or `.defaults` are skipped.
- The environment comes from the file or section name. A `.env` file name containing `prod` gives `prod`, one containing `stag` gives `staging`, others `local`. In `database.yml`, `production` and `prod` give `prod`, `staging` gives `staging`, and `development`, `dev` and `test` give `local`.
- The scan goes three folders deep, reads config files up to 512 KB, and returns at most 100 connections.
- It skips `.git`, `node_modules`, `target`, `dist`, `build`, `.next`, `.nuxt`, `vendor`, `.venv`, `venv`, `__pycache__`, `.cache`, `.cargo`, `coverage` and `out`.
- The same database found in several files is listed once.

Detected connections get the folder as their project repo path, the folder name as their group, and the approval required policy.

## SQLCipher

Encrypted SQLite databases need a build with the `sqlcipher` feature. Release packages use the plain SQLite driver. See [Install](/docs/start/install/#sqlcipher-build). In a SQLCipher build, enter the key in the **SQLCipher key** field of the SQLite form. Manta stores it in the keyring. Without the feature, a key gives the error `` encrypted databases need the `sqlcipher` feature ``.
