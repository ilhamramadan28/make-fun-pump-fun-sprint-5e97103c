// Pump.fun Paper Sprint entry point (agent-fun/replay/v2).
//
// The grader runs `node /bot/main.ts` — Node 22 strips the types, so there
// is no build step and nothing to install. The trading logic lives in
// strategy.ts; the wire protocol is the kit's SDK shim, vendored byte for
// byte at vendor/makefun-bot.ts.
//
// The bot trades pump.fun bonding curves on a forward replay of real chain
// data. One batch per slot arrives on stdin and the bot answers each batch
// with its orders for that slot (at most 16 per reply). Fills land two slots
// after the decision. Capital is 10 SOL, at most 5 open positions, no
// shorts, no leverage.
//
// Every entry is executed twice and the two action logs must match byte for
// byte, so the bot is deterministic: no clock, no environment reads, no
// unseeded random. The hello message carries the run's seed and every
// decision follows from the batch stream. Replies go to stdout only;
// nothing here writes diagnostics anywhere.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
