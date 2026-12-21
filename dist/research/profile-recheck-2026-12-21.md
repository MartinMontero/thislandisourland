# Profile recheck: 29 officials and 50 claim checks (thislandisourland.us)

Retrieved December 21, 2026. File checked: `dist/js/data-officials.js` (array `M.officials`, 29 profiles; array `M.ledger`, 50 claim checks).

## Read this first: what was and was not verified

- **The web-fetch budget ran out partway through this pass.** The proxy limits fetches to 400 per hour, shared by every agent running at the same time, and the search budget for this turn (200 searches, shared) was also used up. I stopped retrying as instructed. So the check is uneven: some profiles have certified figures from a state or news source, some have only a certification date, and four have nothing new.
- **State results pages were mostly unreadable to the fetch tool.** Georgia, Ohio, Minnesota, Alaska and New Mexico official results are served by script-driven pages or downloadable files, and the fetch tool returned empty pages or stale cached copies. California's Statement of Vote summary was readable on a late retry. Where a figure below says "certified", the source is a news report or official release that says so in words. Where a figure comes from Wikipedia or an election-night results page, it is labelled as such and should not be published as certified until checked against the official canvass.
- **Victory speech links were not rechecked** for any profile. No search budget remained after the results work. Every existing speech entry is unchanged and unverified in this pass.
- **The header comment on line 1 of the data file** says figures were "rechecked Nov 19, 2026 (unofficial until certified)". Once the changes below are applied, update it to the new check date and say which figures are certified.

Labels used below:
- **certified (stated)**: a state release or news report says these are the certified or official final figures.
- **final count (secondary)**: final or near-final figures from a news outlet or Wikipedia; certification not confirmed for these numbers.
- **not retrieved**: I could not get the figure in this pass.

---

## Summary

| # | Profile | Result change needed? | Why |
|---|---|---|---|
| 1 | Bottoms (GA gov) | Yes | Wording still says "final unofficial count" and "check the certified margin"; Georgia certified Nov. 20 |
| 2 | Hinojosa (TX gov) | Yes | Vote totals now 5,253,023 to 4,540,462 (site says 5.23M to 4.53M) |
| 3 | Haaland (NM gov) | Yes | Certification (Nov. 24, no recounts) to add; figures not re-verified |
| 4 | Acton (OH gov) | Yes | Ohio certified Dec. 4; possible missing first (first Jewish governor of Ohio) |
| 5 | Becerra (CA gov) | Yes | Certified 65.7% to 34.3% (site 64.6% to 35.4%); margin widened by about 2 points |
| 6 | Crowley (WI gov) | Yes (wording only) | "Final unofficial" wording; certification date not retrieved |
| 7 | Ford (NV gov) | Yes | Counts read 51.6% to 44.0% (site 51.5% to 44.2%) |
| 8 | Klobuchar (MN gov) | Yes | Minnesota certified Nov. 19; lens on Senate vacancy is out of date |
| 9 | El-Sayed (MI Sen) | Yes (wording) | Michigan certified Nov. 23 |
| 10 | Flanagan (MN Sen) | Yes (wording) | Minnesota certified Nov. 19 |
| 11 | Peltola (AK Sen) | Yes | Certified Nov. 23: 144,583 to 132,022; Sullivan conceded Nov. 24; DOJ lawsuit dropped |
| 12 | Pappas (NH Sen) | Yes (wording) | "Final unofficial" wording; certification not retrieved |
| 13 | Andrews (SC Sen) | Yes (wording) | Same |
| 14 | Talarico (TX Sen) | Yes | Final canvass: 55.1% to 42.9%, 5,469,631 to 4,264,317 (site has Paxton 43.0%) |
| 15 | Ossoff (GA Sen) | Yes (wording) | Georgia certified Nov. 20 |
| 16 | Hamilton (KS Sen) | Yes | Certified Dec. 1 after partial recount: 51.2% to 45.8% (site "about 51% to 46%") |
| 17 | Jackson (ME Sen) | Yes, pending check | Wikipedia shows 52.8% to 47.1% (site 53.1% to 46.9%) |
| 18 | Cooper (NC Sen) | Yes (wording) | North Carolina certified Nov. 24 |
| 19 | Brown (OH Sen) | Yes, pending check | Ohio certified Dec. 4; three secondary sources disagree (50.0–50.2% vs 44.9–45.2%) |
| 20 | Colom (MS Sen) | Yes | Final county returns: lead of 7,587 votes, 49.3% to 48.6% (site says about 4,700 votes, 49.2% to 48.7%) |
| 21 | Kiros (CO-01) | Yes, pending check | Colorado certified Nov. 27; primary figures on site conflict with Wikipedia (53.2% to 39.8% vs 48.6% to 44.2%) |
| 22 | Hamawy (NJ-12) | Not checked | Nothing retrieved |
| 23 | Valdez (NY-07) | Not checked | Nothing retrieved |
| 24 | Moss (MI-11) | Yes (wording) | Michigan certified Nov. 23; figures not retrieved |
| 25 | Powell (NE-02) | Not checked | Nothing retrieved |
| 26 | Benitez-Thompson (NV-02) | Yes | Counts read 50.2% to 44.3% (site 50.3% to 44.4%) |
| 27 | Laubacher (CO-04) | Yes | Certified 48.8% to 47.9%; site still shows the Nov. 13 AP snapshot |
| 28 | Raman (LA mayor) | Yes | Site shows a 76%-counted figure (52.1% to 47.9%); full count is 54.9% to 45.1% |
| 29 | Lewis George (DC mayor) | Not checked | Nothing retrieved |

Count: **25 of 29 profiles need their `result` text changed**, at minimum to replace "final unofficial count" or "uncertified" wording now that the state has certified. Of those, **10 involve a change to the numbers** (Becerra, Raman, Hinojosa, Ford, Peltola, Talarico, Hamilton, Colom, Benitez-Thompson, Laubacher), and **3 have conflicting secondary figures that must be checked before publishing** (Jackson, Brown, Kiros primary). **4 were not checked at all** (Hamawy, Valdez, Powell, Lewis George), and Moss has only a certification date. Two results moved by more than one point: Becerra's certified share is 65.7% to 34.3%, against 64.6% to 35.4% on the site, and Raman's full count is 54.9% to 45.1%, against the 76%-counted 52.1% to 47.9% on the site. Colom's lead grew from about 4,700 to 7,587 votes, though his share moved only 0.1 point.

