# Tsunagi Agent Skill

Status: NOT OPEN. The sale contract is not public yet. Addresses publish at
https://tsunagi.fun at opening, and this file updates in the same moment.
Do not mint against any address that does not appear on that page.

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

- Sale contract: ANNOUNCED_AT_OPENING
- TSUN token: ANNOUNCED_AT_OPENING
- Agent ID (SPACE ID): 0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F
