# Review: Run O, Bundles 20d and 20e (`us-regime-change`)

## 20d: why the US is so involved in Middle East instability
The research reply was harvested after `repairBundleText` removed 97 pasted citation links. 9 new events (the Quincy meeting reuses `aid_quincy`, which gets the FRUS memorandum as a second source), 10 sources, 12 claims; topic `us_topic_why_mideast`; groups `us_middle_east_policy_turning_points` and `us_regime_change_cases`.
- Eight explanations are set side by side with no winner: oil and petrodollars, Cold War containment (and Chomsky's "indigenous nationalism" reading), Israel as a strategic asset, al-Qaeda's stated grievances against the 9/11 Commission's "deeper ideology" reading, democracy promotion against its critics, arms sales (SIPRI 2026), regional causes, and costs (Costs of War).
- Changes by the coding chat:
  - Exact days from the standard record, each with a note: Eisenhower's message to Congress (5 Jan 1957), the Lebanon landing (15 Jul 1958), the Beirut barracks bombing (23 Oct 1983).
  - The group additions the research asked for. `us_regime_change_cases` uses `us_panama_invasion_1989` in place of the UN resolution event.
  - The two evidence additions to `why_us_aids_israel` claims (`claim_lobby_dominant`, `claim_strategic_case`).
- Not done: topic-to-topic links (not supported yet), and Kuwait 1990 → the 1996 fatwa (section 2.3 not opened).

## 20e: before-and-after indicators
The research reply was harvested after `repairBundleText` removed 84 pasted citation links. 5 events (4 researched plus 1 added), 16 sources, 13 claims; topics `us_topic_afghanistan_after_2001` and `us_topic_syria_war`; claims added to `us_topic_iraq_after_2003` and `us_topic_libya_better_worse`; group `us_country_indicators`.
- The Iraq sanctions child-mortality dispute is kept as four claims (Zaidi & Smith Fawzi 1995, UNICEF 1999, Blair 2010, Dyson & Cetorelli 2017), with the current World Bank series as evidence.
- Changes by the coding chat:
  - The events' dates were put into the usual date object.
  - The Afghanistan topic needed an event, so I added `us_afghanistan_war_begins_2001` (7 Oct 2001, Britannica opened; Wikidata Q182865). The Syria topic hangs off the existing `syria_protests_begin`.
  - The four evidence additions the research asked for: the World Bank GNI and HDR 2025 figures for `us_claim_fac_collapse` (they confirm a fall but not the FAC's exact figures); IBC against the Lancet survey (counts and survey estimates are not comparable); Dyson & Cetorelli on `us_claim_costs_outweigh`.
  - The 21 SERIES lines are saved as `research/series/bundle-20e-before-after-indicators.csv` (126 rows); the site has no chart view yet.
- Funding notes kept in the sources: Freedom House's FY2024 accounts show 88% US government grants, while its 2025 country pages say Freedom in the World itself is funded from non-government sources. Arab Barometer's funders include MEPI and NED (US government-funded); these were not opened.

## Left for later
- From 20d:
  - the Carter Doctrine (23 Jan 1980); the 1973 embargo and DEFCON 3; the 2001 AUMF; "axis of evil"; Bush's 2005 inaugural; Obama in Cairo; the JCPOA and US withdrawal; the Abraham Accords; Afghanistan 2021;
  - Pape and Chalmers Johnson (blowback); Gholz & Press (oil overstated); Gause (Iran–Saudi cold war); Pursley (Sykes-Picot); Spiro (petrodollar securities);
  - the White House $142bn and State Dept arms-sale figures; Hartung's "inflated" claim; Quincy Institute and Costs of War funders; displacement (38 million); SIPRI's 33% Middle East share; DoD/CRS cost figures; critics of the Costs of War methods.
- From 20e:
  - UN IGME, UNESCO literacy, UNHCR, IOM DTM (Libya, Iraq), UCDP, V-Dem scores;
  - pre-2011 Libya and pre-2003 Iraq Freedom House scores; HDR 2010 and the FAC report opened directly; Afghanistan life expectancy; Gallup and ORB polls;
  - the reasons for Libya's 2023 spikes in child mortality and life expectancy (Derna?), and Iraq's 1989–91 figures.
