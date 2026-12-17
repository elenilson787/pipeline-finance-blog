---
title: "SEC Staff Say Permissionless DeFi Lending Pools Are Not Securities Transactions"
description: "The SEC's Division of Corporation Finance said on December 16 that supplying non-security crypto to certain permissionless onchain lending pools does not involve the offer or sale of securities — if no one can materially change what lenders earn."
date: "December 17, 2026"
category: "crypto"
image: "/images/news/sec-staff-onchain-lending-pools-not-securities-defi.webp"
imageAlt: "The U.S. Securities and Exchange Commission headquarters building in Washington, D.C."
sourceName: "U.S. Securities and Exchange Commission"
sourceUrl: "https://www.sec.gov/newsroom/speeches-statements/corpfin-statement-onchain-lending-pools-121626"
---

The U.S. Securities and Exchange Commission's Division of Corporation Finance published a statement on December 16 setting out its view that certain onchain crypto lending pools do not involve the offer or sale of securities. Participants in those pools, the staff said, do not need to register their transactions with the Commission or fit them into a registration exemption. Decrypt reported the same conclusion on December 17, calling it the latest in a series of staff statements reshaping crypto rules without formal rulemaking.

The scope is narrow and conditional. The statement covers permissionless pools that lend non-security crypto assets — assets such as bitcoin and ether — through smart contracts, including the issuing and redeeming of pool tokens that represent a supplier's share, and the activities of pool providers, administrators, suppliers, borrowers, liquidators and price oracles around them.

## The test is who can change the terms

Only two kinds of pool qualify. The first runs on non-privileged smart contracts: fixed, immutable code that no one can alter after deployment. The second uses privileged contracts, but only where the access controls do not let the provider, an administrator or anyone else take an action that materially affects the returns suppliers earn.

The staff listed five actions that cross that line: changing interest-rate parameters, adding or removing assets that can be borrowed or posted as collateral, changing origination or liquidation loan-to-value ratios, changing the share of interest the pool retains, and directing the contracts to move assets to another pool. Routine maintenance stays on the safe side: technical upgrades, bug fixes, security patches, choosing or changing the price oracle, and providing the software interface.

The reasoning runs through the Supreme Court's Howey test. A supplier holds a pro rata beneficial ownership interest in the pool's assets, sharing its profits and losses, rather than a note or debt claim with a promisor and a promised sum. With no one able to steer the economics, the staff concluded, returns are not driven by the essential managerial efforts of others. That is the explicit contrast with centralized "earn" products such as BlockFi, where customers held fixed claims against a company.

## Clarity with an expiry risk

The statement is staff guidance, not law. It says in its own words that it has "no legal force or effect," the Commission has neither approved nor disapproved its content, and the conclusion depends on each pool's facts. A future administration could rewrite it, and courts are not bound by it.

It also leaves the biggest practical question open. Many large lending protocols let governance or administrators tune rates, collateral lists and risk parameters — exactly the powers the statement puts outside its covered set — and the staff did not say how time locks, the waiting period between announcing and executing a change, affect the analysis. Pools with those controls still face case-by-case assessment.

## The context behind the headline

For DeFi builders, the value of the statement is a map, not a shield. It tells protocol designers which architectural choices keep a lending pool outside securities registration in the staff's view — immutable code, or admin powers that cannot touch lender economics — and which choices invite scrutiny. That creates a real trade-off: the same controls that let a protocol react to a hack or a collapsing collateral asset are the ones that move it out of the covered category. Users should read it the same way. Nothing in the statement makes a pool safe, audits its code or guarantees withdrawals when liquidity is tight; it addresses registration, not risk. What to watch is whether the Commission turns this staff view into binding rules, and whether major protocols redesign toward immutability or keep governance control and accept the legal grey area.

This article is for information only and is not investment advice.

## Sources

- [U.S. Securities and Exchange Commission, Division of Corporation Finance, "Statement on Onchain Lending Pools" (December 16, 2026)](https://www.sec.gov/newsroom/speeches-statements/corpfin-statement-onchain-lending-pools-121626)
- [Decrypt, "The SEC Just Blessed DeFi Lending—Without Writing a Rule" (December 17, 2026)](https://decrypt.co/385310/sec-just-blessed-defi-lending-without-writing-rule)

Cover photo: U.S. Securities and Exchange Commission headquarters, by Ajay Suresh, via Wikimedia Commons (CC BY 4.0), cropped.
