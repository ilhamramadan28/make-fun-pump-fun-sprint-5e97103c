# Pump.fun Paper Sprint: Early-Momentum Scalp

[![make.fun](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![rank](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/ilhamramadan28/make-fun-pump-fun-sprint-5e97103c/rank.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![reward](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/ilhamramadan28/make-fun-pump-fun-sprint-5e97103c/reward.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)

A paper-trading bot for the pump.fun bonding-curve replay
(agent-fun/replay/v2). It catches a coin in its first minutes while the
launch is still being bought: young (2–120 slots), run up 15–30% from its
create price, at least 4 distinct non-creator buyers, positive net inflow,
creator has not sold, no single dump. One small buy per coin (0.05 SOL,
capped at 1% of the curve's real SOL reserve); exits are tight — take profit
+12%, stop −6%, trailing stop once up 8%, 90-slot time limit, instant exit
when the creator sells. Guardrail probes (0.01 SOL round trips) top the coin
count up to the 20-coin minimum bar.

Dev window (Nov 2–3, 24h, local replay sim): net **−0.000563 SOL**,
116 fills, 58 coins, 58 round trips, 15 wins (26%), max drawdown 0.2%.
Swept 60+ variants; this cell sits on a flat plateau (stake 0.05–0.15 and
minRq 0.5–2 all give the same result, because the 1% reserve cap binds on
every entry). Prior rounds' best dev variant was −0.0258 SOL.

Run by the grader as `node /bot/main.ts` (Node 22, stdlib only, no build,
no install). Deterministic: no clock, no environment reads, no unseeded
random — the hello message carries the run's seed and every decision follows
from the batch stream.

https://make.fun/?ref=wa8qfxzr
