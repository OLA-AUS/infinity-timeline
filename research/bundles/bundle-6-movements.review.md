# Bundle 6 (movements): changes made at import

Re-importing a bundle rewrites its files, so re-apply these after any re-import.

## 6a (PR 61)
- **Michael Brown** (`michael_brown_killed_ferguson_2014`): dated 9 Aug 2014 from `s_doj_michael_brown_2015`.
- **Campbell link:** moved from EconPapers (404) to IDEAS/RePEc.
- **Link to 6b:** `michael_brown_killed_ferguson_2014` led to `woke_spread_ferguson_2014` (Merriam-Webster).

## 6b (PR 62)
- **Tate's arrest, UK charges and bail:** dated from `s_cps_tate_2026` and `s_npr_tate_bail_2026`.
- **Unite the Right:** dated from `s_abc7_charlottesville_timeline`.
- **Ging 2019:** linked via doi.org.
- **Peterson topic:** left out because it had one side only.

## 6b delta B1 (Dec 2026)
The importer drops links from events a delta doesn't re-send, and claims whose topic isn't re-sent. These were added by hand:
- **Links:**
  - `tate_miami_arrest_2026` led to `tate_habeas_hearing_2026`
  - `stop_woke_act_signed` led to `honeyfund_district_ruling_2022`
  - `unite_the_right_car_attack_2017` is part of `unite_the_right_rally`
  - `tate_extradition_hearings_postponed_2026` led to `tate_extradition_hearing_2027`
- **Evidence:**
  - Honeyfund district ruling added to `claim_stop_woke_unconstitutional`
  - Britannica added to `claim_ap_altright_pr_device` (the delta aimed it at `claim_adl_repackaging`, which was never imported)
  - Britannica added to `claim_gamergate_altright_catalyst` (in `topic_gamergate_nature`)
- **Not imported:** the delta's evidence for `claim_tate_reach_boys` and `claim_tate_misogynist`. Those claims were never imported, and the delta sent no claim text. Haslop et al. 2024 and the PsyPost survey are on file as sources. The survey has its own event.
- **Farrell event:** `myth_of_male_power_1996` renamed to `myth_of_male_power_1993` to match its date.
- **Groups:** the new events were added to `alt_right`, `manosphere`, `tate_legal_proceedings` and `word_woke_history`.
