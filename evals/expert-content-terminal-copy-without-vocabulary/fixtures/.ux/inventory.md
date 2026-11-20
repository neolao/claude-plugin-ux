# Inventory

## UI stack
Rust, `clap` for arguments. i18n: none — every message lives in `src/messages.rs`, one constant per message.

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| create | `pgsnap create <db>` | src/cmd/create.rs | take a snapshot of a database | — |
| list | `pgsnap list [<db>]` | src/cmd/list.rs | list snapshots, newest first | — |
| restore | `pgsnap restore <snapshot>` | src/cmd/restore.rs | restore a database from a snapshot | — |

## Existing messages (from `src/messages.rs`)

- `created snapshot "{name}" of {db} ({size})`
- `restored {db} from snapshot "{name}"`
- `restore {db} from snapshot "{name}"? this overwrites the current data [y/N]`
- `error: snapshot "{name}" not found: run 'pgsnap list' to see your snapshots`
- `error: cannot reach the storage bucket "{bucket}": check PGSNAP_BUCKET and your credentials`

## Interaction patterns in use

- confirmations are skipped with `--yes`, for cron
- the retention period comes from `PGSNAP_RETENTION_DAYS` (30 by default)
