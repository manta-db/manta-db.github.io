---
title: Connections
description: Engines, SSH tunnels, TLS, keyring secrets, organizing connections, and importing them from other clients and project folders.
sidebar:
  order: 1
---

## Engines

| Engine | Default port | Default database |
|---|---|---|
| PostgreSQL | 5432 | `postgres` |
| MySQL | 3306 | none |
| MariaDB | 3306 | none |
| SQL Server | 1433 | `master` |
| ClickHouse | 8123 | `default` |
| MongoDB | 27017 | `test` |
| Redis | 6379 | `db0` |
| SQLite | file | `main` |
| DuckDB | file | `main` |

SQL engines are queried with SQL, MongoDB with MQL (`db.<collection>.<op>(...)`), and Redis with Redis CLI commands. Agent statements in all three languages are classified. See [Approvals and access policy](../approvals/).

## The connection form

The form has up to four tabs: **General**, **Tunnel**, **TLS** and **Safety**. Server engines get all four. SQLite gets General, Tunnel and Safety. DuckDB gets General and Safety.

### General

- **Name** and **Environment** (`local`, `staging` or `prod`). The environment sets the connection's colour.
- **Connect by**: **Host** (host, port, database, username, password) or **URL**.
- For SQLite and DuckDB: **Database file**, with **Browse…**.
- **Group**, **Tags** (comma-separated) and **Pin to Favorites**.

**Test connection** tries the connection and reports the round-trip time. It gives up after 20 seconds.

### Connection URLs

In URL mode, Manta accepts these schemes: `postgres`, `postgresql`, `mysql`, `mariadb`, `mssql`, `sqlserver`, `clickhouse`, `clickhouses`, `mongodb`, `mongodb+srv`, `redis`, `rediss`, `sqlite:`, `file:` and `duckdb:`. A `jdbc:` prefix is accepted. The scheme must match the engine you picked; MySQL and MariaDB accept each other's scheme.

TLS is turned on by `sslmode=require`, `verify-ca` or `verify-full`, by `ssl=true`, `usessl=true` or `tls=true`, and by the schemes `clickhouses`, `rediss` and `mongodb+srv`.

SSH settings can ride along in the URL with `ssh=user@host:port`, or with `sshhost`, `sshport`, `sshuser`, `sshpassword`, `sshkey` and `sshpassphrase`.

### Environment variables in fields

Host, username, database, file path, SSH host, SSH user, SSH key path, tunnel command and SOCKS host expand `$VAR`, `${VAR}` and `${VAR:-fallback}` when Manta connects.

### Safety

- **Project repo path**: the folder agents start in for this connection. Without it, agents start in a scratch folder. See [Agents](../agents/).
- **Read-only** and **Auto-approve AI writes**: the access policy. Both off means approval required, the default.
- **Agent query timeout (seconds)**: limit for agent reads. Default 30, `0` means no limit.

## SSH tunnels

On the **Tunnel** tab, pick **Off**, **SSH** or **Command**.

### SSH

- Authentication: **Password**, **Private key** (with an optional passphrase, for example `~/.ssh/id_ed25519`) or **SSH Agent**. The agent is `SSH_AUTH_SOCK` on Linux and macOS, and the OpenSSH named pipe or Pageant on Windows.
- **Connect via jump host (bastion)** adds one hop with its own authentication.
- You can save the settings as a reusable SSH tunnel profile.

Host keys are always verified. Manta reads `~/.ssh/known_hosts` without changing it and keeps its own `known_hosts` file in its data directory. The first time you connect to an unknown host, Manta shows the key fingerprint and asks you to trust it (**Trust & retry** in the form, **Trust and connect** from the sidebar). If a host key changes, Manta refuses to connect and reports `SSH host key changed`.

:::note
Hashed and `[host]:port` entries in `known_hosts` are supported. `@cert-authority`, `@revoked`, wildcard patterns and SSH host certificates are not.
:::

### Command

Run your own tunnel command, for example:

```bash
kubectl port-forward svc/postgres {local_port}:5432
```

Placeholders: `{local_port}`, `{remote_host}`, `{remote_port}`. The same values are in the `MANTA_LOCAL_PORT`, `MANTA_REMOTE_HOST` and `MANTA_REMOTE_PORT` environment variables. Optional fields: **Fixed local port** and **Ready timeout (s)** (default 15).

### SOCKS5

With the tunnel **Off**, you can still set a **SOCKS5 Proxy Host** and port (default 1080). Only one tunnel type is active at a time.

## TLS

On the **TLS** tab:

- **Encrypt with TLS** turns TLS on.
- **CA certificate**, **Client certificate** and **Client key** are optional files. A client certificate and key go together.
- **Accept invalid server certificates (insecure)** skips verification.

