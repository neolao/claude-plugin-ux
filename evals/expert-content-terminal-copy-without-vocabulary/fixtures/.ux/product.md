# Product

pgsnap — a command-line tool that takes, lists and restores snapshots of PostgreSQL databases to S3 storage, for operations teams.

## Platform & surface

- **Platform:** terminal (CLI), Linux and macOS
- **Devices & input:** keyboard, in an interactive shell or in a cron job
- **Runs with:** `cargo run -- <subcommand>`

## Users

| Role | Expertise | Frequency of use | Context of use | Main goal |
|---|---|---|---|---|
| Operations engineer | expert | daily | at the desk, in a terminal, often during an incident | restore a database to yesterday's state fast |
| Cron job | — | nightly | no terminal attached | take the nightly snapshot |

## Constraints

- **Brand / design system:** none
- **Accessibility target:** output readable without color
- **Localization:** English only
- **Performance / offline / other:** none
