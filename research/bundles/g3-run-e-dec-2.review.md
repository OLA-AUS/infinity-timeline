# Review: Run E, December 2026 — 3c part 2 (League of Legends), 3b part 3 (sales measures), 3b part 4 (landmark releases)

Three bundles in one PR. Every source was opened at import. Harvest files: `g3c-run-e2-dec`, `g3b-run-e3-dec`, `g3b-run-e4-dec`.

## 3c part 2: League of Legends (`gaming-history-3c-online-mobile-esports`)

**Added**
- 6 events: 1M downloads (Feb 2010); 67M monthly (Jan 2014); 100M monthly (Sep 2016); 8M daily peak concurrent (Sep 2019); 180M across five games (Oct 2021); Worlds 2023 final at 6.4M (Esports Charts).
- New topic `g3c_e2_topic_lol_player_growth`, with 5 claims, all labelled company-reported.
- Claim `g3c_e2_claim_lol_3_6m_is_joystiq_figure`.

**Checked at import**
- The Beck interview has no monthly figure.
- The 4 Feb 2010 release (MMOHuts reprint) says the game "launched on Oct. 27, 2009 in North America and Europe".
- MCV gives 67M monthly (up from 32M in 2012).
- Forbes reports 100M, from the Polygon interview.
- TechSpot gives 180M, and Riot's clarification that it double-counts across games.

**Changes from the bundle**
- **8M peak (2019):** the GamesBeat page shows no date or byline, so I added two sources:
  - Riot's own post: "Every day we see about 8 million peak concurrent players in League", with its footnote (August average across Riot, Tencent and Garena regions).
  - Game Developer, dated 17 Sep 2019.
  - The claimant source is now Riot's post.
- **Worlds 2024:** `g3c_e2_worlds_2024_final_peak` was the same event as `lol_worlds_2024_peak`, which was dated only to the year. I narrowed it to 2 Nov 2024, the final, by hand, and noted the 6,941,610 vs 6,856,769 split.
- **Engadget and Esports Charts 2024:** already on file.

## 3b part 3: GTA VI estimates and how sales are measured (`gaming-history-3b-releases-industry`)

**Added**
- 5 events:
  - Sensor Tower's 19.1M copies / $1.84bn estimate. Men's Journal says it "includes months of pre-orders".
  - GTA V's first-day sell-through above $800M (2013 8-K).
  - Minecraft passing 300M (Oct 2023).
  - Take-Two's FY2026 10-K totals.
  - BG3 on PS5 (6 Sep 2023).
- 5 claims on `best_selling_games`:
  - Sensor Tower.
  - The basis of Take-Two's $3.79bn.
  - "Sell-through" in 2013.
  - The Net Bookings definition.
  - Piscatella. Axios shows no byline or date, so the claim has no `madeAt`.
- New topic `g3b_e3_sales_metrics`.

**Evidence and corrections**
- **Evidence added to existing claims:**
  - PocketGamer.biz on `claim_minecraft_425m`. The claimant stays GamesRadar+ until Xbox Wire is opened.
  - The CD PROJEKT Q1 2026 release on `claim_witcher3_65m`.
  - The 10-K on `claim_gta_v_235m`.
- **Witcher 3:** `witcher_3_units_2026` is moved to May 2026, because the Q1 release already says 65 million. The PDF shows no exact day. `dateNote` and summary were hand-edited (`manualEdits`).
- **Duplicates:** the GTA VI 8-K and the Q2 FY27 release were already on file under EDGAR URLs that include leading zeros. The bundle's copies were pointed at `src_rockstar_gta6_launch_8k_2026` and `src_ttwo_q2fy27_8k_2026`, and the duplicate source file was removed.
- **Not added:**
  - tbreak's RDR2 "89 million" (not opened).
  - Sensor Tower's later 24.6M and 47.8M estimates (not opened).

## 3b part 4: landmark releases and sales milestones

**Added**
- 7 landmark release events, each checked at import:
  - Super Mario 64 (Japan, 23 Jun 1996)
  - Final Fantasy VII (Japan, 31 Jan 1997)
  - Grand Theft Auto (PC, 28 Nov 1997)
  - StarCraft (31 Mar 1998)
  - Ocarina of Time (Japan, 21 Nov 1998)
  - Half-Life 2 (16 Nov 2004, the first game that required Steam)
  - Breath of the Wild (3 Mar 2017)
- 2 company-reported sales milestones:
  - PUBG at 75M+, in Krafton's release datelined 9 Dec 2021.
  - Cyberpunk 2077 at 40M+, from CD PROJEKT's H1 release, 2 Sep 2026.

**Changes from the bundle**
- **Ocarina of Time:** the summary no longer cites Game Developer's 7.6M, which was not opened.
- **Cyberpunk 2077:** the event and claim now say Phantom Liberty sold "15 million copies in less than three years", which is what the release says, rather than "in July 2026". The claim's steelman no longer cites a 2020 report that wasn't opened. The 3 July 2026 first announcement is noted as unconfirmed.
- **Half-Life 2:** the source is a community-edited wiki on Valve's domain, and the event says so.

## Still open
- The `Wikidata` Q-ids for all the new release events.
- Remaining landmark releases:
  - Tetris on Game Boy
  - GoldenEye 007
  - Counter-Strike 1.0
  - GTA III
  - Call of Duty and Call of Duty 4
  - Guitar Hero
  - Minecraft 1.0
  - Among Us
- Company figures: Minecraft 350M, Super Mario Bros. 40M, Pokémon Red/Green/Blue, BG3 sales from Larian, and Animal Crossing: New Horizons' worldwide release day.
- Riot's own Worlds viewing figures.
- The Polygon interview from 2016.
- Business Wire copies of the 2010 and 2011 Riot releases.