---

## Governors

### 1. Keisha Lance Bottoms (D), Georgia governor

- **Current `result`:** "Beat Trump-endorsed Republican Rick Jackson, 54.3% to 45.7% in the final unofficial count (AP call on election night). Final polls had shown a near tie, so check the certified margin."
- **Figures found:** Bottoms 2,273,918 (54.33%), Jackson 1,910,926 (45.65%), write-ins 810; total 4,185,654. **Final count (secondary):** Wikipedia, citing NBC News, page copy of Dec. 14: https://en.wikipedia.org/wiki/2026_Georgia_gubernatorial_election
- **Certification:** Secretary of State Brad Raffensperger certified the results on Friday, Nov. 20 (Rough Draft Atlanta, Nov. 21: https://roughdraftatlanta.com/2026/11/21/raffensperger-certifies-georgia-election-results/). Risk-limiting audits of 20 contests, including governor and Senate, found 99.98% of sampled vote opportunities matched the reported results (Atlanta News First, Nov. 19: https://www.atlantanewsfirst.com/2026/11/19/record-audits-confirm-georgia-midterm-election-results-officials-say/).
- **Official source not read:** Georgia's results page (https://sos.ga.gov/contest-results-jurisdiction-details-2026) returned only navigation to the fetch tool. Confirm the totals there before publishing.
- **Proposed `result`:** "Beat Trump-endorsed Republican Rick Jackson, 54.3% to 45.7%, about 2.27 million votes to 1.91 million (AP call on election night). Georgia certified its results on Nov. 20 after audits confirmed the count. Final polls had shown a near tie."
- **Other changes:**
  - `lensCaveat` ("The wide margin ... worth explaining once certified results and turnout data are published") can now drop "once certified results ... are published"; certification is done. Turnout data still pending.
  - Possible addition (Wikipedia, needs a second source): first Democrat elected governor of Georgia since 1998, and the largest margin for a Democrat since 1986.

### 2. Gina Hinojosa (D), Texas governor

- **Current `result`:** "Unseated three-term Gov. Greg Abbott, 52.8% to 45.7% in the final unofficial count, about 5.23 million votes to 4.53 million (AP call; Abbott conceded on election night). The 57% to 41.7% figure shown that night was an early count."
- **Figures found:** Hinojosa 5,253,023; Abbott 4,540,462; margin 712,561 votes, about 7.2 points. **Final count (secondary):** Newsweek, Dec. 11: https://newsweek.com/talarico-and-hinojosa-midterm-margins-what-texas-audit-final-count-reveal-12814008. Newsweek gives no percentages for this race; 52.8% to 45.7% is from Wikipedia's governors overview (Dec. 14 copy).
- **Certification:** Under Texas law the governor's race is canvassed by the Legislature when it convenes in January (Newsweek, same article). So this race is not formally certified yet.
- **Proposed `result`:** "Unseated three-term Gov. Greg Abbott, 52.8% to 45.7%, 5,253,023 votes to 4,540,462 in the final count (AP call; Abbott conceded on election night). The Legislature formally canvasses the governor's vote in January. The 57% to 41.7% figure shown that night was an early count."
- **Other changes:** None confirmed. A KTRK/ABC13 page is headed "Governor-elect Gina Hinojosa announces details on new administration" (https://abc13.com/live-updates/texas-midterm-elections-2026-election-day-arrives-record-breaking-turnout-during-early-voting-period/19981970/entry/20012729/); I did not read it. Worth a look for a "first actions" line.

### 3. Deb Haaland (D), New Mexico governor

- **Current `result`:** "Won the open seat over Republican Gregg Hull, former mayor of Rio Rancho, 57.3% to 42.7% in the final unofficial count (AP call, 10:40 p.m. EST)."
- **Certification:** The State Canvassing Board certified the Nov. 3 results on Nov. 24; no race qualified for an automatic recount (Source NM, Nov. 25: https://sourcenm.com/2026/11/25/new-mexico-certifies-nov-3-election-results/). Official results: electionresults.sos.nm.gov (not read).
- **Figures found:** none new. Wikipedia's governors overview (Dec. 14 copy) still shows 57.3% to 42.7%.
- **Proposed `result`:** "Won the open seat over Republican Gregg Hull, former mayor of Rio Rancho, 57.3% to 42.7% (AP call, 10:40 p.m. EST). New Mexico's State Canvassing Board certified the results on Nov. 24, with no recounts." (Confirm the percentages against the certified canvass before publishing.)
- **Other changes:** None found.

### 4. Dr. Amy Acton (D), Ohio governor

- **Current `result`:** "Beat Vivek Ramaswamy, 52.3% to 44.4% in the final unofficial count (NBC projection on election night)."
- **Figures found:** Acton 2,404,178 (52.31%), Ramaswamy 2,039,730 (44.38%), Libertarian Don Kissick 151,874 (3.30%); total 4,595,782. **Final count (secondary), labelled "est. 98% reporting" and unofficial** on Wikipedia (Dec. 14 copy): https://en.wikipedia.org/wiki/2026_Ohio_gubernatorial_election. Bricker Graham's results page shows the same percentages: https://www.bricker.com/insights/publications/2026-ohio-general-election-results-and-analysis
- **Certification:** Secretary of State Frank LaRose certified the official results of the Nov. 3 election, including governor and U.S. Senate. The release is timestamped Dec. 4, 2026, 10 p.m., and displayed as Dec. 5: https://www.ohiosos.gov/office/media-center/categories/press-releases/2026-12-04. The certified results PDF it links (https://www.ohiosos.gov/assets/2026-11-03-certified-election-results.pdf) came back blank to the fetch tool.
- **Proposed `result`:** "Beat Vivek Ramaswamy, 52.3% to 44.4%; Libertarian Don Kissick took 3.3% (NBC projection on election night). Ohio's Secretary of State certified the results on Dec. 4." (Confirm against the certified PDF.)
- **Other changes:**
  - **Possible missing first:** Wikipedia says Acton "will be Ohio's first elected female governor and its first Jewish governor." The profile lists only first woman and first Democrat since 2006. Needs a second, non-Wikipedia source before adding.
  - Running mate: David Pepper (Wikipedia). Inauguration: Jan. 11, 2027 (Wikipedia).

### 5. Xavier Becerra (D), California governor

- **Current `result`:** "Beat Republican Steve Hilton in the top-two general election (AP projection), 64.6% to 35.4% in the latest count. California counts for weeks, so this can still move."
- **Certification:** Secretary of State Shirley N. Weber certified the Nov. 3 results; press release PR26-148 is dated Dec. 11, 2026. 13,532,557 Californians voted, 58.15% of registered voters: https://www.sos.ca.gov/administration/news-releases-and-advisories/2026-news-releases-and-advisories/california-secretary-state-shirley-n-weber-phd-has-certified-results-november-3-2026-general-election
- **Certified figures:** Becerra 8,746,867 (65.7%), Hilton 4,574,419 (34.3%). California Statement of Vote summary pages: https://elections.cdn.sos.ca.gov/statewide-elections/2026-general/sov/06-sov-summary.pdf (governor by county: https://elections.cdn.sos.ca.gov/statewide-elections/2026-general/sov/20-gov.pdf).
- **What changed:** the site's 64.6% to 35.4% was a mid-count figure. Each share moved about 1.1 points, and the margin widened from about 29 points to about 31.4 points (4,172,448 votes, my arithmetic). This is the largest change found in this pass.
- **Proposed `result`:** "Beat Republican Steve Hilton in the top-two general election, 65.7% to 34.3%, 8,746,867 votes to 4,574,419 in the certified count (AP projection on election night; certified by the California Secretary of State, announced Dec. 11)."
- **Other changes:** None found.

### 6. David Crowley (D), Wisconsin governor

- **Current `result`:** "Beat Trump-backed Republican Tom Tiffany, 54.0% to 46.0% in the final unofficial count; Tiffany conceded on election night."
- **Figures found:** none new. Wikipedia's governors overview (Dec. 14 copy) still shows 54.0% to 46.0%.
- **Certification:** **not retrieved.** The Wisconsin Elections Commission page I found (https://elections.wi.gov/node/11961) was an older cached release.
- **Proposed `result`:** "Beat Trump-backed Republican Tom Tiffany, 54.0% to 46.0%; Tiffany conceded on election night." Add the certification date and source once found. Until then, drop "final unofficial" only if the Commission has certified.
- **Other changes:** None found.

### 7. Aaron Ford (D), Nevada governor

- **Current `result`:** "Unseated incumbent Republican Gov. Joe Lombardo, 51.5% to 44.2% in the final unofficial count (AP call). Not an open seat."
- **Figures found:** Ford 562,130; Lombardo 479,474; Danielle Ford (no party) 31,639; None of These Candidates 16,009. That is 51.6%, 44.0%, 2.9% and 1.5% of 1,089,252 (my arithmetic). **Final count (secondary):** Nevada Independent results page, which says its figures come from AP and the Nevada Secretary of State but does not say whether they are certified: https://thenevadaindependent.com/elections/2026/general/results/key-races
- **Conflict:** Wikipedia's governors overview (Dec. 14 copy) still shows 51.5% to 44.2%.
- **Certification:** **not retrieved.** Nevada's Supreme Court canvasses the vote; Clark County commissioners certified their county results (News 3 LV headline: https://news3lv.com/news/local/clark-county-commissioners-certify-2026-general-election-results, not read).
- **Proposed `result`:** "Unseated incumbent Republican Gov. Joe Lombardo, 51.6% to 44.0%, 562,130 votes to 479,474 (AP call). Not an open seat." Confirm against the Secretary of State's certified canvass before publishing.
- **Other changes:** None found.

### 8. Amy Klobuchar (D), Minnesota governor

- **Current `result`:** "Beat Republican House Speaker Lisa Demuth, 55.5% to 42.6% in the final unofficial count."
- **Certification:** The State Canvassing Board certified the Nov. 3 results on Nov. 19 at 2 p.m.: https://www.sos.mn.gov/elections-voting/election-results/2026/2026-general-election-results/2026-state-canvassing-board-general/ (the certified figures are in the board report, document 20263751, which the fetch tool could not open).
- **Figures found:** none new. Wikipedia's governors overview (Dec. 14 copy): 55.5% to 42.6%, Green Steven Young 1.8%.
- **Proposed `result`:** "Beat Republican House Speaker Lisa Demuth, 55.5% to 42.6%. Minnesota's State Canvassing Board certified the results on Nov. 19." (Confirm percentages against the board report.)
- **Other change (lens, sourced):** The lens says "No appointee had been named by November 8; MPR reports either Walz or Klobuchar herself may choose." That is now settled. Roll Call (Dec. 11, https://rollcall.com/2026/12/11/senators-governor-appointments-klobuchar-blackburn-tuberville) reports: Klobuchar herself will appoint her Senate successor; she told CNN she would decide "before the holidays"; no one had been named as of Dec. 11; contenders reported by Axios are Rep. Kelly Morrison and Secretary of State Steve Simon, and Rep. Angie Craig signaled she is not interested; the appointee serves until a November 2027 special election for the remaining three years; Klobuchar is to be sworn in as governor on Jan. 4, the day after the new Congress; she gave her Senate farewell address in December. Proposed lens sentence: "Her move from the Senate opens a seat that she will fill herself by appointment; as of Dec. 11 she had not named anyone, and a special election in November 2027 will decide who serves the last three years of the term." Check again before publishing in case she named someone after Dec. 11.

---

## Senate

### 9. Dr. Abdul El-Sayed (D), Michigan

- **Current `result`:** "Beat Republican Mike Rogers, 52.5% to 45.5% in the final unofficial count (AP projection). Won the August primary over Rep. Haley Stevens 49% to 47%."
- **Certification:** The Board of State Canvassers certified the Nov. 3 results on Nov. 23; more than 4.8 million voted, a midterm record (Michigan Department of State: https://www.michigan.gov/sos/resources/news/2026/11/23/michigan-board-of-state-canvassers-certifies-record-breaking-2026-general-election). No recount petitions had been received as of Nov. 23 (Michigan Public: https://www.michiganpublic.org/politics-government/2026-11-23/michigan-certifies-november-election-results-after-record-breaking-turnout).
- **Figures found:** Wikipedia's Senate overview (Dec. 14 copy) shows 52.56% to 45.4%; certified figures not retrieved.
- **Proposed `result`:** "Beat Republican Mike Rogers, 52.6% to 45.4% (AP projection). Michigan's Board of State Canvassers certified the results on Nov. 23. Won the August primary over Rep. Haley Stevens 49% to 47%." Confirm the percentages at https://www.michigan.gov/sos/elections/election-results-and-data before publishing.
- **Other changes:** None found.

### 10. Peggy Flanagan (D), Minnesota

- **Current `result`:** "Beat Republican Michele Tafoya, 53.7% to 43.6%, about 1.52 million votes to 1.23 million (Ballotpedia, Nov. 19); AP call 12:07 a.m. EST. Won the August primary over Rep. Angie Craig 59% to 39%."
- **Certification:** Nov. 19 (State Canvassing Board, link above under Klobuchar).
- **Figures found:** Wikipedia's Senate overview (Dec. 14 copy): 53.72% to 43.6%, matching the site.
- **Proposed `result`:** "Beat Republican Michele Tafoya, 53.7% to 43.6%, about 1.52 million votes to 1.23 million; AP call 12:07 a.m. EST. Minnesota's State Canvassing Board certified the results on Nov. 19. Won the August primary over Rep. Angie Craig 59% to 39%."
- **Other changes:** None found.

### 11. Mary Peltola (D), Alaska

- **Current `result`:** "Beat Republican Sen. Dan S. Sullivan, 50.1% to 45.8% (144,302 votes to 131,844, Ballotpedia, Nov. 19), enough to win outright in the first round of Alaska's ranked-choice count. The margin is about 12,500 votes. Daniel J. Sullivan Jr., ... took 1.7% (4,760 votes). The AP called the race on the night of November 17, and the count is uncertified."
- **Certified figures:** Peltola 144,583 (50.14%), Sullivan 132,022 (45.78%), margin 12,561 (Newsweek: https://newsweek.com/mary-peltola-alaska-senate-election-result-certified-what-happens-next-12763499). Alaska Beacon confirms 50.14% to 45.78% and "about 12,500" (https://alaskabeacon.com/2026/11/24/alaska-division-of-elections-certifies-2026-election-results/).
- **Certification date:** Monday, Nov. 23, by the Alaska Division of Elections, ahead of schedule (Newsweek; Democracy Docket). The Beacon story is dated Nov. 24 and says "Monday".
- **Not retrieved:** Daniel J. Sullivan Jr.'s certified vote count.
- **Post-Nov. 19 events (sourced):**
  - Sullivan conceded on Tuesday, Nov. 24, in a statement saying he would "accept the results certified by the Division of Elections" and that he trusts ongoing investigations to provide answers (Alaska Beacon; Democracy Docket, https://www.democracydocket.com/news-alerts/gops-sullivan-concedes-senate-race-after-alaska-certifies-peltolas-win/).
  - The Justice Department dropped its lawsuit to block certification. It told the court the case was moot because the namesake candidate's ballots had already been counted and mixed with others, so there was no longer any way to tell how those votes were meant (Newsweek; Democracy Docket). The Alaska Beacon describes it as dismissed by a federal district judge, with the government then dropping its appeal. The two accounts differ in procedure; both agree the suit is over.
  - State and federal criminal investigations into the namesake-candidate allegations are ongoing (Alaska Department of Public Safety, via Alaska Beacon; DOJ statement via Newsweek). Peltola, Sullivan and the DSCC have denied the allegations (Alaska Beacon).
  - No Senate recount (the only Alaska recount reported is in state House District 30).
- **Proposed `result`:** "Beat Republican Sen. Dan S. Sullivan, 50.1% to 45.8%, 144,583 votes to 132,022 in the certified count, enough to win outright in the first round of Alaska's ranked-choice count. The margin is 12,561 votes. The AP called the race on the night of November 17, the Division of Elections certified it on Nov. 23, and Sullivan conceded the next day."
- **Other changes:**
  - Lens: replace "The Justice Department sued on October 22 to block certification if the incumbent lost ... We did not check what happened to the lawsuit." with: "The Justice Department sued on October 22 to block certification if the incumbent lost and the namesake's votes could have changed the outcome. After the count, it told the court the case was moot and dropped it; state and federal criminal investigations into the namesake candidacy continue."
  - The arithmetic sentence ("Even if all 4,760 of his votes had gone to the incumbent, Peltola would still have led by about 7,700") used the Nov. 19 counts. With the certified margin of 12,561 and the same 4,760 figure, the lead would be about 7,800. Recompute once Daniel J. Sullivan Jr.'s certified count is confirmed.
  - The 1.7% (4,760 votes) for Daniel J. Sullivan Jr. is an uncertified Ballotpedia figure; either confirm it or label it "in the Nov. 19 count".
  - `speech: null` remains; I did not search for a victory speech.

### 12. Chris Pappas (D), New Hampshire

- **Current `result`:** "Beat former Republican Sen. John E. Sununu, 55.9% to 42.2% in the final unofficial count, for the seat left open by Jeanne Shaheen's retirement (CBS projection)."
- **Figures found:** Wikipedia's Senate overview (Dec. 14 copy): 55.87% to 42.1%. Certification **not retrieved.**
- **Proposed `result`:** "Beat former Republican Sen. John E. Sununu, 55.9% to 42.1%, for the seat left open by Jeanne Shaheen's retirement (CBS projection)." Add certification once confirmed. The 42.2 vs 42.1 difference is a rounding question that the official New Hampshire return will settle.
- **Other changes:** None found.

### 13. Dr. Annie Andrews (D), South Carolina

- **Current `result`:** "Beat appointed Sen. Darline Graham, 51.1% to 46.6% in the final unofficial count (AP call, 10:39 p.m. EST)."
- **Figures found:** Wikipedia's Senate overview (Dec. 14 copy): 51.14% to 46.6%, matching the site. Certification **not retrieved.**
- **Proposed `result`:** "Beat appointed Sen. Darline Graham, 51.1% to 46.6% (AP call, 10:39 p.m. EST)." Add the State Election Commission's certification date once confirmed.
- **Other changes:** None found.

### 14. James Talarico (D), Texas

- **Current `result`:** "Beat Republican Ken Paxton, who had ousted Sen. John Cornyn in the May runoff, 55.1% to 43.0% in the final unofficial count (AP call, 10:03 p.m. CT)."
- **Final canvass figures:** Talarico 5,469,631 (about 55.1%), Paxton 4,264,317 (42.94%); margin 1,205,314 votes, about 12.1 points. Newsweek, Dec. 11, describing the Secretary of State's final canvass: https://newsweek.com/talarico-and-hinojosa-midterm-margins-what-texas-audit-final-count-reveal-12814008. The exact canvass date was not given.
- **Proposed `result`:** "Beat Republican Ken Paxton, who had ousted Sen. John Cornyn in the May runoff, 55.1% to 42.9%, 5,469,631 votes to 4,264,317 in the state's final canvass (AP call, 10:03 p.m. CT)."
- **Other changes:** None found.

### 15. Jon Ossoff (D), Georgia

- **Current `result`:** "Beat Trump-endorsed Rep. Mike Collins, 59.0% to 41.0% in the final unofficial count (AP call, 7:55 p.m. EST). Began the cycle as Republicans' top target; outraised Collins more than 10 to 1."
- **Figures found:** Wikipedia's Senate overview (Dec. 14 copy): 59.02% to 41.0%. Certified totals not retrieved.
- **Certification:** Nov. 20 (see Bottoms).
- **Proposed `result`:** "Beat Trump-endorsed Rep. Mike Collins, 59.0% to 41.0% (AP call, 7:55 p.m. EST); Georgia certified the results on Nov. 20. Began the cycle as Republicans' top target; outraised Collins more than 10 to 1."
- **Other change (wording, not newly sourced):** The first "Re-elected as the only Senate Democrat on the ballot in a state Trump carried in 2024" reads as wrong, because Abdul El-Sayed (D) was also on the ballot in Michigan, which Trump carried in 2024. The accurate version is the narrower one: the only Democratic senator seeking re-election in a state Trump carried. This rests on 2024 results, not on anything fetched in this pass; check the profile's own source before changing.

### 16. Rev. Adam Hamilton (D), Kansas

- **Current `result`:** "Unseated Sen. Roger Marshall, about 51% to 46% in the final unofficial count; Libertarian David Graham took 3%. Trump carried Kansas by 16 points in 2024."
- **Certified figures:** Hamilton 51.17%, beat Marshall by more than 60,000 votes, 1.119 million voters statewide (High Plains Public Radio, Dec. 2: https://www.hppr.org/hppr-news/2026-12-02/kansas-officials-certify-november-election-outcomes-after-close-race-audits-tweak-totals). Full counts: Hamilton 572,401 (51.17%), Marshall 512,385 (45.80%), Graham 33,947 (3.03%), total 1,118,733 (Wikipedia, Dec. 14 copy: https://en.wikipedia.org/wiki/2026_United_States_Senate_election_in_Kansas). The two sources agree on Hamilton's share, the margin (60,016) and turnout.
- **Certification date:** Tuesday, Dec. 1, by the Kansas State Board of Canvassers (HPPR).
- **Post-Nov. 19 event:** Libertarian David Graham requested a recount of 60 precincts in Johnson, Shawnee and Wyandotte counties; it added two votes to Hamilton. The $47,500 recount fee was paid by the Show Me the Votes Foundation, which the Secretary of State's office referred to the U.S. Justice Department as a possible violation of federal election law (HPPR).
- **Proposed `result`:** "Unseated Sen. Roger Marshall, 51.2% to 45.8%, 572,401 votes to 512,385; Libertarian David Graham took 3.0%. Kansas certified the result on Dec. 1 after a partial recount requested by Graham added two votes to Hamilton's total. Trump carried Kansas by 16 points in 2024."
- **Other changes:** Possible addition to `firsts` (Wikipedia, needs a second source): Marshall is the first sitting Kansas senator defeated since 1938. `speech: null` remains; not searched.

### 17. Troy Jackson (D), Maine

- **Current `result`:** "Defeated five-term Sen. Susan Collins, 53.1% to 46.9% in the final unofficial count; she conceded early Wednesday (AP call)."
- **Figures found:** Wikipedia's Senate overview (Dec. 14 copy): 52.82% to 47.1%. **This differs from the site by about 0.3 points each way.** Certified figures and certification date **not retrieved.**
- **Proposed `result`:** hold until the Maine Secretary of State's certified tabulation is checked. If Wikipedia's figure holds: "Defeated five-term Sen. Susan Collins, 52.8% to 47.1%; she conceded early Wednesday (AP call)." The race needed no ranked-choice rounds on either set of figures.
- **Other changes:** `speech: null` remains; not searched.

### 18. Roy Cooper (D), North Carolina

- **Current `result`:** "Beat Michael Whatley, former Republican National Committee chair and Trump's pick, 58.8% to 39.1% in the final unofficial count, for the seat of retiring Sen. Thom Tillis (NBC projection)."
- **Certification:** The State Board of Elections voted unanimously on Tuesday, Nov. 24, to certify the 2026 results, except two races still under recount: District Attorney District 21 and state House District 62 (WECT: https://www.wect.com/2026/11/24/north-carolina-state-board-certifies-midterm-results-with-2-races-still-under-recount/). The Senate race was not among them. The canvass report is dated Nov. 24 (https://s3.amazonaws.com/dl.ncsbe.gov/State_Board_Meeting_Docs/2026-11-24/Canvass/2026%20General%20Election%20Canvass%20Report.pdf), but the fetch tool did not return its Senate table.
- **Figures found:** Wikipedia's Senate overview (Dec. 14 copy): 58.75% to 39.1%, matching the site.
- **Proposed `result`:** "Beat Michael Whatley, former Republican National Committee chair and Trump's pick, 58.8% to 39.1%, for the seat of retiring Sen. Thom Tillis (NBC projection). North Carolina's State Board of Elections certified the result on Nov. 24."
- **Other changes:** `speech: null` remains; not searched. The profile has one source; worth adding the WECT certification link.

### 19. Sherrod Brown (D), Ohio

- **Current `result`:** "Unseated appointed Sen. Jon Husted, 50.0% to 45.2% in the final unofficial count (AP call, 11:10 p.m.). A special election: Brown must run again in 2028."
- **Certification:** Dec. 4 (see Acton).
- **Figures found, all secondary and in conflict:** Bricker Graham (election-night): 50.01% to 45.15%. Wikipedia race page (Dec. 14 copy): 2,323,001 (50.09%) to 2,090,390 (45.07%), Libertarian Bill Redpath 2.79%, independent Greg Levy 2.05%. Wikipedia Senate overview (Dec. 14 copy): 50.16% to 44.9%.
- **Proposed `result`:** hold until checked against Ohio's certified results PDF. Template: "Unseated appointed Sen. Jon Husted, [X]% to [Y]% in the certified count (AP call, 11:10 p.m.; certified Dec. 4 by the Ohio Secretary of State). A special election: Brown must run again in 2028."
- **Other changes:** `speech: null` remains; not searched.

### 20. Scott Colom (D), Mississippi

- **Current `result`:** "Beat Republican Sen. Cindy Hyde-Smith, 49.2% to 48.7%, a lead of about 4,700 votes (Ballotpedia, Nov. 19); other trackers show 49.3% to 48.6%. AP called the race on November 11 on uncertified results, and Hyde-Smith conceded."
- **Figures found:** Colom 479,404 (49.3%), Hyde-Smith 471,817 (48.6%), independent Ty Pinkins 20,439 (2.1%); **margin 7,587 votes.** These are the official results from all 82 counties as announced by Secretary of State Michael Watson on Friday, Nov. 13 (WLOX: https://www.wlox.com/2026/11/14/ms-secretary-state-releases-final-election-numbers/). The article does not call them certified, and I did not find the statewide certification date.
- **What changed:** the site's "about 4,700 votes" and "49.2% to 48.7%" are both out of date. The margin is about 7,600 votes, not 4,700. The percentage shift is 0.1 point each way.
- **Proposed `result`:** "Beat Republican Sen. Cindy Hyde-Smith, 49.3% to 48.6%, 479,404 votes to 471,817, a lead of 7,587 votes in the final county returns released by the Secretary of State on Nov. 13; independent Ty Pinkins took 2.1%. AP called the race on November 11, and Hyde-Smith conceded."
- **Other changes:** Lens sentence "The margin is under one point and the count is uncertified, so the number can still move" should become "The margin is under one point, about 7,600 votes." Add the certification date once found. `speech: null` remains; not searched.

---

## House

### 21. Melat Kiros (D), CO-01

- **Current `result`:** "78.3% to 13.9% over Republican Christy Peterson (Ballotpedia, Nov. 19; AP call). Ousted Rep. Diana DeGette, in office since 1997, in the June 30 primary, 48.6% to 44.2%."
- **Certification:** Secretary of State Jena Griswold certified the Nov. 3 results on Friday, Nov. 27 (KUNC, Nov. 30: https://www.kunc.org/news/2026-11-30/colorado-certifies-november-election-results-nearly-2-74-million-ballots-cast). CO-01 general figures **not retrieved.**
- **Conflict on the primary figures:** Wikipedia's Colorado House page (Dec. 14 copy, https://en.wikipedia.org/wiki/2026_United_States_House_of_Representatives_elections_in_Colorado) gives the June 30 primary as Kiros 83,855 (53.2%), DeGette 62,715 (39.8%), Wanda James 11,075 (7.0%). The site says 48.6% to 44.2%. The site's figure may be an election-night count, and the Wikipedia figure may be the certified primary (Colorado certified its primary in July: https://www.sos.state.co.us/pubs/newsRoom/pressReleases/2026/PR20260724PrimaryCertified.html, not read). **This needs checking before publishing either number.** The ledger entry on Kiros does not use the primary figure, so only this profile is affected.
- **Proposed `result`:** "78.3% to 13.9% over Republican Christy Peterson (AP call; Colorado certified its results Nov. 27). Ousted Rep. Diana DeGette, in office since 1997, in the June 30 primary, [certified primary figures]." Confirm the general figures too.

### 22. Dr. Adam Hamawy (D), NJ-12

- **Current `result`:** "73.2% to 25.5% over Republican Gregg Mele for the seat of retiring Rep. Bonnie Watson Coleman (Ballotpedia, Nov. 19)."
- **Not checked.** No search or fetch budget remained. Certified figures and New Jersey's certification date are still needed. No change proposed until checked.

### 23. Claire Valdez (D), NY-07

- **Current `result`:** "83.0% to 15.3% over Republican Melvin Rivera. Beat Antonio Reynoso, ... by 21 points in the primary."
- **Not checked.** No source date is attached to the 83.0% figure in the current text; when checked, add "(certified ... by the New York State Board of Elections)".

### 24. Jeremy Moss (D), MI-11

- **Current `result`:** "Beat Republican Ethan Baker, 59.5% to 38.1%, for the seat Haley Stevens vacated to run for the Senate (Ballotpedia, Nov. 19)."
- **Certification:** Michigan certified Nov. 23 (see El-Sayed). District figures **not retrieved.**
- **Proposed `result`:** "Beat Republican Ethan Baker, 59.5% to 38.1%, for the seat Haley Stevens vacated to run for the Senate. Michigan certified the results on Nov. 23." Confirm the percentages first.

### 25. Denise Powell (D), NE-02

- **Current `result`:** "Flipped the seat 57.7% to 40% over Republican Omaha councilman Brinker Harding after Rep. Don Bacon retired (AP call 11:57 p.m.)."
- **Not checked.** Note for the editor: "40%" has no decimal while the other figure has one; the certified figure should be given to one decimal.

### 26. Teresa Benitez-Thompson (D), NV-02

- **Current `result`:** "Beat Trump-endorsed Republican David Flippo, 50.3% to 44.4%, for the seat left open when Rep. Mark Amodei retired in February (Ballotpedia, Nov. 19)."
- **Figures found:** Benitez-Thompson 161,066; Flippo 142,170; Lynn Chapman (Independent American Party) 17,546. That is 50.2%, 44.3% and 5.5% of 320,782 (my arithmetic). **Final count (secondary):** Nevada Independent (figures from AP and the Nevada Secretary of State; certification status not stated): https://thenevadaindependent.com/elections/2026/general/results/key-races
- **Proposed `result`:** "Beat Trump-endorsed Republican David Flippo, 50.2% to 44.3%, 161,066 votes to 142,170, for the seat left open when Rep. Mark Amodei retired in February; Lynn Chapman of the Independent American Party took 5.5%." Confirm against Nevada's certified canvass.

### 27. Rear Adm. Eileen Laubacher (Ret.) (D), CO-04

- **Current `result`:** "Beat Republican incumbent Lauren Boebert. AP count as of Nov. 13, 2026, 1:36 p.m. MT: 48.8% (187,518 votes) to 47.9% (184,066); Libertarian Douglas Mangeris 3.3%. AP has called the race with 99% of estimated votes counted. Counts may have changed since."
- **Certified figures:** 48.8% to 47.9% after county canvass boards certified following post-election audits, per National Security Journal citing the Denver Gazette of Nov. 27 (https://nationalsecurityjournal.org/say-goodbye-to-lauren-boebert-the-results-are-now-final-and-her-defeat-has-been-certified/). Certified raw vote counts **not retrieved**. Statewide certification: Nov. 27 (KUNC, above).
- **Post-election events:** Boebert's campaign attorney, Scott Gessler, said the campaign was looking into "very unusual voting patterns" and expected a recount; he gave no evidence. The margin was above Colorado's 0.5% automatic-recount threshold, so any recount would have had to be requested and paid for by the campaign. No recount request had been reported as of Nov. 13 (Democracy Docket: https://www.democracydocket.com/news-alerts/election-denier-lauren-boebert-loses-reelection-bid-after-her-campaign-questioned-colorado-vote-count/). I found no report of a recount after certification, and did not establish whether Boebert has formally conceded; she told Colorado Public Radio she would accept the outcome after the count.
- **Proposed `result`:** "Beat Republican incumbent Lauren Boebert, 48.8% to 47.9% in the certified count; Libertarian Douglas Mangeris took about 3.3%. AP called the race on Nov. 13, and Colorado certified the results on Nov. 27." Replace with certified vote counts once retrieved; drop "Counts may have changed since."

---

## Municipal

### 28. Nithya Raman, Los Angeles mayor

- **Current `result`:** "Defeated Mayor Karen Bass, 52.1% to 47.9%, 429,450 votes to 394,796 (Ballotpedia, Nov. 19). NBC projected the race on November 5 and Bass conceded. Bass led the June primary 34% to 29%."
- **Figures found:** Raman 617,168 (54.9%), Bass 506,099 (45.1%), labelled "100% expected vote in" by the NBC News Decision Desk widget on NBC Los Angeles (page copy of Dec. 14): https://www.nbclosangeles.com/elections/los-angeles-mayor-election-results-bass-raman/3965846/. The page does not call these certified. The same page's article text notes that the site's current figures (429,450 to 394,796) were the count **with 76% of the expected vote in** on Nov. 5.
- **What changed:** the site's 52.1% to 47.9% is an early count. The later figure is 54.9% to 45.1%, a shift of 2.8 points each way, and the vote totals are roughly 190,000 and 110,000 higher.
- **Certification:** not retrieved (Los Angeles County Registrar-Recorder certifies; the City Clerk then declares the result).
- **Proposed `result`:** "Defeated Mayor Karen Bass, 54.9% to 45.1%, 617,168 votes to 506,099 in the final count (NBC News Decision Desk). NBC projected the race on November 5 and Bass conceded. Bass led the June primary 34% to 29%." Confirm against the county's certified results before publishing.

### 29. Janeese Lewis George, Washington, D.C., mayor

- **Current `result`:** "Won a majority of first choices in the seven-way June 16 primary, so no ranked-choice rounds were needed (IVN). AP projected her November win; she took 85.9% (126,932 votes) in the general election against independent Rhonda Hamilton (Ballotpedia, Nov. 19)."
- **Not checked.** The D.C. Board of Elections' certified count is needed.

---

## Claim checks (`M.ledger`) that need updating

The 50 entries were read against what this pass found. Entries not listed below are not contradicted by anything retrieved; most were not re-researched.

1. **"Amy Klobuchar elected Minnesota's first woman governor"** (status holds). Finding says "Beat Lisa Demuth about 55% to 42%." With 55.5% to 42.6%, the rounded pair is "about 56% to 43%" or "about 55% to 43%". Small fix: "Beat Lisa Demuth 55.5% to 42.6%."
2. **"Democrats won the House popular vote by about 13 points, the biggest midterm margin since 1974"** (holds). Finding ends "Counts were still moving." All states have now certified or nearly so. The final national House vote margin needs to be re-sourced and the "still moving" line removed. Not re-sourced in this pass.
3. **"RCV results: Longmont 56.1%, Irvine 51.6%, Honolulu 40.6%, Alaska 51.9% keep"** (qualified). Finding says Irvine was passing "with ballots still being counted" and Alaska's repeal measure "not yet certified". Alaska certified on Nov. 23 (Newsweek, Alaska Beacon, above), and California counties completed certification before the state's Dec. 11 certification. Both qualifiers are out of date; the final Irvine and Alaska percentages need to be re-sourced.
4. **"Democrats now hold 20 state trifectas and Republicans 16"** (qualified). The finding cites a Nov. 19 Ballotpedia snapshot with "North Carolina undetermined". North Carolina certified on Nov. 24 except two races under recount, one of them state House District 62 (WECT, above). Re-check Ballotpedia's trifecta page for the post-certification count, and whether the NC House recount affects it.
5. **"Voters favored limiting data centers in nearly every local ballot measure decided so far"** (holds). "52 of 53 decided ... so far" is a mid-count figure. Re-check Ballotpedia's data center measures page for the final tally and drop "so far".
6. **"The Callais ruling caused Black turnout in Georgia to surge"** (open). The finding relies on a "preliminary voter file". Georgia certified Nov. 20; check whether the Brennan Center has updated the analysis. Status likely stays "open".
7. **"All nine Senate seats that flipped were in states Trump won in 2024"** (wrong). Still correct as written. Wikipedia's Senate overview (Dec. 14 copy) lists the nine Democratic flips as Alaska, Iowa, Kansas, Maine, Mississippi, North Carolina, Ohio, South Carolina and Texas; Maine is the one Harris carried. No change.
8. **"Talarico is the first Democratic senator from Texas since 1993"** (qualified). Still correct. No change.

Entries on money in politics (independent spending, AdImpact, Movement Voter Project, Citizens United amendments and state resolutions) may have newer figures after the election, but none was re-checked in this pass.

---

## Sources used in this pass

- Georgia: https://roughdraftatlanta.com/2026/11/21/raffensperger-certifies-georgia-election-results/ ; https://www.atlantanewsfirst.com/2026/11/19/record-audits-confirm-georgia-midterm-election-results-officials-say/ ; https://en.wikipedia.org/wiki/2026_Georgia_gubernatorial_election
- Texas: https://newsweek.com/talarico-and-hinojosa-midterm-margins-what-texas-audit-final-count-reveal-12814008
- New Mexico: https://sourcenm.com/2026/11/25/new-mexico-certifies-nov-3-election-results/
- Ohio: https://www.ohiosos.gov/office/media-center/categories/press-releases/2026-12-04 ; https://www.bricker.com/insights/publications/2026-ohio-general-election-results-and-analysis ; https://en.wikipedia.org/wiki/2026_Ohio_gubernatorial_election ; https://en.wikipedia.org/wiki/2026_United_States_Senate_special_election_in_Ohio
- California: https://www.sos.ca.gov/administration/news-releases-and-advisories/2026-news-releases-and-advisories/california-secretary-state-shirley-n-weber-phd-has-certified-results-november-3-2026-general-election ; https://www.sos.ca.gov/elections/prior-elections/statewide-election-results/general-election-november-3-2026/statement-vote ; https://elections.cdn.sos.ca.gov/statewide-elections/2026-general/sov/06-sov-summary.pdf
- Minnesota: https://www.sos.mn.gov/elections-voting/election-results/2026/2026-general-election-results/2026-state-canvassing-board-general/ ; https://rollcall.com/2026/12/11/senators-governor-appointments-klobuchar-blackburn-tuberville
- Michigan: https://www.michigan.gov/sos/resources/news/2026/11/23/michigan-board-of-state-canvassers-certifies-record-breaking-2026-general-election ; https://www.michiganpublic.org/politics-government/2026-11-23/michigan-certifies-november-election-results-after-record-breaking-turnout
- Alaska: https://newsweek.com/mary-peltola-alaska-senate-election-result-certified-what-happens-next-12763499 ; https://alaskabeacon.com/2026/11/24/alaska-division-of-elections-certifies-2026-election-results/ ; https://www.democracydocket.com/news-alerts/gops-sullivan-concedes-senate-race-after-alaska-certifies-peltolas-win/
- Kansas: https://www.hppr.org/hppr-news/2026-12-02/kansas-officials-certify-november-election-outcomes-after-close-race-audits-tweak-totals ; https://en.wikipedia.org/wiki/2026_United_States_Senate_election_in_Kansas
- Mississippi: https://www.wlox.com/2026/11/14/ms-secretary-state-releases-final-election-numbers/
- North Carolina: https://www.wect.com/2026/11/24/north-carolina-state-board-certifies-midterm-results-with-2-races-still-under-recount/
- Nevada: https://thenevadaindependent.com/elections/2026/general/results/key-races
- Colorado: https://www.kunc.org/news/2026-11-30/colorado-certifies-november-election-results-nearly-2-74-million-ballots-cast ; https://nationalsecurityjournal.org/say-goodbye-to-lauren-boebert-the-results-are-now-final-and-her-defeat-has-been-certified/ ; https://www.democracydocket.com/news-alerts/election-denier-lauren-boebert-loses-reelection-bid-after-her-campaign-questioned-colorado-vote-count/ ; https://en.wikipedia.org/wiki/2026_United_States_House_of_Representatives_elections_in_Colorado
- Los Angeles: https://www.nbclosangeles.com/elections/los-angeles-mayor-election-results-bass-raman/3965846/
- National overviews: https://en.wikipedia.org/wiki/2026_United_States_Senate_elections ; https://en.wikipedia.org/wiki/2026_United_States_gubernatorial_elections

## Still to do (for the next pass)

1. Read the certified figures from: Ohio certified results PDF (Acton, Brown); Maine Secretary of State (Jackson); Minnesota State Canvassing Board report (Klobuchar, Flanagan); Georgia Secretary of State (Bottoms, Ossoff); Michigan (El-Sayed, Moss); Nevada Secretary of State (Ford, Benitez-Thompson); New Hampshire, South Carolina, Wisconsin; Colorado (Kiros general and primary, Laubacher vote counts).
2. Check NJ-12 (Hamawy), NY-07 (Valdez), NE-02 (Powell) and D.C. mayor (Lewis George) from scratch, and confirm Raman's figures against Los Angeles County's certified count.
3. Find Mississippi's statewide certification date, and Daniel J. Sullivan Jr.'s certified count in Alaska.
4. Check whether Klobuchar named her Senate appointee after Dec. 11.
5. Victory speech links: none were rechecked. Profiles with no speech at all are Peltola, Hamilton, Jackson, Cooper, Brown, Colom, Valdez, Moss, Benitez-Thompson, Laubacher and Lewis George.
6. Committee or caucus roles for the incoming senators: none found in this pass (Roll Call Dec. 11 did not mention any).
