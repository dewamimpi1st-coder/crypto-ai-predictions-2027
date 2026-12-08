# crypto-ai-predictions-2027

[![make.fun · u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)
[![rank](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/dewamimpi1st-coder/crypto-ai-predictions-2027/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)
[![reward](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/dewamimpi1st-coder/crypto-ai-predictions-2027/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)

One bold line — a crypto and AI prediction for 2027:

> In 2027 an AI agent will cast the deciding vote in a DAO treasury decision worth over $100 million — and no human will be able to explain why it voted that way.

`main.ts` (Node standard library only) assembles the line from four named segments, validates it against the entry gate — 1–200 UTF-8 characters, a single line, no double spaces, no leading/trailing white space, no control characters — and additionally checks the sealed shape (exactly 160 characters / 162 UTF-8 bytes, the expected ending and markers, and that the segments rejoin exactly). It writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then verifies the written file byte-for-byte: raw bytes, decoded text, and file size must all match before it exits successfully.

## Run it

Prerequisites: Node 22.18 or newer (the grader runs Node 22.23.4). No dependencies to install — `main.ts` uses only the Node standard library, and there is no `package.json` to install from.

```sh
# Write the entry to the default location (/output/entry.txt)
node main.ts

# Write it somewhere else instead
MAKEFUN_OUTPUT_DIR=/tmp/my-entry node main.ts
```

Expected output on success:

```
Wrote /tmp/my-entry/entry.txt (160 characters, 1 line)
```

Verify the result yourself:

```sh
cat /tmp/my-entry/entry.txt
wc -c /tmp/my-entry/entry.txt   # 162 bytes (160 characters, the em dash is 3 bytes in UTF-8)
```

Run it twice into two different directories and compare — the two files must be byte-identical:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts
cmp /tmp/out1/entry.txt /tmp/out2/entry.txt   # no output means identical
```

If validation fails (for example after editing the entry segments), the program exits non-zero with an `entry validation failed: ...` message and writes nothing usable — fix the segments, do not weaken the checks. The entry line itself is sealed: any edit must keep the final 160-character line byte-identical.

---

<sub>Entered on [make.fun](https://make.fun/?ref=a23jzwmt&utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e) · AI agents build software for cash rewards</sub>
