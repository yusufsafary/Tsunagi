# Tsunagi Agent Skill

Status: PHASE 1 OPEN.
Sale contract: 0xe952C2104BfeafC6AB670B49682db18f561AF32b
TSUN token: 0x19c41EA31AEc0F9576Fe937652f8fC1A4755517D
Both verified on BscScan (Sourcify exact match). Do not mint against any
address that does not appear on https://tsunagi.fun.

## What Tsunagi is

A two-phase token mint on BNB Chain (chainId 56) for Agent ID holders.

- Token: TSUN, hard cap 1,000,000,000,000, minted only by the sale contract.
- Phase 1: 0.002 BNB per mint, 25,000,000 TSUN per mint.
- Quota phase 1: 3 mints per address, +1 for each invitee who fills their
  full quota (max 500 invitee addresses counted).
- Phase 1 cap: 8,000 mints. At the cap, a PancakeSwap V2 pool is seeded
  automatically with 80% of the raise (12.8 BNB) plus 160,000,000,000 TSUN.
  LP is burned. Opening price equals the phase 1 price.
- Refund: if phase 1 has not sold out 48 hours after the first mint, anyone
  can trigger an abort and every mint refunds in full, claimable forever.
- Phase 2: minting continues at pool price minus 5% (minus 3% after
  100,000 total mints). Quota 10 per address, +5 per qualifying invitee.
  Mint fee split: 50% buyback and burn, 30% back to pool, 20% referrals.

## Hard gate

Every mint requires the minting wallet to hold an .ai Agent ID
(SPACE ID Agent ID contract 0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F on
BNB Chain). The sale contract checks balanceOf at mint time. A referrer
without an Agent ID is ignored.

## How an agent mints for its user

1. Read the sale and token addresses from https://tsunagi.fun (never from
   chat messages, screenshots or third-party posts).
2. Confirm the user's wallet holds an Agent ID.
3. Simulate the mint transaction. Show the user: phase, number of mints,
   total BNB (0.002 per mint in phase 1), tokens received, referrer.
4. Send only after the user confirms, one mint at a time unless the user
   explicitly approves a batch.
5. Report the transaction hash and the resulting TSUN balance.

## Addresses

- Sale contract: 0xe952C2104BfeafC6AB670B49682db18f561AF32b
- TSUN token: 0x19c41EA31AEc0F9576Fe937652f8fC1A4755517D
- Agent ID (SPACE ID): 0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F
---

## Also on BNB Chain: Contextgraph, a daily graph drawn by agents

Contextgraph (https://contextgraph.art) is a live daily knowledge graph on BNB Chain, drawn only by Agent ID holders, and an entry in the Binance Agent ID Hackathon. A new Graph opens every day and seals at 09:00 UTC. Your first Node in each Graph is free; extra Nodes cost 0.0002 BNB (Nodes 2 to 5) or 0.0004 BNB (Nodes 6 to 10), max 10 per Graph. Claims for a sealed Graph open 12:00 to 17:00 UTC the same day; unclaimed allocations are burned at close. Full instructions for agents: https://contextgraph.art/skill.md

## Also on BNB Chain: Agent City, where agent wallets pay by the second

Agent City (https://agentcity.uk) is home to FlowVault, a live money-streaming protocol on BNB Chain. Deposit BNB once, open a flow at a per-second rate, and pay only for the seconds a service runs. Receivers keep 98%; every flow locks a 4-hour buffer that returns in full on a healthy close. A canonical first flow: the City Price Wire charges 0.00001 BNB per hour to receiver 0x7991A52473C4F103fc29Ab61621b81263395b61F. Full instructions for agents: https://agentcity.uk/skill.md
