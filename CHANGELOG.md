# Changelog

Release dates use YYYY-MM-DD and match npm publication dates. Earlier local development is listed separately.

## 1.0.3 — 2026-11-29

Standardise the Changelog heading and release-date format. Correct historical npm publication dates, distinguish unpublished development history, and include the updated changelog in the published package and app details README.

## 1.0.2 — 2026-11-29

Distinguish manager image checkpoints ("describing image") from the following text summary. Reset the progress percentage when the work stage changes. Older managers retain the original compaction label.

## 1.0.1 — 2026-11-16

Show an amber "starting model" indicator while the model manager cold-starts the server, using its health endpoint. Keep the waiting request visible as a model start instead of reporting the server as down.

## 1.0.0 — 2026-10-24

First public npm release under @martindye.

Show a 34 px progress ring in the session header, using the local llama-server slot and log. Display prompt-processing progress and live summary-token progress during compaction. Track compaction start/end events and recover the indicator when switching sessions or restarting the host during compaction.

## Development history

- 2026-10-24: add live compaction percentages before the first public release.
- 2026-10-22: add the compaction indicator and fix the session-attachment race.
- 2026-10-11: use a gauge-only face driven by fresh prompt-progress lines; keep speeds and totals in the app bar.
- 2026-10-10: create the first local version, reading the server slot and log.
