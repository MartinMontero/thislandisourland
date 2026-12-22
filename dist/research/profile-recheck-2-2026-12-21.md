# Profile recheck, second pass (thislandisourland.us)

Retrieved December 21, 2026. File checked: `dist/js/data-officials.js`. This pass follows `research/profile-recheck-2026-12-21.md` and covers the items that pass left open.

## Read this first

- **The fetch budget ran out again.** The shared limit (400 fetches an hour across all agents) refused two calls; I waited two minutes once, got a few more through, was refused again, and stopped as instructed. 23 fetches were attempted in total, 3 of them refused.
- **Labels used:** "certified (official list)" means I read the official document itself. "Certified (reported)" means a news report or compiler says the figures are certified, but I did not read the official document. "Final count (secondary)" means a final or near-final count with no certification stated.
- Percentages marked "my arithmetic" are calculated from the vote totals quoted and should be rechecked against the official file before publishing.
- Several Wikipedia pages came back as stored copies from Dec. 7 to Dec. 14 and were out of date (blank general-election tables for NY-07 and CO-01, no D.C. general result, no Senate appointment news). Where a Wikipedia copy was stale, I say so.

---

## 1. The four profiles the first pass did not check

### 1a. Dr. Adam Hamawy (D), NJ-12

- **What the site says now (`result`):** "73.2% to 25.5% over Republican Gregg Mele for the seat of retiring Rep. Bonnie Watson Coleman (Ballotpedia, Nov. 19)."
- **What I found (certified, official list):** New Jersey Division of Elections, "Official List", U.S. House, dated 12/02/2026: https://nj.gov/state/elections/assets/pdf/election-results/2026/2026-official-general-results-us-house.pdf
  - Adam Hamawy (D) 171,346
  - Gregg Mele (R) 67,470
  - Winston Jordan (Get Money Out) 1,918
  - Andres Jinete (Green) 1,788
  - District total 242,522
  - Shares (my arithmetic): Hamawy 70.7%, Mele 27.8%. Margin 103,876 votes, about 42.8 points.
  - The same figures appear in `research/groups/g05-pa-nj-de-md.json`, which was read from the same document.
- **What changed:** the site's 73.2% to 25.5% was an early count. The certified shares are each about 2.5 points different.
- **Proposed `result`:** "Beat Republican Gregg Mele 70.7% to 27.8%, 171,346 votes to 67,470, for the seat of retiring Rep. Bonnie Watson Coleman (New Jersey's official certified results, Dec. 2)."

### 1b. Claire Valdez (D), NY-07

- **What the site says now (`result`):** "83.0% to 15.3% over Republican Melvin Rivera. Beat Antonio Reynoso, the retiring Rep. Nydia Velázquez's preferred successor, by 21 points in the primary."
- **What I found:**
  - **General election, final count (secondary):** NBC New York results page (NBC News Decision Desk), 100% of expected vote counted, not labelled certified: https://www.nbcnewyork.com/elections/live-results-2026-ny-nj-ct-midterm-elections/6563336/
    - Valdez 151,437 (83.7%), Rivera 26,452 (14.6%), Priscilla Ghaznavi 2,404 (1.3%), write-ins 603 (0.3%). Total 180,896 (my arithmetic). Margin 124,985 votes.
    - Same figures in `research/groups/g04-newyork-connecticut.json`.
  - **Certification:** not found. The New York State Board of Elections certified figures were not read. Wikipedia's New York House page (stored copy) still had a blank general-election table.
  - **Primary (June 23):** Wikipedia (no source cited for the table): Valdez 37,531 (56.1%), Reynoso 23,960 (35.8%), Julie Won 4,231 (6.3%), Vichal Kumar 1,134 (1.7%), write-ins 97; total 66,953. https://en.wikipedia.org/wiki/2026_United_States_House_of_Representatives_elections_in_New_York
- **What changed:** the general-election shares move from 83.0% to 15.3% to 83.7% to 14.6%. The primary margin on Wikipedia's figures is 20.3 points, not 21. "About 20 points" is the safe wording until the certified primary result is checked.
- **Proposed `result`:** "Beat Republican Melvin Rivera 83.7% to 14.6%, 151,437 votes to 26,452, with all expected votes counted (NBC News Decision Desk). Beat Antonio Reynoso, the retiring Rep. Nydia Velázquez's preferred successor, by about 20 points in the June primary." Replace with the state Board of Elections certified count when read.

### 1c. Denise Powell (D), NE-02

