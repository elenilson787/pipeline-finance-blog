---
title: "Ethereum Keeps January 26 Target for Glamsterdam Upgrade, Rejects One-Week Delay"
description: "Ethereum's core developers kept January 26, 2027 as the conditional mainnet target for the Glamsterdam upgrade, turning down Lido's request for a one-week delay. The date still depends on a clean Hoodi testnet fork on December 15."
date: "December 13, 2026"
category: "crypto"
image: "/images/news/ethereum-glamsterdam-january-26-2027-mainnet-target.webp"
imageAlt: "A close-up of a physical Ethereum coin. Photo: Ivan Radic, Wikimedia Commons, CC BY 2.0"
sourceName: "crypto.news"
sourceUrl: "https://crypto.news/ethereum-glamsterdam-jan-26-hegota-quantum-security/"
---

Ethereum's core developers have kept January 26, 2027 as the target date for the Glamsterdam upgrade on mainnet, rejecting a request from liquid staking protocol Lido to push it back by one week. The decision came at the All Core Developers Consensus call on December 10 and was reported on December 11 — but the date is a target, not a confirmation.

Lido had asked for the extra week to accommodate an on-chain governance vote before the upgrade. According to the meeting records, none of the client development teams supported the postponement. The chair noted that the schedule already provides 42 days between the Hoodi testnet activation and the proposed mainnet launch, more than the customary 30-day testing window.

The next step is Hoodi. The Ethereum Foundation has scheduled Glamsterdam to activate on Hoodi, the last public test network before mainnet, on December 15 at 19:12:24 UTC (epoch 143,616). At the same moment, Hoodi's block gas limit rises to 200 million, matching capacity already tested on the Sepolia testnet since October 6. Only if Hoodi runs cleanly — and compatible client releases ship before year-end — does the January 26 target hold. The proposed mainnet activation is epoch 505,600, expected around 14:40 UTC.

## What Glamsterdam changes

Glamsterdam combines Amsterdam, the execution-layer upgrade, with Gloas, the consensus-layer upgrade. Its headline features are block-level access lists, which let clients validate transactions in parallel, and proposer-builder separation built into the protocol itself. A change to gas pricing under EIP-8037 raises the cost of creating new state on the network.

That gas change is also why the schedule slipped before. Developers postponed the original October Hoodi activation over smart-contract compatibility concerns, and a later security assessment documented 200 compatibility findings, including 24 that require contract upgrades or migration. On November 26, developers agreed to proceed without protocol changes.

## A cap on mass slashing, and a quantum turn

At the same December 10 meeting, developers agreed in principle to limit how many validators can be penalized in a single block for submitting conflicting attestations. Slashing is how Ethereum punishes validators for consensus violations, and the cap is meant to stop compromised signing keys from triggering widespread financial penalties across staking infrastructure. A maximum of 512 validators per block was among the options discussed. The exact limits are not settled, and the change would not affect the Hoodi activation — developers intend to finalize it before year-end so it can ship with Glamsterdam's mainnet client releases.

Looking past Glamsterdam, developers are making post-quantum validator key registration the centerpiece of the next upgrade, Hegotá. They removed EIP-7805, known as Fork Choice-Enforced Inclusion Lists (FOCIL), after its proponents withdrew support. Its replacement, EIP-8483, would let authorized withdrawal addresses register — and later replace — post-quantum cryptographic material for validators ahead of a future migration. Under the current draft, validators need compounding withdrawal credentials beginning with 0x02 to qualify, and deposits creating new validators with legacy 0x00 credentials would be prohibited. Registering the material would not immediately change how validators sign.

The Ethereum Foundation favors a first-quarter 2027 deployment for Hegotá, with March discussed as a working target, but developers have not agreed on a date. The upgrade after Hegotá has been named Izar and is expected to address the transition to post-quantum validator signatures, with a decision on its approach expected in January. The next consensus-layer developers' meeting is scheduled for December 22.

Ether traded around $1,458 at the December 12 close, up 0.2% on the day, as the wider market steadied after a brutal month.

## What to watch before January 26

The January 26 date is a target with conditions attached, and the article names them: Glamsterdam must activate cleanly on the Hoodi testnet on December 15, and compatible client releases must ship before year-end. The 42-day window between Hoodi and mainnet is longer than the customary 30 days, which is why developers rejected Lido's request for another week. Two quieter items deserve attention as well — the unsettled cap on mass slashing, meant to ship with the mainnet clients, and the December 22 consensus meeting. Beyond Glamsterdam, Hegotá's post-quantum validator registration shows where the roadmap is heading next.

This article is for informational purposes only and does not constitute financial or investment advice.

## Sources

- crypto.news, "Ethereum retains January 26 Glamsterdam target as Hegotá shifts to quantum security" (December 2026): https://crypto.news/ethereum-glamsterdam-jan-26-hegota-quantum-security/
- Ethereum Institutional, "Glamsterdam keeps 26 January mainnet target" (December 11, 2026): https://ethereuminstitutional.org/insights/glamsterdam-keeps-january-target
- Bankless, "Ethereum Devs Pencil In Jan. 26th for Glamsterdam Mainnet" (December 2026): https://www.bankless.com/read/news/ethereum-devs-pencil-in-jan-26th-for-glamsterdam-mainnet
- Basis Desk, "Crypto Market Close Dec. 12, 2026: BTC $47,601 (+0.7%)" (December 2026): https://basisdesk.news/news/crypto-market-close-december-12-2026
