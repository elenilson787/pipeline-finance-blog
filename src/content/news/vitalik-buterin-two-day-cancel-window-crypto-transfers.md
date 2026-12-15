---
title: "Vitalik Buterin Wants Crypto Wallets to Let You Cancel a Transfer for Two Days"
description: "Ethereum co-founder Vitalik Buterin proposed opt-in wallet rules where a single-key transfer stays pending for two days and can be cancelled, arguing users should choose their own reversibility."
date: "December 14, 2026"
category: "crypto"
image: "/images/news/vitalik-buterin-two-day-cancel-window-crypto-transfers.webp"
imageAlt: "Ethereum co-founder Vitalik Buterin speaking at a conference."
sourceName: "Crypto Briefing"
sourceUrl: "https://cryptobriefing.com/vitalik-buterin-two-day-cancellation-window/"
---

Ethereum co-founder Vitalik Buterin has floated a simple-sounding change to how crypto wallets could work: let a transfer approved by a single key sit pending for two days, during which the sender can cancel it before it becomes final. He laid out the idea in a post on X on December 13, and it was reported on December 14 by Crypto Briefing, crypto.news and other outlets.

The key phrase in Buterin's post was "choose your own reversibility." Rather than crypto finance meaning zero reversibility, he argued, users should be able to set their own rules in advance and get clear guarantees about them. In his example, one key can approve a transfer, but execution takes two days, and within that window the transfer can be reverted.

## Not a rollback — a delay

The distinction matters. Nothing in the proposal reverses a settled blockchain transaction or asks the network to rewrite history. The payment simply does not complete during the waiting period, so cancelling stops a scheduled movement of funds rather than undoing a finalized one. The design is opt-in: users and organizations would set their own parameters for how reversible their transfers should be, instead of every wallet following one network-wide waiting period.

Buterin aimed the argument at traditional finance. He said he knows people who were scammed through traditional financial services and received no help from their banks in recovering the money, and that it is easy to overestimate how much security the supposed reversibility of that system actually provides. A programmable rule, in his framing, could beat an opaque process that sometimes protects you and sometimes does not.

The post followed a discussion started on December 12 by Rob Hadick, a general partner at crypto venture firm Dragonfly, about security breaches at traditional fintech companies. Buterin also pointed to formal verification — using mathematical methods to check that software behaves as specified — as a tool that could make customizable wallet protections easier to build.

## The building blocks already exist

This is not a brand-new invention. Smart-contract wallets already support safeguards such as spending limits, multisignature requirements and delayed execution. The Zodiac Delay Modifier, for example, lets transactions enter a waiting period before they can be executed, and owners can cancel pending transactions during that interval; its documentation describes waiting periods of one to seven days as common configurations. Ethereum's account abstraction work likewise gives developers tools beyond a single private key.

For now, though, Buterin's idea is a social media post, not a formal standard or protocol change. There is no Ethereum Improvement Proposal attached to it, no named product offering the feature, and no launch date. He also did not specify which key or approval a cancellation would require — a detail that decides whether the safeguard helps when the original key is the thing that was compromised.

## Why it matters

The proposal targets crypto's two most familiar failure modes: phishing attacks and accidental transfers, where funds are usually gone for good once they leave a wallet. A two-day pending window trades speed for a chance to catch mistakes, which suits large or unusual payments far better than everyday spending. The open questions are practical: who can cancel, what happens if an attacker controls the cancelling key too, and whether wallet makers will make delays a default rather than a buried setting. Until a concrete standard or product appears, this is best read as a design argument from Ethereum's co-founder — influential, but not yet something users can switch on.

*This article is for information only and is not investment advice.*

## Sources

- Crypto Briefing, "Vitalik Buterin proposes two-day cancellation window for crypto transfers" (December 14, 2026): https://cryptobriefing.com/vitalik-buterin-two-day-cancellation-window/
- crypto.news, "Vitalik Buterin says reversible crypto transactions could offer better security than traditional banking" (December 2026): https://crypto.news/vitalik-buterin-reversible-crypto-transactions-traditional-banking-security/
- CoinMarketCap, "Vitalik Buterin Outlines 2-Day Delay to Undo Crypto Sends" (December 14, 2026): https://coinmarketcap.com/academy/article/crypto-transfer-reversal-rules-vitalik-buterin
- Cover photo: Vitalik Buterin at TechCrunch Disrupt London 2015, by John Phillips for TechCrunch, via Wikimedia Commons (CC BY 2.0): https://commons.wikimedia.org/wiki/File:Vitalik_Buterin_TechCrunch_London_2015_(cropped).jpg