- **What the site says now (`result`):** "Flipped the seat 57.7% to 40% over Republican Omaha councilman Brinker Harding after Rep. Don Bacon retired (AP call 11:57 p.m.)."
- **What I found (certified, reported):** The Green Papers, citing Nebraska Secretary of State returns "Certified 1 December 2026": https://www.thegreenpapers.com/G26/NE (official returns are at electionresults.nebraska.gov, not read).
  - Denise Powell (D) 147,699 (56.82%)
  - Brinker Harding (R) 105,417 (40.56%)
  - Eric Michael Foreman (L) 6,818 (2.62%)
  - Total 259,934. Margin 42,282 votes, 16.3 points (my arithmetic).
  - Same figures in `research/groups/g11-plains.json`.
- **What changed:** Powell's share is 56.8%, not 57.7%; Harding's is 40.6%, not 40%. The margin is about 16 points, not 17.
- **Proposed `result`:** "Flipped the seat 56.8% to 40.6%, 147,699 votes to 105,417, over Republican Omaha councilman Brinker Harding after Rep. Don Bacon retired (AP call 11:57 p.m.; Nebraska certified the results Dec. 1)."
- **Other change:** the `lens` says "a 17-point Democratic margin in an open seat". On certified figures it is about 16 points. Proposed: "a 16-point Democratic margin in an open seat".

### 1d. Janeese Lewis George, Washington, D.C., mayor

