# Run I: the other chat's parts 1–5 — harvest review

The "Research run H" chat researched Run I in five parts. The site has Run I parts 1–2 from the other chat (PRs 96–97), so several items overlap, sometimes under the same reserved ids. This PR keeps everything on file. It imports only new items, maps duplicates onto existing ids (with their sources added) and adds claims to the existing topics.

## New events (27)
- **US:**
  - EO 14160 (20 Jan 2025) and Proclamation 10886 (national emergency);
  - Proclamation 10903 (Alien Enemies Act), A.A.R.P. v. Trump (16 May 2025) and Trump v. CASA (27 Jun 2025);
  - **Trump v. Barbara** (30 Jun 2026; checked by search: Roberts for the Court, 6–3; Thomas, Alito and Gorsuch dissenting);
  - FY2025 border figures (237,538 Pew/House vs 237,565 CBP preliminary, both kept in the note);
  - **FY2026** (98,708 Southwest Border Patrol apprehensions, DHS preliminary of 16 Oct 2026, checked by search; DHS's "lowest in history" framing is disputed in the note by CBP's FY1968 figure);
  - ICE removals in FY2025 (TRAC).
- **UK:**
  - Rwanda: the NAO costs (Mar 2024), the £715m breakdown (Dec 2024), the Safety of Rwanda Act (25 Apr 2024), the treaty (5 Dec 2023) and Starmer's cancellation (6 Jul 2024);
  - HC 997 (RQF 6 threshold and the end of overseas care-worker recruitment, 22 Jul 2025);
  - the 32% Immigration Skills Charge rise (16 Dec 2025);
  - earned settlement (2 Nov 2026).
- **EU and Europe:**
  - the General Court orders on the EU–Turkey Statement (28 Feb 2017);
  - Italy–Albania: first transfers and the Rome court ruling (Oct 2024), and the Gjadër repatriation centre (Mar 2025);
  - Denmark–Rwanda: the joint statement (Sep 2022) and the pause in favour of the EU (25 Jan 2023);
  - Sweden: border controls (12 Nov 2015), carrier ID checks (4 Jan 2016), asylum applications 2015–16 and the 2021 law.
- **Australia–PNG:** the Regional Resettlement Arrangement (19 Jul 2013).

## New claims (16)
- **`mig_topic_intent`:**
  - Andrew Neather (labour migration's "subsidiary political purpose");
  - Census Bureau (majority-minority projection), with Alba's critique added as evidence against;
  - Fukuyama ("demography is not destiny").
- **`mig_topic_routes`:**
  - EU–Turkey: European Commission vs Amnesty and MSF;
  - Rwanda: Sunak vs Starmer, with Braverman and the Law Society;
  - Operation Sovereign Borders: Morrison, ABC Fact Check, UNHCR and the Kaldor Centre.

## Merged, not duplicated
- **Events:**
  - UK–Rwanda partnership → `mig_rwanda_medp`;
  - Italy–Albania protocol and CJEU ruling → `mig_it_alb_protocol` and `mig_it_alb_cjeu`;
  - Bundestag 2025 → `mig_bt2025`;
  - white paper → `mig_ukwp2025`;
  - Operation Sovereign Borders → `mig_aus_osb`;
  - J.G.G., EU–Turkey, the Rwanda UKSC ruling and flight, EO 14159, Sweden's 2016 law and Denmark's L 226 kept their existing ids.
- **Claims:**
  - Judis & Teixeira → `mig_claim_edm_premise` (with their later qualifications and Fukuyama's critique as evidence);
  - Pew Hispanic shift → `mig_claim_vote_not_uniform`.
- **Sources:** those with the same URL as one on file were reused (EO 14159, the CJEU release, Pew validated voters, ONS, BKA, police guidance, Bracero, IZA, the J.G.G. and Barbara slip opinions).

## Fixed at import
- **`mig_barbara`:** now carries the slip opinion's line-up.
- **`mig_ice_fy25`:** placed at the end of FY2025.

## Still open (the chat's own manual-check list, 36 items)
- the CBP and DHS releases for FY2025 and FY2026;
- the ICE Congressional Justification;
- the ECtHR interim measure (14 Jun 2022);
- COM(2016) 231 and the EU–Turkey studies (Mesnard et al. 2024);
- the Italian government's defence of the Albania centres;
- the CJEU judgment in C-414/25 (still awaited);
- Neather's Guardian and Evening Standard pieces;
- Sweden's extension to May 2027;
- Command Paper CP 944 vs CP 994;
- the made SI number for the Immigration Skills Charge.
