# Run G: Wikidata ids for bundle movements-2000s-2020s-6a-protest

Seven of the 37 events in bundle 6a have their own Wikidata item and can be given a Q-id now. Four more need a manual check. The other 26 have no item about that specific event.

## TL;DR
- Set wikidata on 7 events: egypt_jan25_protests (Q29198), occupy_wall_street_begins (Q180654), occupy_global_day_oct_2011 (Q3133630), gaddafi_killed (Q431888), michael_brown_killed_ferguson_2014 (Q17501769), george_floyd_murder (Q95579249) and protests_2020_us (Q95965839).
- Check 4 events by hand: libya_uprising_feb_2011, syria_protests_begin, blm_hashtag_founded_2013 and chauvin_convicted. Each has only a broader item (a war, the uprising as a whole, the movement, or the criminal case), not one about that exact event.
- The other 26 events have no item of their own, including every Weinstein court event, the Me Too milestones, Mubarak's resignation, Ben Ali's flight and the Egyptian internet shutdown.

## Delta

```json
{
  "bundle": "movements-2000s-2020s-6a-protest",
  "researchedAt": "2026-12-03",
  "scope": "delta: Run G Wikidata ids for bundle 6a; sets wikidata only on events with their own Wikidata item; no other fields changed",
  "sources": [],
  "events": [],
  "links": [],
  "groups": [],
  "topics": [],
  "claims": [],
  "openQuestions": [
    "set wikidata of egypt_jan25_protests to Q29198 (2011 Egyptian revolution, opened https://www.wikidata.org/wiki/Q29198)",
    "set wikidata of occupy_wall_street_begins to Q180654 (Occupy Wall Street, opened https://www.wikidata.org/wiki/Q180654)",
    "set wikidata of occupy_global_day_oct_2011 to Q3133630 (15 October 2011 global protests, opened https://www.wikidata.org/wiki/Q3133630)",
    "set wikidata of gaddafi_killed to Q431888 (killing of Muammar Gaddafi, opened https://www.wikidata.org/wiki/Q431888)",
    "set wikidata of michael_brown_killed_ferguson_2014 to Q17501769 (shooting of Michael Brown, opened https://www.wikidata.org/wiki/Q17501769)",
    "set wikidata of george_floyd_murder to Q95579249 (murder of George Floyd, opened https://www.wikidata.org/wiki/Q95579249)",
    "set wikidata of protests_2020_us to Q95965839 (George Floyd protests, opened https://www.wikidata.org/wiki/Q95965839)",
    "check manually: libya_uprising_feb_2011 - candidates Q81545 (Libyan Civil War, start time 15 February 2011, the whole 2011 war), [wikidata](https://www.wikidata.org/wiki/Q81545) Q371620 (First Battle of Benghazi, 15-20 February 2011)", [wikidata](https://www.wikidata.org/wiki/Q371620)
    "check manually: syria_protests_begin - candidates Q14746872 (Syrian revolution, start time 15 March 2011, the uprising phase as a whole rather than the 18 March Daraa protests), [wikidata](https://www.wikidata.org/wiki/Q14746872) Q178810 (Syrian Civil War, start time 15 March 2011)", [wikidata](https://www.wikidata.org/wiki/Q178810)
    "check manually: blm_hashtag_founded_2013 - candidates Q19600530 (Black Lives Matter, the social movement, inception 13 July 2013; matches only if the event is meant as the movement's founding)", [wikidata](https://www.wikidata.org/wiki/Q19600530)
    "check manually: chauvin_convicted - candidates Q95753357 (2020 case against Derek Chauvin, the criminal case/trial item, not a conviction item)", [wikidata](https://www.wikidata.org/wiki/Q95753357)
    "no own Wikidata item found for: me_too_founded_burke, bouazizi_self_immolation, bouazizi_death, ben_ali_flees, egypt_internet_shutdown, mubarak_resigns, damascus_protests_mar_2011, adbusters_occupy_call, we_are_the_99_percent_tumblr, zuccotti_park_cleared, doj_ferguson_findings, nyt_weinstein_report, new_yorker_farrow_report, milano_metoo_tweet, time_poy_silence_breakers, lemonde_open_letter_2018, pew_blm_support_june_2020, weinstein_ny_conviction_2020, blmgnf_finances_ap_2022, weinstein_la_conviction_2022, pew_blm_support_april_2023, weinstein_conviction_overturned, weinstein_retrial_verdict_2025, weinstein_third_trial_mistrial_2026, weinstein_mann_count_dismissed_2026, weinstein_sentenced_2026"
  ]
}
```