- **What the site says now (`result`):** "Won a majority of first choices in the seven-way June 16 primary, so no ranked-choice rounds were needed (IVN). AP projected her November win; she took 85.9% (126,932 votes) in the general election against independent Rhonda Hamilton (Ballotpedia, Nov. 19)."
- **What I found:**
  - **General election:** not found. The D.C. Board of Elections results page (https://electionresults.dcboe.org/election_results/2026-General-Election) is a script-driven page and returned nothing readable. Wikipedia's mayoral election page (stored copy of Dec. 7) had no general-election table.
  - **Primary (June 16):** Wikipedia, citing the Board of Elections' election-night unofficial results and NBC News: Lewis George 76,276 (54.13%), Kenyan McDuffie 49,414 (35.07%), five others and write-ins below 4% each; total 140,900. https://en.wikipedia.org/wiki/2026_Washington,_D.C.,_mayoral_election. These are election-night unofficial figures, but they support the site's statement that she won a first-choice majority.
- **Proposed `result`:** no change to the numbers; not found. Keep the current text, and drop "(Ballotpedia, Nov. 19)" only once the Board of Elections certified general-election count is read. The primary sentence is supported (54.1% of first choices on election night).

---

## 2. The three conflicts flagged in the first pass

### 2a. Troy Jackson (D), Maine Senate

- **What the site says now (`result`):** "Defeated five-term Sen. Susan Collins, 53.1% to 46.9% in the final unofficial count; she conceded early Wednesday (AP call)."
- **What I found (certified, reported):** Maine Morning Star, republished by News From The States, "Certified election results affirm record turnout, expanded Democratic majorities in Legislature", Nov. 23, 2026: https://www.newsfromthestates.com/node/439653. The article says the results were certified that Monday (Nov. 23) and gives Jackson 379,629 votes and Collins 338,596. It gives no percentages and no write-in count. The Secretary of State's own files were not read.
  - Two-candidate shares (my arithmetic): Jackson 52.9%, Collins 47.1%. Margin 41,033 votes.
  - Wikipedia's Senate overview (Dec. 14 copy, from the first pass) shows 52.82% to 47.1%, which matches these totals once a small write-in count is included.
- **Resolution:** the site's 53.1% to 46.9% is out of date. The certified totals give about 52.9% to 47.1%. No ranked-choice count was needed (Jackson had a first-choice majority).
- **Proposed `result`:** "Defeated five-term Sen. Susan Collins, 379,629 votes to 338,596, about 52.9% to 47.1% (AP call; Maine certified the results Nov. 23). Collins conceded early Wednesday."

### 2b. Sherrod Brown (D), Ohio Senate special election

- **What the site says now (`result`):** "Unseated appointed Sen. Jon Husted, 50.0% to 45.2% in the final unofficial count (AP call, 11:10 p.m.). A special election: Brown must run again in 2028."
- **What I found:**
  - **Certification:** Ohio Secretary of State Frank LaRose certified the Nov. 3 results, U.S. Senate included, on Dec. 4, 2026; record turnout of 4,745,127 voters, 59.2% of 8,018,054 registered. The release says post-election audits continue, especially in Lucas County, and that he can file an amended certification if totals change: https://www.ohiosos.gov/office/media-center/categories/press-releases/2026-12-04
  - **Certified figures:** not read. The certified-results PDF (https://www.ohiosos.gov/assets/2026-11-03-certified-election-results.pdf) again came back empty to the fetch tool.
  - **The two counts in conflict:**
    - Wikipedia race page (Dec. 14 copy, table has no cited source and no certified label): Brown 2,323,001 (50.09%), Husted 2,090,390 (45.07%), Bill Redpath (L) 129,435 (2.79%), Greg Levy (I) 94,857 (2.05%); total 4,637,683. https://en.wikipedia.org/wiki/2026_United_States_Senate_special_election_in_Ohio
    - electiondayresults.org (recorded in `research/groups/g06-ohio-michigan-indiana.json`, 100% reporting, unofficial): Brown 2,301,042, Husted 2,077,748, Redpath 128,272, Levy 94,509; total 4,601,571; 50.0% to 45.2% (my arithmetic: 50.01% to 45.15%). This is the count the site uses.
    - The Wikipedia race page has about 36,000 more votes in total, so it is the later count; every candidate's total is higher. The Wikipedia Senate overview's 50.16% to 44.9% does not match either set of totals and should be disregarded.
- **Resolution:** partly resolved. The later count (Wikipedia race page) gives 50.1% to 45.1%; the earlier one gives 50.0% to 45.2%. Neither is confirmed as the certified count. Both agree on the outcome and on a margin of about 5 points (232,611 votes on the later count).
- **Proposed `result`:** "Unseated appointed Sen. Jon Husted, about 50% to 45%, a margin of roughly 230,000 votes (AP call, 11:10 p.m.; Ohio certified the results Dec. 4). A special election: Brown must run again in 2028." Replace "about 50% to 45%" with exact certified figures once the Ohio certified-results PDF is read.

### 2c. Melat Kiros (D), CO-01, June 30 primary figures

- **What the site says now (in `result`):** "... Ousted Rep. Diana DeGette, in office since 1997, in the June 30 primary, 48.6% to 44.2%."
- **What I found:**
  - Wikipedia's Colorado House page (Dec. 14 copy; no source cited for the table): Kiros 83,855 (53.2%), DeGette 62,715 (39.8%), Wanda James 11,075 (7.0%); total 157,645. Margin 21,140 votes, 13.4 points (my arithmetic). https://en.wikipedia.org/wiki/2026_United_States_House_of_Representatives_elections_in_Colorado
  - Colorado's Secretary of State certified the statewide primary on July 24, 2026: https://www.sos.state.co.us/pubs/newsRoom/pressReleases/2026/PR20260724PrimaryCertified.html. The release gives only statewide totals; the district figures are in its linked abstract of votes (PDF, not read).
  - `research/groups/g12-southwest.json` uses the Wikipedia primary figures and notes the CO-01 general-election vote counts were not found; Wikipedia's general table for CO-01 was still blank in the stored copy.
- **Resolution:** not fully resolved. The Wikipedia figures are internally consistent (the three totals add up to 100%). The site's 48.6% to 44.2% may be an early election-night count, but no fetched page shows where it came from. The only official source (the July 24 abstract) was not read.
- **Proposed `result`:** "78.3% to 13.9% over Republican Christy Peterson (AP call; Colorado certified its results Nov. 27). Ousted Rep. Diana DeGette, in office since 1997, in the June 30 primary, about 53% to 40% (Wikipedia; Colorado certified the primary July 24)." Confirm the primary figures against the Secretary of State's 2026 primary abstract before publishing, and the 78.3% to 13.9% general figures against the certified general abstract.

---

## 3. Has Amy Klobuchar named her Senate successor since Dec. 11, 2026?

- **What the site says now (`lens`):** "Her move from the Senate opens a seat. No appointee had been named by November 8; MPR reports either Walz or Klobuchar herself may choose, with a special election in November 2027."
- **What I found:** **not found.** No fetched page reports an appointment.
  - Roll Call, Dec. 11 (stored copy of Dec. 20): Klobuchar appoints her own successor; she told CNN she would decide "in the next few weeks … before the holidays"; she is to be sworn in as governor on Jan. 4; Axios named Rep. Kelly Morrison and Secretary of State Steve Simon as possible contenders; Rep. Angie Craig signaled she is not interested; the appointee serves until a November 2027 special election for the remaining three years; no successor named. https://rollcall.com/2026/12/11/senators-governor-appointments-klobuchar-blackburn-tuberville
  - MPR News politics page (read Dec. 21): no headline about a Senate appointment. Its most recent Klobuchar item is "All 3 finalists for new state watchdog role forwarded to Gov.-elect Klobuchar", Dec. 17: https://www.mprnews.org/story/2026/12/17/all-3-office-of-inspector-general-finalists-forwarded-to-govelect-amy-klobuchar
  - Wikipedia, 2027 Senate special election in Minnesota (stored copy of Dec. 14): no appointee; says Klobuchar has indicated she would appoint a caretaker who would not run (InForum, Oct. 6, https://www.inforum.com/news/minnesota/klobuchar-discusses-potential-senate-replacement) and that Semafor reported Kelly Morrison as the likely pick by November (Semafor, Nov. 11, https://www.semafor.com/article/11/11/2026/klobuchar-successor-talk-centers-on-second-term-house-member). These two sources were not read directly.
  - Wikipedia's Klobuchar biography (Dec. 14 copy) was out of date and gave nothing.
- **Limit of this finding:** the newest page read is MPR's politics index on Dec. 21, which showed no appointment story. That is evidence nothing was announced in MPR's coverage, not proof that nothing was announced anywhere.
- **Proposed `lens` sentence:** "Her move from the Senate opens a seat that she will fill herself by appointment. As of Dec. 11 she had not named anyone and said she would decide before the holidays; a special election in November 2027 will decide who serves the last three years of the term." Check again before publishing.

## 4. Has Tennessee governor-elect Marsha Blackburn named her Senate successor?

- **What I found:** **not found.** No fetched page says she has named anyone.
  - Roll Call, Dec. 11 (stored copy of Dec. 20): Blackburn, not outgoing Gov. Bill Lee, makes the appointment; she is to be sworn in as governor on Jan. 16 and "has not yet said when she plans to resign"; a Nashville Banner report listed a short list of four (Knox County Mayor Glenn Jacobs, Reps. Tim Burchett and Chuck Fleischmann, Deputy Gov. Stuart McWhorter); the appointee serves through November 2028, when a special election fills the last two years; no successor named. URL as above.
  - Wikipedia's Blackburn biography (Dec. 14 copy) was out of date. The Nashville Banner home page could not be fetched (budget).
- **Proposed text:** none; she is not a profiled official. If the site mentions the seat, the Roll Call facts above are the latest sourced position (as of Dec. 11).

## 5. Amy Acton: "first Jewish governor of Ohio", second source?

- **What the site says now (`firsts`):** "First woman elected governor of Ohio" and "First Democrat to win the office since Ted Strickland in 2006". No Jewish first is listed.
- **What I found:** **not found.** No second source.
  - Wikipedia's 2026 Ohio governor page says "Acton would be Ohio's first elected female and first Jewish governor if elected." The only footnote on that sentence is about Nancy Hollister; **no source is cited for the Jewish claim.** https://en.wikipedia.org/wiki/2026_Ohio_gubernatorial_election
  - Wikipedia's Amy Acton biography says only "She is Jewish", citing Cleveland Jewish News, "Dr. Amy Acton says virtual seder was 'healing' in a time of COVID-19", April 10, 2020: https://www.clevelandjewishnews.com/news/local_news/dr-amy-acton-says-virtual-seder-was-healing-in-a-time-of-covid-19/article_22809840-7b27-11ea-b723-37e35802ff18.html. That supports her being Jewish, not that no earlier Ohio governor was.
  - A search of the Jewish Telegraphic Agency site was refused by the fetch budget.
- **Recommendation:** do not add "first Jewish governor of Ohio" yet. Wikipedia states it without a citation. It needs a news or historical source that says it in words.

---

## Still open after this pass

1. Ohio certified-results PDF (Brown exact figures; also Acton).
2. Colorado 2026 primary abstract (Kiros primary) and certified general abstract (Kiros general, Laubacher vote counts).
3. D.C. Board of Elections certified general-election count (Lewis George).
4. New York State Board of Elections certified count for NY-07 (Valdez).
5. Maine Secretary of State tabulation with write-ins (Jackson exact percentages).
6. Any announcement after Dec. 17 of Klobuchar's or Blackburn's Senate appointee.
7. A second source for Acton as Ohio's first Jewish governor.
