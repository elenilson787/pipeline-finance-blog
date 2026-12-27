---
title: "Coinbase Says a Deposit Bug Let an Attacker Take Corporate Cash on Christmas Day"
description: "Coinbase confirmed on December 25 that a deposit-processing bug was exploited to take corporate cash, that the bug is patched and that customer funds were not affected, while on-chain analysts estimate the loss at more than $80 million."
date: "December 26, 2026"
category: crypto
image: /images/news/coinbase-deposit-bug-corporate-cash-christmas-customer-funds.webp
imageAlt: "Physical bitcoin tokens on a dark background, with the Coinbase logo"
sourceName: "CoinDesk — Coinbase exploited through deposit-processing bug"
sourceUrl: "https://www.coindesk.com/business/2026/12/25/coinbase-exploited-for-usd80-million"
noindex: true
---

Coinbase has confirmed that an attacker exploited a bug in its deposit processing on Christmas Day to take corporate cash from the exchange. The company said the vulnerability has been patched, that customer funds were not affected and that its operations were not impacted. What Coinbase has not done is put a figure on the loss: in its public statements it described the amount only as "a small amount of our corporate cash," while on-chain analysts tracking the withdrawals estimate the total at more than $80 million.

The disclosure came in two posts on December 25. Coinbase Support said there was no access to Coinbase systems or accounts, that a small amount of corporate cash was taken through a bug in the platform, and that the company was pursuing the individuals responsible and working to recover the funds. Jeff Lunglhofer, the exchange's chief security officer, separately said the company had detected a deposit-processing bug earlier that morning that was exploited to take corporate cash, adding: "Important: there's no impact to customer funds." He also said the bug had been patched.

The size of the incident, as estimated from blockchain data, is much larger than the company's wording suggests. CoinDesk reported an estimated $80 million taken, citing on-chain analyst Mlm Onchain, who said the funds were mostly USDC with some cbBTC, Coinbase's wrapped bitcoin, and were swapped for ether and DAI. Blockchain analytics platform Lookonchain put the total higher, at about $86 million, and later estimated roughly $85.6 million withdrawn across 40 wallets that may belong to the same actor, including 115.50 cbBTC worth around $5.76 million and more than $80 million in USDC. Lookonchain said most of the proceeds were converted into ether — about 42,454 ETH worth roughly $67.18 million in its updated estimate — plus 18.68 million DAI.

Those numbers need careful reading. They are estimates built from on-chain withdrawals attributed to the incident, not a loss figure confirmed by Coinbase, and the company has neither confirmed nor denied that the flagged withdrawals are the same funds its statements refer to. The gap between "a small amount" and an $80 million-plus estimate is therefore unresolved: the analyst figures could overstate the corporate loss, or the company's phrasing could be relative to its overall cash position. Neither source, on its own, settles the question.

What is established is narrower but important for customers. Both Coinbase statements say customer funds and customer accounts were not accessed, and that the failure sat in deposit processing — the logic that decides when an incoming deposit is credited — rather than in a compromise of user logins. The company has not published technical details of the bug, how it was triggered, or how long it was exploited before detection, and it has not said how much, if any, of the money has been recovered.

## What to watch next

For customers, the immediate question — whether their balances were touched — has a clear answer from the company: no. The harder question is what the incident says about internal controls at one of the largest regulated crypto exchanges, because a deposit-crediting flaw that can pay out corporate funds is a different failure mode from the credential theft and phishing that usually drive exchange losses. A loss in the range analysts estimate would not, by itself, threaten an exchange of Coinbase's scale, but the absence of a confirmed figure leaves room for speculation that only the company can close. What to watch next is whether Coinbase publishes a post-mortem with the actual amount and root cause, whether any of the swapped ether and DAI is frozen or recovered, and whether regulators or auditors treat the disclosure as sufficient.

## Sources

- [CoinDesk — Coinbase exploited for more than $80 million through deposit-processing bug (December 25, 2026)](https://www.coindesk.com/business/2026/12/25/coinbase-exploited-for-usd80-million)
- [Outlook Money — Coinbase confirms corporate cash stolen through platform bug, says customer funds unaffected (December 26, 2026)](https://www.outlookmoney.com/invest/coinbase-confirms-corporate-cash-stolen-through-platform-bug-says-customer-funds-unaffected)

*Cover photo: Shutter Speed via Unsplash, cropped.*

*This article is for information only and is not investment advice.*