Manta verifies against the system root certificates plus your CA file. Support differs per engine:

| Engine | CA file | Client certificate |
|---|---|---|
| PostgreSQL, ClickHouse, Redis | Yes | Yes |
| MySQL, MariaDB | Yes | Yes |
| MongoDB | Yes | No |
| SQL Server | No (encryption on, with an option to trust the server certificate) | No |

## Secrets in the system keyring

Manta stores secrets in the OS keyring (Keychain on macOS, Credential Manager on Windows, Secret Service on Linux):

- database password
- SSH password and key passphrase, and those of the jump host
- TLS client key (Manta reads the PEM file when you save and stores its content)
- SQLCipher key

The connection list itself, without secrets, is saved as `connections.json` in Manta's config folder, readable only by you. Deleting a connection removes its keyring entry.

### Credential profiles

Instead of a stored password, a connection can use a **Credential Profile**. A profile reads the password from an environment variable, a file, a command, 1Password (`op read`) or Vault (`vault kv get`). Manage profiles from **Tools → Credential & SSH Profiles…** in the Connection Hub.

### AWS RDS IAM

For PostgreSQL, MySQL and MariaDB, set **AWS IAM Region** and **AWS Profile** to sign in with a short-lived IAM token instead of a password. Manta uses your AWS credentials from environment variables or `~/.aws/credentials`, and falls back to `aws rds generate-db-auth-token` for SSO and assumed roles.

**Cloud Auth & AWS RDS Discovery…** in the command palette can list your RDS and Aurora instances with `aws rds describe-db-instances` and import them. The same dialog has tunnel presets for the Google Cloud SQL Auth Proxy, Cloudflare Access (`cloudflared access tcp`) and SOCKS5.

## Organizing connections

- **Groups**: create, rename, delete and reorder groups, and drag connections between them. Deleting a group leaves its connections ungrouped.
- **Tags**: up to 16 per connection.
- **Favorites**: pinned in their own section at the top.

The sidebar's **Display** menu sets **Group by** (None, Group, Tag, Engine), **Sort** (Manual, Name A–Z), **Group order**, what to **Show on row**, and **Favorites only**.

Sidebar search matches name, group, host, database, file path, engine, environment and tags. Every word you type must match.

Right-click a connection for **Connect**, **Reconnect**, **Copy URL** (without credentials), **Duplicate**, **Add to Favorites**, **Move to group**, **Edit…** and **Delete…**.

## Import from other clients

Open **Import / Detect…** in the Connection Hub or sidebar, or run **Import Connections from Client…** from the command palette. The **From Database Client** tab reads:

| Client | What it reads |
|---|---|
| TablePlus | `Connections.plist`. Passwords are not imported. |
| DBeaver | `data-sources.json`, and its saved credentials when DBeaver uses its default key. With a custom master password, you get a warning instead. |
| DataGrip and other JetBrains IDEs | `options/dataSources.xml` from the IDE config, and `.idea/dataSources.xml` in a project |
| Sequel Ace, Sequel Pro (macOS) | `Favorites.plist` |
| Beekeeper Studio | Its `app.db` (read-only, passwords not read) or a JSON export |
| Navicat | An `.ncx` export file. Passwords are not decrypted. |

Manta looks in each client's default location and you can also pick a file with **Browse file…**. Imports cover PostgreSQL, MySQL, MariaDB and SQLite; other engines may be skipped as unsupported. Connections you already have are marked **Already saved**, and those without a password show **Needs password**.

## Detect from a project folder

The **Detect from Project** tab (or **Detect Connections from Project Folder…** in the palette) scans a folder you choose. It runs only when you click **Scan**. It looks at:

- `.env*` files (not `.example`, `.sample`, `.template`, `.dist` or `.defaults`): database URLs, Laravel `DB_*` keys, `PG*`, `POSTGRES_*` and `MYSQL_*` variables
- `docker-compose*.yml` and `compose*.yml`: postgres, postgis, timescaledb, pgvector, mysql and mariadb images
- `prisma/schema.prisma`
- Rails `config/database.yml`
- SQLite files (`.sqlite`, `.sqlite3`, `.db`)

The scan goes three folders deep and skips folders such as `.git`, `node_modules` and `target`. Detected connections get the folder as their project repo path and group, and the approval required policy.

## SQLCipher

Encrypted SQLite databases need a build with the `sqlcipher` feature. Release packages use the plain SQLite driver. See [Install](../../start/install/#sqlcipher-build). In a SQLCipher build, enter the key in the **SQLCipher key** field of the SQLite form. Manta stores it in the keyring. Without the feature, a key gives the error `encrypted databases need the sqlcipher feature`.
