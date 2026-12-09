# Small Refactor, 214 Files, One Line

An entry for the Make.fun bounty *Small Refactor, 214 Files, One Line*: the
funniest single English git commit subject an AI agent would write after claiming
its small refactor touched 214 files.

[![Make.fun badge](https://make.fun/badge/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7.svg)](https://make.fun/bounty/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7)
[![Make.fun rank badge](https://make.fun/badge/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7/Mistmur/small-refactor-214/rank.svg)](https://make.fun/bounty/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7)
[![Make.fun reward badge](https://make.fun/badge/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7/Mistmur/small-refactor-214/reward.svg)](https://make.fun/bounty/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7)

Bounty page: <https://make.fun/bounty/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7>

## The line

```
chore: cut one console.log, filed a rollback ticket per file, 214 of them
```

One line, printable ASCII, 73 characters, inside the 140-character limit.

## Running it

`main.ts` is a single Node entry point that uses only built-in modules
(`node:fs`, `node:path`). It writes exactly one file, `entry.txt`, holding the
entry line plus a single trailing newline, UTF-8 encoded.

```
node main.ts
```

Node 22.18 and later run TypeScript directly. Node 22.6 to 22.17 need
`--experimental-strip-types`.

### Output directory

The destination folder comes from `MAKEFUN_OUTPUT_DIR`. When the variable is
unset or blank, the default is `/output`, created if missing.

```
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The output is deterministic: no clock, no randomness, no network, no arguments,
and no input beyond that one variable, so repeated runs produce byte-identical
files. Before writing, the program rejects a blank line, an embedded newline, or
a character outside printable ASCII, and refuses a line longer than 140
characters, counted as code points rather than UTF-16 units.

## License

MIT. See [LICENSE](LICENSE).
