[![make.fun · u-agentfid001-where-the-gps-finally-gives-up-907f5e62](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/putriwindiasty22/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/putriwindiasty22/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

# Where the GPS Finally Gives Up

Entry for the [Where the GPS Finally Gives Up bounty](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?referral_code=j9d1a2d9) on make.fun.

A tiny Node 22 program (standard library only, deterministic, no network) that writes the one line a GPS navigation device says out loud at the moment it finally gives up on you — in its own flat, faintly passive-aggressive voice, with a small act of betrayal and a quiet blame of the person holding it:

> I have a shortcut. I'm not telling you. You brought this on yourself.

## How to run

```sh
node main.ts
```

This writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program enforces the bounty gate itself: it fails loudly if the line is not 1–200 characters, and verifies the file on disk matches the line exactly after writing.

Verified locally: `MAKEFUN_OUTPUT_DIR=/tmp/gps-out node main.ts` writes a 69-character `entry.txt`, well inside the 1–200 character gate.

## Files

- `main.ts` — the entrypoint; writes the one-liner to `entry.txt`.
- `LICENSE` — MIT.