## Why each item matches
- **Q29198 (2011 Egyptian revolution)**: described as "political upheaval in Egypt, leading to ouster of President Hosni Mubarak", with start time 25 January 2011 and end time 11 February 2011. [wikidata](https://www.wikidata.org/wiki/Q5988947) [wikidata](https://www.wikidata.org/wiki/Q29198) The bundle event egypt_jan25_protests is the uprising itself, which your matching rule allows. It is not used for egypt_internet_shutdown or mubarak_resigns.
- **Q180654 (Occupy Wall Street)**: described as "2011 protest in New York against wealth inequality", with point in time 17 September 2011 and location Zuccotti Park. [wikidata](https://www.wikidata.org/wiki/Q180654) This matches the date and place of the protest's start.
- **Q3133630 (15 October 2011 global protests)**: instance of protest, with point in time 15 October 2011. [wikidata](https://www.wikidata.org/wiki/Q3133630)
- **Q431888 (killing of Muammar Gaddafi)**: described as "2011 killing in Sirte, Libya", with point in time 20 October 2011 and location Sirte. [wikidata](https://www.wikidata.org/wiki/Q431888) This is the event item, not Gaddafi's person item (Q19878). [wikidata](https://m.wikidata.org/wiki/Q19878)
- **Q17501769 (shooting of Michael Brown)**: described as "2014 police killing of a black man in Ferguson, Missouri, United States", with point in time 9 August 2014. [wikidata](https://www.wikidata.org/wiki/Q17501769) This is not the person item (Q17516932). [wikidata](https://www.wikidata.org/wiki/Q17516932)
- **Q95579249 (murder of George Floyd)**: described as "2020 police murder of a black man in Minneapolis, Minnesota, United States". [wikidata](https://www.wikidata.org/wiki/Q95579249) This is not the person item (Q95677819). [wikidata](https://www.wikidata.org/wiki/Q95579249) [wikidata](https://www.wikidata.org/wiki/Q95677819)
- **Q95965839 (George Floyd protests)**: described as "2020–2022 protests following the police murder of George Floyd", country United States, start date 26 May 2020. [wikidata](https://www.wikidata.org/wiki/Q95965839) The per-state items, such as Q96022063 for New York, were not used. [wikidata](https://www.wikidata.org/wiki/Q96022063)

## Items checked and rejected
- **Mubarak's resignation**: the only item found is Q17589355, "Hosni Mubarak steps down as president of Egypt". It is a Wikinews article item published on 12 February 2011, not an event item. [wikidata](https://www.wikidata.org/wiki/Q17589355)
- **Egyptian internet shutdown**: the only item found is Q17615868, a Wikinews article. [wikidata](https://www.wikidata.org/wiki/Q17615868) No event item exists. [wikidata](https://www.wikidata.org/wiki/Q17615868)
- **DOJ Ferguson findings**: Q19669699 is the DOJ report on the criminal investigation of Darren Wilson. [wikidata](https://www.wikidata.org/wiki/Q19669699) It is not the "Investigation of the Ferguson Police Department" pattern-or-practice report the event refers to. [Wikipedia](https://en.wikipedia.org/wiki/Ferguson_Syllabus)
- **TIME Silence Breakers**: Q65551212, "Silence Breakers", is a "group of humans" item for the honorees. [wikidata](https://www.wikidata.org/wiki/Q65551212) It is not about the 6 December 2017 announcement. [CBS News](https://www.cbsnews.com/pittsburgh/news/silence-breakers-time-person-of-year)
- **We Are the 99 Percent**: Q1628397, "We are the 99%", is described as a "political slogan". [wikidata](https://www.wikidata.org/wiki/Q1628397) It is not the Tumblr launch.
- **Ben Ali flees**: Q46959, "Tunisian revolution", covers the whole revolution (start 18 December 2010, end 14 January 2011). [wikidata](https://www.wikidata.org/wiki/Q46959) It is not about the flight itself.
- **Me Too milestones**: Q42133786, "MeToo movement", has inception October 2017. [wikidata](https://www.wikidata.org/wiki/Q42133786) That fits neither Burke's 2006 founding nor the Milano tweet as a specific event. [Wikipedia](https://en.wikipedia.org/wiki/MeToo_movement) [Wikipedia](https://en.wikipedia.org/wiki/Tarana_Burke)
- **Weinstein court events**: Q41832063, "Harvey Weinstein sexual abuse cases", is the overall scandal item. [wikidata](https://www.wikidata.org/wiki/Q41832063) No item for an individual trial, verdict, appeal or sentencing was found. [wikidata](https://www.wikidata.org/wiki/Q41832063)

## Caveats
- Every Q-id, label, description and date above was read from wikidata.org item pages that came back in site:wikidata.org search results. Direct web_fetch of wikidata.org pages failed ("page not cached and its site is cache-only"). The site's automatic Q-id check should therefore be treated as the final confirmation.
- Some events are listed under "no own Wikidata item found" because searches turned up nothing, not because absence was proven. Smaller items, such as a French-only item for the Le Monde letter or a Zuccotti eviction item, may exist without showing up in search.
- The Tunisian revolution item (Q46959) also carries a "point in time: 24 December 2010" that conflicts with its start and end times. [wikidata](https://www.wikidata.org/wiki/Q46959) This does not affect the delta.