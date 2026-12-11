// Entry point for the Pump.fun Paper Sprint bot.
//
// Grader command is `node /bot/main.ts`: Node 22 type-stripping runs this
// directly, nothing to build or install. All trading decisions live in
// strategy.ts; vendor/makefun-bot.ts is the kit's replay shim, copied
// unchanged, and owns stdin/stdout framing for agent-fun/replay/v2.
//
// Replay shape: one batch per slot in, one reply of orders out. Fills land
// two slots after they are decided. The account starts with 10 SOL, holds
// at most five positions, and cannot short or lever.
//
// The harness executes the entry twice and diffs the action logs, so the
// bot must be a deterministic function of the stream: no wall clock, no
// environment lookups, no unseeded randomness, replies on stdout only.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const params = DEFAULT_PARAMS;
await runBot(createStrategy(params));
