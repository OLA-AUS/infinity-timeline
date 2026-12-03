# Review: Run J part 13a (great-replacement-theory, new bundle)

Imported from `run-j-13a-great-replacement.md` on 3 Dec 2026.

## Added
- **14 events:**
  - Roosevelt's "race suicide" (1902–05) and Grant's *Passing of the Great Race* (1916), linked `led_to` → `mig_quota`;
  - Coudenhove-Kalergi's 1920s writings and Honsik's 2005 "Kalergi Plan" book; Lane's 1995 manifesto (not linked or quoted); Bat Ye'or's "Eurabia";
  - Camus: the *Abécédaire* (2010), the 18 Dec 2010 speech, *Le Grand Remplacement* (2011, linked `led_to` → `mig_camus`), and the 2014 conviction;
  - Génération identitaire: the Poitiers mosque occupation, the 2021 dissolution and the Conseil d'État ruling;
  - Obaidi et al.'s study.
- **Topic and group:** `gr_topic_origins` with 11 claims, and group `gr_great_replacement_precursors`.

## Fixed
- **Evidence directions:** the importer filed every evidence item as "for", including the six the bundle marked "opposes". They are now "against": Obaidi vs Camus's demographic claim; PolitiFact vs Griffin; Carr, Obaidi and Bergmann vs "Eurabia"; the Conseil d'État vs GI's challenge. The importer bug is fixed in its own PR.
- **Claimant kinds:** Obaidi, Kunst, Ozer and Kimel are `person` under one claimant id (the importer had made them `institution`).

## Kept to what claimants said
- The "Demographic and value claim:" and "Conspiracy claim:" prefixes were the research chat's labels, so they are removed from the claim texts. The topic summary still keeps the three claims apart.
- "Eurabia" is marked as summarised by her critic Carr, because Bat Ye'or's own text was not opened.
- `gr_claim_belief_limits` now states what the authors said about their design. The caution about causation is noted as this bundle's reading.

## Weak sources, flagged
- The Kohen law-firm page is the only source for the 2016 finality and the 2021 acquittal; both are marked as such.
- Conspiracy Watch is a claimant only.
- Gonzalez is an MA thesis, not peer reviewed.

## Left for 13b
- The spread: Charlottesville, the attacks, Carlson, Zemmour, Pécresse, polls with exact wording.
- The UN *Replacement Migration* report (2000) and other documents proponents cite.
- Demographic data; topics 1, 2 and 4.
- Raspail's *Camp des Saints* (1973), Ross (1901), Stoddard and Barrès, which were not confirmed in 13a.
