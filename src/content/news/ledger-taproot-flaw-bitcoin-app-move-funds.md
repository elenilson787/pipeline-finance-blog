---
title: "Ledger Tells Taproot Users to Move Bitcoin Today After App Flaw Put Keys at Risk"
description: "Ledger confirmed on December 11 that older versions of its Bitcoin app could leak Taproot private keys, urging affected users to update first and move their funds today. Galaxy Research estimates about 1,211 BTC sat in exposed addresses."
date: "December 12, 2026"
category: "crypto"
image: "/images/news/ledger-taproot-flaw-bitcoin-app-move-funds.webp"
imageAlt: "A Ledger Nano S hardware wallet on a wooden table. Photo: Motokoka, Wikimedia Commons, CC BY-SA 4.0"
sourceName: "The Block"
sourceUrl: "https://www.theblock.co/news/business/2026-12-11-ledger-confirms-flaw-in-older-bitcoin-app-versions-urges-affected-taproot-users-to-move-funds-today-454711"
---

Ledger, one of the best-known hardware wallet makers, issued an urgent security update on December 11, telling some Bitcoin users to move their funds the same day. The warning covers people who sent bitcoin from Taproot addresses — those starting with "bc1p" — using a version of Ledger's Bitcoin app older than 2.6.0. "Treat the whole account as potentially at risk and move your funds today," the company wrote.

The flaw sits in how older versions of the app signed Taproot transactions. Every signature needs a one-time random number called a nonce, and the old app generated it in a way that could let an attacker recover the private key from past transactions already recorded on the blockchain. Version 2.6.0, released on November 12, switched to the method recommended by BIP-340, the Taproot signature standard. Ledger said the update was general security hardening, not a response to an exploit.

## How big is the exposure?

Galaxy Research estimated that about 52,000 Taproot addresses holding roughly 1,211 BTC — about 0.006% of all bitcoin in circulation, or roughly $58 million at current prices — had signed enough transactions to be potentially exposed. The risk concentrates in heavily reused addresses: those that had signed roughly 55 or more transaction inputs before the November 12 fix.

The damage so far looks small. Galaxy found 22 Taproot addresses emptied between December 1 and 10, each having signed 61 or more inputs, totalling 1.1 BTC (about $53,000) that has not moved since. Galaxy stressed that the issue is "almost certainly specific to Ledger's Bitcoin app," not a flaw in Taproot or in Bitcoin itself.

Most users are not affected. Native SegWit addresses starting with "bc1q," nested SegWit addresses starting with "3," legacy addresses starting with "1," and Taproot accounts that have only ever received bitcoin are not at risk. The 24-word recovery phrase is not affected either.

## What affected users should do

The order matters. For Nano S Plus, Nano X, Nano Gen5, Flex, and Stax devices, Ledger says to update the Bitcoin app to version 2.6.0 first — updating Ledger OS first if needed — and only then move the Taproot funds, preferably to a new wallet with a fresh recovery phrase. At minimum, users should move to a different account or a bc1q address. Moving coins with the old app would sign one more flawed signature. Owners of the older Nano S should move their Taproot funds to a Native SegWit account right away.

The flaw came to light after developer Robert Clarke, co-founder of Bitcoin marketplace Satflow, warned on December 10 that he had been helping people whose Taproot funds had been emptied, and sent full technical details to Ledger's security team. Ledger thanked Clarke for the disclosure through its bug bounty program. It is a software bug, not hardware tampering — but the lesson is the same: update the app, then move the coins.

## Checking whether you are affected

Most Ledger users are not in the exposed group, and the article's boundaries are precise: the risk covers bitcoin sent from Taproot addresses starting with bc1p using a Bitcoin app older than 2.6.0, concentrating in addresses that signed roughly 55 or more inputs. Receive-only Taproot accounts, bc1q and legacy addresses, and the recovery phrase itself are not affected. Galaxy's estimate — about 52,000 addresses and 1,211 BTC potentially exposed, with 1.1 BTC found emptied — puts the scale in proportion. For those who are affected, the order of operations matters: update the app first, then move funds, because moving with the old app signs one more flawed signature.

This article is for informational purposes only and does not constitute financial or investment advice.

## Sources

- The Block, "Ledger confirms flaw in older Bitcoin app versions, urges affected Taproot users to move funds today," December 11, 2026
- Galaxy Research, via The Block, on Taproot exposure estimates, December 11, 2026
- TheStreet, "Ledger urges Bitcoin holders to act quickly over app flaw," December 11, 2026
- Cover photo: Motokoka, Wikimedia Commons, CC BY-SA 4.0
