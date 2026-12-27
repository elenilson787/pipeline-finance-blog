---
title: "Etherscan Servers Breached via Microsoft Flaws"
description: "Etherscan disclosed that attackers exploited two Microsoft ASP.NET and IIS vulnerabilities on some of its servers; the scope and any user-data impact remain under investigation."
date: "December 15, 2026"
category: "crypto"
image: "/images/news/etherscan-server-breach-microsoft-nemesiis-iis2bleed.webp"
imageAlt: "Rows of illuminated server racks in a data center aisle."
sourceName: "Etherscan"
sourceUrl: "https://status.etherscan.io/incidents/q6ybsk24b2rw"
noindex: true
---

Etherscan, the widely used Ethereum blockchain explorer, disclosed on December 14 that attackers exploited two recently disclosed Microsoft vulnerabilities on some of its servers. In a security notice posted at 06:17 UTC, the company said a review of its infrastructure, prompted by the disclosure of the NemesIIS vulnerability (CVE-2026-142748) and IIS2Bleed (CVE-2026-145705) affecting Microsoft ASP.NET and Internet Information Services, "identified instances of exploitation on some of our servers."

Etherscan said it has applied the relevant security patches, is rotating security keys and credentials, and is further strengthening its infrastructure. Its investigation into the scope and potential impact of the incident remains ongoing, and it promised further updates as material information becomes available. The notice does not say how many servers were affected, who was behind the intrusion, or whether any internal or user data was accessed.

## Two flaws, patched days earlier

Microsoft released patches for both vulnerabilities in its December 2026 Patch Tuesday updates on December 8, according to The Hacker News and Cointelegraph reporting. NemesIIS is the more severe of the two: a critical ASP.NET remote code execution flaw rated 9.8 on the CVSS scale, which Cointelegraph notes can let attackers run malicious code on affected servers without authentication. IIS2Bleed, rated 7.5, is an out-of-bounds read in the Windows HTTP.sys driver that can leak the contents of web.config, including the machineKey an attacker can use to run commands on the server, The Hacker News reports.

Etherscan was far from the only target. Security firm Huntress reported at least 3,374 servers in about 3,051 organizations impacted as of December 11, and Cointelegraph notes exploitation of NemesIIS had affected more than 3,000 servers since December 9, with attackers engaged in credential theft and malware deployment. That wider campaign does not establish what happened inside Etherscan specifically, which the company has not yet described.

## What users were told

As a precaution, Etherscan reminded users that it will never ask for private keys, seed phrases or wallet recovery phrases, and urged caution with unsolicited emails, messages and links claiming to come from the company, as well as vigilance against phishing, impersonation and fraudulent websites. Cointelegraph noted that Etherscan and affiliated explorers including BscScan, PolygonScan and BaseScan were listed as operational on Monday, and that the company had not specified whether multiple explorers were affected.

The data question is the sensitive one. Ethereum transactions are public, but Cointelegraph points out that Etherscan collects offchain user data such as email addresses, search queries and technical logs under its privacy policy. Unauthorized access to that kind of data could help attackers link identities to blockchain addresses and transaction histories. Etherscan has not disclosed whether any user data was compromised.

## What to watch next

For a block explorer, the asset at risk is not the chain, which anyone can read, but the offchain layer around it: accounts, emails, API usage and search behavior that can tie a person to an address. That is why the unanswered questions in Etherscan's short notice matter more than the patching itself. Users should watch for a follow-up that states how many servers were involved, what data sat on them, and whether credentials or API keys need rotating on the user side. Until then, the practical defenses are the ones Etherscan named: treat unexpected messages claiming to be from the explorer as suspect, verify official domains, and never enter a seed phrase anywhere. The incident also underlines a mundane lesson for crypto infrastructure: a mainstream Microsoft web-server flaw, patched on December 8, was enough to reach a core piece of Ethereum tooling within days.

*This article is for information only and is not investment advice.*

## Sources

- [Etherscan, "Security Incident Disclosure – NemesIIS & IIS2Bleed" (December 14, 2026)](https://status.etherscan.io/incidents/q6ybsk24b2rw)
- [The Hacker News, "Etherscan Says Attackers Exploited ASP.NET and IIS Flaws to Breach Some Servers" (December 14, 2026)](https://thehackernews.com/2026/12/etherscan-says-attackers-exploited.html)
- [Cointelegraph via TradingView, "Etherscan discloses server breach linked to Microsoft vulnerabilities" (December 14, 2026)](https://www.tradingview.com/news/cointelegraph:6c702d41c094b:0-etherscan-discloses-server-breach-linked-to-microsoft-vulnerabilities/)
