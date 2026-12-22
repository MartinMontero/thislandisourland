/* Official profiles and verification ledger. Checked against sources retrieved Nov 8, 2026; vote shares and results rechecked Nov 19, 2026, and again against final and certified counts on Dec 21, 2026. */
(function (M) {
  M.officials = [
    /* ---------------- GOVERNORS ---------------- */
    { id: 'bottoms', name: 'Keisha Lance Bottoms', party: 'D', officeType: 'governor', jurisdiction: 'Georgia', jurisdictionShort: 'GA', status: 'called', nationalFirst: true,
      background: 'Mayor of Atlanta 2018–2022; director of public engagement in the Biden White House, 2022–23.',
      firsts: [
        { scope: 'national', text: 'First Black woman elected governor in U.S. history' },
        { scope: 'state', text: 'Georgia’s first Black governor and first woman governor' }
      ],
      platform: ['Expand Medicaid', 'Fully fund public schools; end state income tax for public-school teachers', 'Let local governments drop the grocery sales tax', 'Back a data center moratorium'],
      result: 'Beat Trump-endorsed Republican Rick Jackson, 54.3% to 45.7%, about 2.27 million votes to 1.91 million (AP call on election night). Georgia certified its results on November 20 after audits confirmed the count. Final polls had shown a near tie.',
      themes: ['health', 'schools', 'cost', 'tech'],
      lens: 'The available post-election analysis credits strong turnout in Fulton County and metro Atlanta. Claims that rural Black turnout or suburban swing decided it are plausible but were not supported by any exit data found. Trump endorsed Jackson after Jackson beat Trump’s first pick in the Republican primary.',
      lensCaveat: 'The wide margin against close final polls is itself worth explaining once turnout data by county are published.',
      speech: { youtubeId: 'RUUu_rfqx9o', title: 'FULL: Keisha Lance Bottoms Delivers Victory Speech After Winning Georgia Governor’s Race', channel: 'DRM News',
        highlights: [{ quote: 'Yeah, I’m a governor for all of Georgia.', source: 'https://www.youtube.com/watch?v=RUUu_rfqx9o&t=478s' }] },
      keywords: ['Black', 'woman', 'Atlanta', 'Medicaid'],
      sources: [
        { label: 'WTOC: Bottoms makes history', url: 'https://www.wtoc.com/2026/11/04/keisha-lance-bottoms-makes-history-nations-first-black-female-governor/' },
        { label: 'WFAE/NPR: Georgia elects first Black female governor', url: 'https://www.wfae.org/united-states-world/2026-11-03/georgia-elects-the-nations-first-black-female-governor' },
        { label: 'Newsweek: Bottoms beats Jackson', url: 'https://www.newsweek.com/keisha-lance-bottoms-beats-rick-jackson-becomes-first-black-woman-governor-12656636' },
        { label: 'FOX 5 Atlanta: Fulton County results map', url: 'https://www.fox5atlanta.com/news/map-fulton-county-election-results-how-your-neighbors-voted-nt-ap' }
      ] },

    { id: 'hinojosa', name: 'Gina Hinojosa', party: 'D', officeType: 'governor', jurisdiction: 'Texas', jurisdictionShort: 'TX', status: 'called', nationalFirst: false,
      background: 'State representative from Austin since 2017; former Austin school board president. Age 52.',
      firsts: [
        { scope: 'state', text: 'First Latina governor of Texas' },
        { scope: 'state', text: 'Third woman to govern Texas, after Miriam Ferguson and Ann Richards' },
        { scope: 'state', text: 'First Democrat elected governor since Ann Richards in 1990' }
      ],
      platform: ['More school funding; end vouchers; overhaul the STAAR testing system', 'Force lawmakers to regulate data centers', 'Block data center permits that are not a good deal or lack resident input'],
      result: 'Unseated three-term Gov. Greg Abbott, 52.8% to 45.7%, 5,253,023 votes to 4,540,462 in the final county canvass (AP call; Abbott conceded on election night). The Legislature formally canvasses the governor’s vote in January. The 57% to 41.7% figure shown that night was an early count.',
      themes: ['schools', 'tech', 'oligarchy'],
      lens: 'Republicans will have held the office for 32 years when she takes office in January 2027. Morgan Stanley called her win the most important result of the night for data center development, which shows how a governor’s permitting stance now moves markets. Texas also elected Democrat James Talarico to the Senate and a Democratic agriculture commissioner who campaigned on ranchers’ water, so her win was part of a statewide pattern rather than a one-off.',
      speech: { youtubeId: '8TqBTWHLZlc', title: 'Gina Hinojosa delivers victory speech after winning Texas governor’s race', channel: 'KVUE',
        highlights: [{ quote: 'We did not end one era of single party rule just to usher in another.', source: 'https://www.youtube.com/watch?v=8TqBTWHLZlc&t=824s' }] },
      keywords: ['Latina', 'Hispanic', 'Abbott', 'water'],
      sources: [
        { label: 'KSAT/Texas Tribune: Hinojosa topples Abbott', url: 'https://www.ksat.com/news/texas/2026/11/04/democrat-gina-hinojosa-topples-greg-abbott-to-become-first-latina-governor-of-texas/' },
        { label: 'WJLA: Texas results', url: 'https://wjla.com/news/nation-world/gov-greg-abbott-to-watch-election-day-results-in-austin' },
        { label: 'ABC News/AP: Data centers took a beating', url: 'https://abcnews.com/Technology/wireStory/data-centers-beating-midterm-elections-reckoning-ahead-tech-137902293' }
      ] },

    { id: 'haaland', name: 'Deb Haaland', party: 'D', officeType: 'governor', jurisdiction: 'New Mexico', jurisdictionShort: 'NM', status: 'called', nationalFirst: true,
      background: 'Former U.S. Secretary of the Interior, the first Native American Cabinet secretary; former congresswoman. Citizen of Laguna Pueblo.',
      firsts: [
        { scope: 'national', text: 'First Native American woman elected governor in U.S. history', note: 'not the first Native American governor: Oklahoma has elected two tribal citizens' }
      ],
      platform: ['Grow universal childcare', 'Create a low-cost public health option', 'Lower utility costs with more renewable energy', 'Raise the minimum wage; ban rent-fixing and build more housing'],
      result: 'Won the open seat over Republican Gregg Hull, former mayor of Rio Rancho, 57.3% to 42.7% in AP’s count (AP call, 10:40 p.m. EST). New Mexico’s State Canvassing Board certified the results on November 24, with no recounts.',
      themes: ['cost', 'health'],
      lens: 'AP noted before the election that the odds favoured her given New Mexico’s leftward tilt, so the historic first is more remarkable than the partisan result. On energy she has said oil and gas revenue will help fund her affordability agenda, a notable position for a former Interior Secretary criticised by the industry. “Clean energy transition” overstates her platform.',
      speech: { youtubeId: 'XaWZvtvuU1I', title: 'Deb Haaland’s Election Night Victory Speech', channel: 'Deb Haaland',
        highlights: [{ quote: 'I stand before you as the first Native American woman elected governor', source: 'https://www.atlantanewsfirst.com/2026/11/04/democrat-deb-haaland-become-first-native-american-female-governor-us-history/' }] },
      keywords: ['Native American', 'Indigenous', 'Laguna Pueblo', 'woman'],
      sources: [
        { label: 'WLOX/Gray: Haaland becomes first Native American female governor', url: 'https://www.wlox.com/2026/11/04/democrat-deb-haaland-become-first-native-american-female-governor-us-history/?outputType=amp' },
        { label: 'Haaland campaign: Deb’s plan', url: 'https://debhaaland.com/2026/05/debs-plan-works-for-new-mexicans/' },
        { label: 'AP via MyNorthwest: Haaland’s rise and scrutiny', url: 'https://mynorthwest.com/national/decades-in-the-making-deb-haalands-political-rise-spurs-both-inspiration-and-scrutiny/4245049' }
      ] },

    { id: 'acton', name: 'Dr. Amy Acton', party: 'D', officeType: 'governor', jurisdiction: 'Ohio', jurisdictionShort: 'OH', status: 'called', nationalFirst: false,
      background: 'Physician (MD, MPH) and former pediatrician; Ohio Department of Health director 2019–2020, appointed by Republican Gov. Mike DeWine.',
      firsts: [
        { scope: 'state', text: 'First woman elected governor of Ohio', note: 'Nancy Hollister served 11 days as interim in 1999' },
        { scope: 'state', text: 'First Democrat to win the office since Ted Strickland in 2006' }
      ],
      platform: ['Conditional data center moratorium: operators pay for their own power, water and gas, with no rate increase for others', 'Union labor, brownfield siting, and incentive clawbacks for data centers', 'Ban non-disclosure agreements between developers and local officials'],
      result: 'Beat Vivek Ramaswamy, 52.3% to 44.4%, about 2.40 million votes to 2.04 million (NBC projection on election night). Ohio certified its results on December 4; we could not read the certified figures.',
      themes: ['health', 'tech'],
      lens: 'Acton became widely known for televised COVID briefings, which made her both popular and polarising. Her data center plan was the most detailed on this list and was cited by Morgan Stanley as a risk of project delays. Ohio held 21 of the 47 local data center referendums tracked nationally this year. Sherrod Brown’s Senate win in Ohio, built partly on attacking his opponent as the “face of data centers,” suggests the issue had real traction in the state.',
      speech: { youtubeId: 'ZRS2DGKD1_k', title: 'FULL SPEECH | Amy Acton remarks after winning Ohio governor race, defeating Vivek Ramaswamy', channel: 'WKYC Channel 3', highlights: [] },
      keywords: ['doctor', 'physician', 'pediatrician', 'COVID', 'woman'],
      sources: [
        { label: 'NBC: Acton vs. Ramaswamy results', url: 'https://www.nbcboston.com/elections/amy-acton-vivek-ramaswamy-ohio-governor-results/4040325/' },
        { label: 'Signal Cleveland: Acton’s data center plan', url: 'https://signalcleveland.org/amy-acton-ohio-data-center-plan-november-election-2026/' },
        { label: 'NEOMED: Acton appointed to lead Ohio Department of Health (2019)', url: 'https://www.neomed.edu/news/ohio-dept-of-health-to-be-led-by-neomed-grad/' }
      ] },

    { id: 'becerra', name: 'Xavier Becerra', party: 'D', officeType: 'governor', jurisdiction: 'California', jurisdictionShort: 'CA', status: 'called', nationalFirst: false,
      background: 'Former U.S. Secretary of Health and Human Services, California Attorney General and congressman.',
      firsts: [
        { scope: 'state', text: 'California’s first Latino governor elected by voters', note: 'Romualdo Pacheco took office by succession in 1875' }
      ],
      platform: ['Position California as a counterweight to the Trump administration', 'Defers decisions on restoring Medi-Cal for undocumented immigrants until budget review'],
      result: 'Beat Republican Steve Hilton in the top-two general election, 65.7% to 34.3%, 8,746,867 votes to 4,574,419 in the certified count (AP projection on election night; certification announced by the Secretary of State on December 11).',
      themes: ['federalism', 'process'],
      lens: 'Under California’s top-two system, the two leading primary candidates advance regardless of party. In a state this Democratic that made the general election less competitive than the primary. His campaign framed California as “the answer to Donald Trump’s chaos,” but his caution on Medi-Cal after winning shows the fiscal limits a state faces after federal Medicaid cuts.',
      speech: { youtubeId: 'gCSPpr_4G5Y', title: 'Xavier Becerra gives victory speech after winning California governor’s race', channel: 'Diya TV',
        highlights: [{ theme: 'Campaign statement: California is “the answer to Donald Trump’s chaos.”', source: 'https://www.ktvu.com/news/xavier-becerra-will-be-californias-next-governor' }] },
      keywords: ['Latino', 'Hispanic', 'top-two'],
      sources: [
        { label: 'California Statement of Vote: governor', url: 'https://elections.cdn.sos.ca.gov/statewide-elections/2026-general/sov/20-gov.pdf' },
        { label: 'KTVU: Becerra will be California’s next governor', url: 'https://www.ktvu.com/news/xavier-becerra-will-be-californias-next-governor' },
        { label: 'OPB/AP: Becerra defeats Hilton', url: 'https://www.opb.org/article/2026/11/03/democrat-xavier-becerra-wins-california-governors-race-defeating-republican-steve-hilton/' },
        { label: 'Asian Journal: Becerra, Ford make history', url: 'https://asianjournal.com/usa/lasvegas/becerra-ford-make-history-in-california-and-nevada/' }
      ] },

    { id: 'crowley', name: 'David Crowley', party: 'D', officeType: 'governor', jurisdiction: 'Wisconsin', jurisdictionShort: 'WI', status: 'called', nationalFirst: false,
      background: 'Milwaukee County Executive; endorsed in the primary by outgoing Gov. Tony Evers.',
      firsts: [{ scope: 'state', text: 'Wisconsin’s first Black governor in the state’s 178-year history' }],
      platform: ['Moved from opposing to supporting a data center moratorium', 'End the sales-tax exemption for data centers'],
      result: 'Beat Trump-backed Republican Tom Tiffany, 53.9% to 45.9%, 1,441,175 votes to 1,227,984; Tiffany conceded on election night. Wisconsin certified its results on November 30 (The Green Papers).',
      themes: ['tech'],
      lens: 'Wisconsin is one of the closest states in the country: Trump won it in 2024 by just over 29,000 votes, under one percentage point. A nine-point margin two years later is a large swing. Crowley first beat the more progressive Francesca Hong in the August primary.',
      speech: { youtubeId: 'xgXbobtgdcY', title: 'David Crowley Victory Speech', channel: 'WFRV Local 5',
        highlights: [{ quote: 'In a state this close, nobody gets to govern alone.', source: 'https://mprnews.org/story/2026/11/03/republican-tom-tiffany-concedes-defeat-in-wisconsin-governors-race' }] },
      keywords: ['Black', 'Milwaukee', 'swing state'],
      sources: [
        { label: 'MPR News: Tiffany concedes', url: 'https://mprnews.org/story/2026/11/03/republican-tom-tiffany-concedes-defeat-in-wisconsin-governors-race' },
        { label: 'Isthmus: Turnout drives decisive Crowley victory', url: 'https://isthmus.com/news/news/strong-democratic-turnout-drives-decisive-crowley-victory/' },
        { label: 'WUWM: Crowley upsets Hong in primary', url: 'https://www.wuwm.com/government-politics/2026-08-12/crowley-upsets-hong-to-face-trump-backed-tiffany-in-race-for-wisconsin-governor' }
      ] },

    { id: 'ford', name: 'Aaron Ford', party: 'D', officeType: 'governor', jurisdiction: 'Nevada', jurisdictionShort: 'NV', status: 'called', nationalFirst: false,
      background: 'Nevada Attorney General since 2019.',
      firsts: [
        { scope: 'state', text: 'Nevada’s first Black governor' },
        { scope: 'state', text: 'First Black governor of any state west of the Mississippi' }
      ],
      platform: ['Ran on his record of suing the Trump administration', 'Declare an “affordability emergency”', 'Review data center tax breaks and pause new incentives'],
      result: 'Unseated incumbent Republican Gov. Joe Lombardo, 51.6% to 44.0%, 562,130 votes to 479,474 in the full count (AP call; figures from The Nevada Independent). Not an open seat.',
      themes: ['federalism', 'cost', 'tech'],
      lens: 'Ford is the most direct example of the federalism theme: his campaign was built on litigation against the federal government. Democrats swept all six Nevada statewide offices for the first time since 1962. Nevada will vote second in the Democrats’ 2028 presidential primary calendar, which raises the profile of whoever runs its elections.',
      speech: { youtubeId: '_zAesbDnTRo', title: 'Aaron Ford delivers a victory speech, the first black governor of Nevada', channel: 'News 4 Reno', highlights: [] },
      keywords: ['Black', 'attorney general', 'lawsuits'],
      sources: [
        { label: 'NHPR/NPR: Ford beats Republican incumbent', url: 'https://www.nhpr.org/2026-11-04/nevada-attorney-general-aaron-ford-beats-republican-incumbent-for-governor' },
        { label: 'KTNV: Ford projected to unseat Lombardo', url: 'https://www.ktnv.com/news/political/elections-local/attorney-general-aaron-ford-projected-to-unseat-joe-lombardo-in-nevada-governors-race' },
        { label: 'Nevada Independent: 2028 primary calendar', url: 'https://thenevadaindependent.com/article/nevada-democrats-wont-vote-for-president-first-in-2028-heres-what-it-means' },
        { label: 'AP via ClickOnDetroit: Democrats press for governors’ majority', url: 'https://www.clickondetroit.com/news/politics/2026/11/02/democrats-press-to-win-a-majority-of-governors-offices-in-midterms-after-power-struggles-with-trump/' }
      ] },

    { id: 'klobuchar', name: 'Amy Klobuchar', party: 'D', officeType: 'governor', jurisdiction: 'Minnesota', jurisdictionShort: 'MN', status: 'called', nationalFirst: false,
      background: 'Three-term U.S. Senator; entered the race in January after Gov. Tim Walz dropped his bid for a third term.',
      firsts: [{ scope: 'state', text: 'Minnesota’s first woman governor' }],
      platform: ['Lower costs for Minnesotans', 'Crack down on crime', 'Root out waste and fraud in state programs'],
      result: 'Beat Republican House Speaker Lisa Demuth, 55.5% to 42.6%, 1,570,672 votes to 1,206,705. Minnesota’s State Canvassing Board certified the results on November 19.',
      themes: ['cost', 'corruption'],
      lens: 'Her move from the Senate opens a seat that she will fill herself by appointment after she is sworn in on January 4. Roll Call reported on December 11 that she had not named anyone and would decide before the holidays; we found no announcement through December 21. A special election in November 2027 will decide who serves the rest of the term. She distanced herself from Walz during the campaign and positioned herself as neither left nor right. Pre-election polls had her ahead by 7 to 8 points, so the result was expected.',
      speech: { youtubeId: 'n6gHRJiIZR0', title: 'Klobuchar speaks following gubernatorial win', channel: 'KARE 11',
        highlights: [{ quote: 'I am committed as ever to moving our state forward, not moving our state to the left or to the right', source: 'https://www.youtube.com/watch?v=n6gHRJiIZR0&t=56s' }] },
      keywords: ['woman', 'Senate vacancy'],
      sources: [
        { label: 'Valley News Live: Klobuchar elected first woman governor', url: 'https://www.valleynewslive.com/2026/11/04/klobuchar-elected-minnesota-governor-first-woman-hold-office/' },
        { label: 'WLOX/Gray: Klobuchar wins', url: 'https://www.wlox.com/2026/11/04/democrat-amy-klobuchar-wins-election-governor-minnesota/' },
        { label: 'MPR News: What happens to her Senate seat', url: 'https://mprnews.org/story/2026/11/03/when-amy-klobuchar-becomes-minnesota-governor-what-happens-to-her-us-senate-seat' },
        { label: 'TMJ4: Klobuchar’s campaign themes', url: 'https://www.tmj4.com/politics/midterm-elections/democrat-amy-klobuchar-wins-minnesota-governors-race-becoming-states-first-woman-governor' }
      ] },

    /* ---------------- SENATE ---------------- */
    { id: 'el-sayed', name: 'Dr. Abdul El-Sayed', party: 'D', officeType: 'senate', jurisdiction: 'Michigan', jurisdictionShort: 'MI', status: 'called', nationalFirst: true,
      background: 'Epidemiologist with an MD (Columbia) and a doctorate in public health (Oxford); never did a residency or held a medical license. Former Detroit health director.',
      firsts: [{ scope: 'national', text: 'First Muslim elected to the U.S. Senate' }],
      platform: ['Medicare for All', 'Reverse federal Medicaid cuts', 'Reduce corporate influence in Washington'],
      result: 'Beat Republican Mike Rogers, 52.6% to 45.4% (AP projection; later count via Wikipedia). Michigan’s Board of State Canvassers certified the results on November 23. Won the August primary over Rep. Haley Stevens 49% to 47%.',
      themes: ['health', 'left', 'corruption'],
      lens: 'The primary, not the general, was the real contest, with heavy outside spending, including by AIPAC in support of Stevens. Rogers and Trump attacked him as a “fake doctor.” PolitiFact’s verdict was that he is a doctor but not a licensed physician. His win shows a progressive candidate can carry a swing state in a favourable year; whether it travels to a neutral year is untested.',
      speech: { youtubeId: 'Ah-DuMrYvz0', title: 'Abdul El-Sayed’s full victory speech | November 3, 2026', channel: 'Abdul El-Sayed', highlights: [] },
      keywords: ['Muslim', 'doctor', 'epidemiologist', 'progressive', 'AIPAC'],
      sources: [
        { label: 'WDIV: El-Sayed wins, AP projects', url: 'https://www.clickondetroit.com/news/local/2026/11/04/abdul-el-sayed-wins-michigan-us-senate-race-ap-projects/' },
        { label: 'Al Jazeera: How El-Sayed made history', url: 'https://www.aljazeera.com/amp/news/2026/11/4/call-me-senator-how-abdul-el-sayed-beat-trumps-hate-to-create-history' },
        { label: 'WDIV: Primary results', url: 'https://www.clickondetroit.com/news/local/2026/08/05/abdul-el-sayed-wins-2026-michigan-us-senate-democratic-primary-election-ap-projects/' },
        { label: 'PolitiFact: Is El-Sayed a physician?', url: 'https://politifact.com/article/2026/oct/14/abdul-el-sayed-doctor-physician-michigan-senate/' }
      ] },

    { id: 'flanagan', name: 'Peggy Flanagan', party: 'D', officeType: 'senate', jurisdiction: 'Minnesota', jurisdictionShort: 'MN', status: 'called', nationalFirst: true,
      background: 'Lieutenant Governor of Minnesota since 2019; citizen of the White Earth Nation of Ojibwe.',
      firsts: [
        { scope: 'national', text: 'First Native American woman elected to the U.S. Senate', note: 'Mary Peltola of Alaska was elected two weeks later, so Minnesota and Alaska now send the first two Native women to the Senate' },
        { scope: 'state', text: 'First person of color to win a U.S. Senate seat from Minnesota' }
      ],
      platform: ['Overhaul, then dismantle and replace, ICE after an agent killed Renée Good in Minneapolis', 'Medicare for All'],
      result: 'Beat Republican Michele Tafoya, 53.7% to 43.6%, 1,521,835 votes to 1,233,592; AP call 12:07 a.m. EST. Minnesota’s State Canvassing Board certified the results on November 19. Won the August primary over Rep. Angie Craig 59% to 39%.',
      themes: ['immigration', 'left', 'health'],
      lens: 'Endorsed by Bernie Sanders and Elizabeth Warren, Flanagan beat a sitting congresswoman in the primary by 20 points. Her win also carries a structural point: Minnesota’s new governor, Amy Klobuchar, vacates the state’s other Senate seat, so both Minnesota seats will have changed hands within a year.',
      speech: { youtubeId: 'dgbqL21JhAw', title: 'Full speech: Democratic Lt. Gov. Peggy Flanagan wins Minnesota Senate race', channel: 'NBC News',
        highlights: [{ quote: 'we will rip ICE apart', source: 'https://www.youtube.com/watch?v=dgbqL21JhAw&t=744s' }] },
      keywords: ['Native American', 'Ojibwe', 'Indigenous', 'ICE', 'woman'],
      sources: [
        { label: 'MPR News: 10 things to know about Flanagan', url: 'https://www.mprnews.org/story/2026/11/03/10-things-to-know-about-minnesotas-next-us-senator-peggy-flanagan' },
        { label: 'CBS News: Flanagan wins, CBS projects', url: 'https://cbsnews.com/news/minnesota-2026-senate-flanagan-tafoya' },
        { label: 'KTTC/AP: Flanagan wins', url: 'https://www.kttc.com/2026/11/04/democrat-peggy-flanagan-wins-election-us-senate-minnesota/?outputType=amp' },
      ] },

    { id: 'peltola', name: 'Mary Peltola', party: 'D', officeType: 'senate', jurisdiction: 'Alaska', jurisdictionShort: 'AK', status: 'called', nationalFirst: true, wave: true,
      background: 'Former U.S. representative from Alaska, the first Alaska Native woman in Congress (elected 2022). Yup’ik; a former commercial fisher who served in the state Legislature and led a commission that worked between Alaska Natives and the outside agencies that enforced fishing rules.',
      firsts: [
        { scope: 'national', text: 'With Peggy Flanagan, one of the first two Native American women elected to the U.S. Senate' },
        { scope: 'milestone', text: 'Her win was the last Senate race called and gave Democrats 56 Senate seats' }
      ],
      platform: ['Cost of living: she attacked Sen. Dan Sullivan over high gas and diesel prices', 'Limit large-scale commercial trawling, which competes with subsistence fishers; her slogan was “Fish, Family, Freedom”', 'Her election-night pledge: take on corporate greed, lower costs and put Alaska first'],
      result: 'Beat Republican Sen. Dan S. Sullivan, 50.1% to 45.8%, 144,583 votes to 132,022 in the certified count, enough to win outright in the first round of Alaska’s ranked-choice count. The margin is 12,561 votes. Daniel J. Sullivan Jr., a retired teacher with the incumbent’s name, took 1.7%. The AP called the race on the night of November 17, the Division of Elections certified it on November 23, and Sullivan conceded the next day.',
      themes: ['cost'],
      lens: 'Her win followed the pattern of the other flips: anger over fuel prices, the Iran war and Trump’s low approval. The Alaska part was local. She campaigned in remote villages, many reachable only by boat or small plane, and The New York Times found that rural districts shifted most toward Democrats compared with 2024. Sullivan skipped the Alaska Federation of Natives forum. The race was also clouded. The Times reported in September that she had been verbally abusive to staff (her campaign denied some claims and called others exaggerated) and in October that her campaign took part in recruiting candidates, including Daniel J. Sullivan, which she denies. The Justice Department sued on October 22 to block certification if the incumbent lost and the namesake’s votes could have changed the outcome. Even if all of his roughly 4,800 votes had gone to the incumbent, Peltola would still have led by more than 7,000 (our arithmetic). After the count, the Justice Department told the court the case was moot and dropped it (Newsweek, Democracy Docket); state and federal criminal investigations into the namesake candidacy continue (Alaska Beacon).',
      speech: null,
      keywords: ['Alaska', 'Yup’ik', 'Native', 'Indigenous', 'fishing', 'fisher', 'trawling', 'cost of living', 'woman', 'ranked-choice'],
      sources: [
        { label: 'Newsweek: Peltola result certified', url: 'https://newsweek.com/mary-peltola-alaska-senate-election-result-certified-what-happens-next-12763499' },
        { label: 'Alaska Beacon: Division of Elections certifies results', url: 'https://alaskabeacon.com/2026/11/24/alaska-division-of-elections-certifies-2026-election-results/' },
        { label: 'Democracy Docket: Sullivan concedes', url: 'https://www.democracydocket.com/news-alerts/gops-sullivan-concedes-senate-race-after-alaska-certifies-peltolas-win/' },
        { label: 'Alaska Beacon: Peltola elected, the Senate’s 56th Democrat', url: 'https://alaskabeacon.com/2026/11/17/peltola-elected-to-fill-alaska-u-s-senate-seat-becomes-senates-56th-democrat-nationally/' },
        { label: 'Ballotpedia: Alaska Senate election results', url: 'https://ballotpedia.org/United_States_Senate_election_in_Alaska,_2026' },
        { label: 'ICT News: Indigenous representation in Congress inches closer to parity', url: 'https://ictnews.org/politics/election-2026/indigenous-representation-in-congress-inches-closer-to-parity/' },
        { label: 'Alaska Beacon: Justice Department sues to block certification if Peltola wins', url: 'https://alaskabeacon.com/2026/10/23/trump-administration-sues-to-block-alaskas-us-senate-election-result-if-peltola-wins/' },
        { label: 'Yahoo News: Democrats clinch a 56-seat Senate majority', url: 'https://www.yahoo.com/news/politics/article/final-2026-midterm-election-results-democrats-clinch-56-seat-senate-majority-with-peltolas-alaska-win-what-they-can--and-cant--do-next-184618858.html' }
      ] },

    { id: 'pappas', name: 'Chris Pappas', party: 'D', officeType: 'senate', jurisdiction: 'New Hampshire', jurisdictionShort: 'NH', status: 'called', nationalFirst: true,
      background: 'Four-term U.S. Representative for New Hampshire’s 1st District since 2019.',
      firsts: [{ scope: 'national', text: 'First openly gay man elected to the U.S. Senate' }],
      platform: ['Cost of living and the economy', 'Opposition to the Iran war', 'Criticised big business’s influence in Washington'],
      result: 'Beat former Republican Sen. John E. Sununu, 55.9% to 42.1%, 356,425 votes to 268,682, for the seat left open by Jeanne Shaheen’s retirement (CBS projection; later count via Wikipedia). We could not read New Hampshire’s certified return.',
      themes: ['cost'],
      lens: 'Sununu, a former senator from a prominent New Hampshire political family, was considered a strong recruit for a seat Republicans targeted, so the result says as much about the national climate as about Pappas. Precision matters here: Tammy Baldwin of Wisconsin became the first openly gay senator in 2012; Pappas is the first openly gay man.',
      speech: { youtubeId: 'Zq4VEhMyiLA', title: 'Full speech: Chris Pappas projected winner in New Hampshire Senate race', channel: 'NBC News',
        highlights: [{ quote: 'a wake-up call for corporate special interests and billionaires who have been rigging the economy', source: 'https://www.youtube.com/watch?v=Zq4VEhMyiLA&t=121s' },
          { quote: 'it’s nice to know that love and truth prevailed tonight', source: 'https://www.youtube.com/watch?v=Zq4VEhMyiLA&t=451s' }] },
      keywords: ['gay', 'LGBTQ', 'Sununu'],
      sources: [
        { label: 'WPTV: Pappas becomes first openly gay male senator', url: 'https://www.wptv.com/politics/america-votes/chris-pappas-wins-new-hampshire-senate-race-becoming-first-openly-gay-male-senator' },
        { label: 'NHPR: Pappas defeats Sununu', url: 'https://www.nhpr.org/nh-news/2026-11-03/pappas-wins-u-s-senate-race-defeating-sununu-in-marquee-matchup' },
        { label: 'CBS News: New Hampshire Senate projection', url: 'https://cbsnews.com/news/new-hampshire-2026-senate-pappas-sununu' }
      ] },

    { id: 'andrews', name: 'Dr. Annie Andrews', party: 'D', officeType: 'senate', jurisdiction: 'South Carolina', jurisdictionShort: 'SC', status: 'called', nationalFirst: false,
      background: 'Pediatrician; 14 years at MUSC Children’s Hospital; former Moms Demand Action volunteer.',
      firsts: [
        { scope: 'state', text: 'First woman elected to the U.S. Senate from South Carolina' },
        { scope: 'state', text: 'First Democrat elected to the Senate from South Carolina since Fritz Hollings in 1998' }
      ],
      platform: ['Lower housing, child care, energy and grocery costs', 'Health care access', 'End tax breaks for the wealthy; raise wages', 'Gun violence prevention (Everytown-endorsed)'],
      result: 'Beat appointed Sen. Darline Graham, 51.1% to 46.6% (AP call, 10:39 p.m. EST). South Carolina’s State Election Commission has certified the result; we could not read its certified figures.',
      themes: ['health', 'cost', 'oligarchy'],
      lens: 'Sen. Lindsey Graham died in July 2026. Gov. Henry McMaster, not the president, appointed his sister Darline Graham; Trump approved of the pick, backed her in the special primary, and rallied for her. In the AP Voter Poll about 6 in 10 South Carolina voters said she lacked the experience to serve. NPR’s analysis credits Trump’s record-low approval, driven by the Iran war, tariffs and energy prices, more than any single state factor.',
      speech: { youtubeId: 'UKe4TxEoTzk', title: '‘I think we just made some history’: Democrat Annie Andrews’ full victory speech for US Senate in SC', channel: 'WCNC',
        highlights: [{ quote: 'in a politics dominated by billionaires and special interest groups', source: 'https://www.news5cleveland.com/politics/america-votes/democrat-annie-andrews-notches-upset-win-in-south-carolina-senate-race' }] },
      keywords: ['doctor', 'pediatrician', 'woman', 'gun', 'Graham'],
      sources: [
        { label: 'WBTV/AP: Andrews wins, AP projects', url: 'https://www.wbtv.com/2026/11/04/democrat-annie-andrews-wins-us-senate-seat-south-carolina-ap-projects/' },
        { label: 'HPPR/NPR: McMaster appoints Graham’s sister', url: 'https://www.hppr.org/2026-07-14/south-carolinas-governor-appoints-lindsey-grahams-sister-to-serve-out-his-term' },
        { label: 'WUNC/NPR: Andrews wins in major upset', url: 'https://www.wunc.org/2026-11-03/democrat-annie-andrews-wins-south-carolina-senate-race-in-major-upset' },
        { label: 'WLOS: First Democrat since 1998', url: 'https://wlos.com/news/local/south-carolina-elects-democrat-annie-andrews-to-us-senate-first-since-1998-wciv-abc-news-4-election-day-polls-donald-trump-senate-house-election-results-washington-dc' },
        { label: 'Everytown endorsement', url: 'https://www.everytown.org/press/everytown-for-gun-safety-action-fund-endorses-former-moms-demand-action-volunteer-dr-annie-andrews-for-u-s-senate-in-south-carolina/' }
      ] },

    { id: 'talarico', name: 'James Talarico', party: 'D', officeType: 'senate', jurisdiction: 'Texas', jurisdictionShort: 'TX', status: 'called', nationalFirst: false,
      background: 'Texas state representative and former public school teacher; won the March Democratic primary over Rep. Jasmine Crockett.',
      firsts: [{ scope: 'state', text: 'First Democrat elected to the U.S. Senate from Texas since 1988' }],
      platform: ['Stronger data center regulation, including closed-loop water systems', 'Make billionaires pay their fair share; named Texas oil billionaires as top Republican donors', 'Framed the race as the people against a “corrupt system”'],
      result: 'Beat Republican Ken Paxton, who had ousted Sen. John Cornyn in the May runoff, 55.1% to 42.9%, 5,469,631 votes to 4,264,317 in the certified count (AP call, 10:03 p.m. CT; certified December 8). A risk-limiting audit, Texas’s first for a statewide race, confirmed the result.',
      themes: ['oligarchy', 'corruption', 'tech'],
      lens: 'In his victory speech Talarico said the central divide in American life is not left versus right but “top versus bottom,” and blamed billionaires who own social media, cable news and politicians for keeping Americans angry at each other. Texas Republicans nominated Paxton over the incumbent, and in the AP Voter Poll about two-thirds of Texas voters said Paxton lacked the character to serve. That makes this a case where the opposition’s nominee may matter as much as the winner’s coalition. Talarico won Corpus Christi by 12 points, where the reservoir had fallen to 8% of capacity earlier in the year.',
      speech: { youtubeId: 'ezPKVpfjMGE', title: 'James Talarico Delivers Election Night Victory Speech', channel: 'James Talarico',
        highlights: [{ quote: 'It is top versus bottom.', source: 'https://www.youtube.com/watch?v=ezPKVpfjMGE&t=920s' },
          { quote: 'We will not be conquered.', source: 'https://www.youtube.com/watch?v=ezPKVpfjMGE&t=981s' },
          { quote: 'Texas, it’s time to start flipping tables.', source: 'https://www.youtube.com/watch?v=ezPKVpfjMGE&t=1440s' }] },
      keywords: ['Paxton', 'teacher', 'water', 'Corpus Christi'],
      sources: [
        { label: 'KPRC: Texas Senate results', url: 'https://www.click2houston.com/decision-2026/2026/11/02/texas-us-senate-election-results-ken-paxton-vs-james-talarico/' },
        { label: 'KSAT: Talarico’s victory speech, “top versus bottom”', url: 'https://www.ksat.com/news/local/2026/11/04/full-speech-talarico-vows-a-politics-of-love-in-speech-after-historic-senate-win/' },
        { label: 'CBS News: Paxton defeats Cornyn in runoff', url: 'https://www.cbsnews.com/news/texas-senate-gop-runoff-results-paxton-cornyn-trump-talarico/' },
        { label: 'Al Jazeera: Data centres and the midterms', url: 'https://www.aljazeera.com/economy/2026/11/7/how-the-us-midterm-elections-reflected-resistance-to-data-centres' },
        { label: 'San Antonio Current: Talarico on billionaires', url: 'https://www.sacurrent.com/?p=403518' },
        { label: 'FOX 5: Talarico’s primary speech on a “corrupt system”', url: 'https://www.fox5dc.com/election/james-talarico-warns-billionaires-senate-primary-victory-speech' },
        { label: 'PBS/AP Voter Poll: How Republicans lost', url: 'https://www.pbs.org/newshour/politics/how-trump-and-republicans-lost-the-2026-midterm-elections-according-to-ap-voter-poll' }
      ] },


    /* ---------------- WAVE-MAKERS (no identity-first claim; profiled for how the wave was built) ---------------- */
    { id: 'ossoff', name: 'Jon Ossoff', party: 'D', officeType: 'senate', jurisdiction: 'Georgia', jurisdictionShort: 'GA', status: 'called', nationalFirst: false, wave: true,
      background: 'U.S. Senator since 2021; former investigative documentary producer on corruption and war crimes; mentored by Rep. John Lewis. Age 39.',
      firsts: [
        { scope: 'milestone', text: 'Re-elected as the only Senate Democrat on the ballot in a state Trump carried in 2024' },
        { scope: 'state', text: 'Georgia’s first Jewish senator (elected 2021)' }
      ],
      platform: ['Ban members of Congress from trading individual stocks', 'Constitutional amendment to limit corporate money in campaigns', 'Repeal tariffs raising costs for Georgia families', 'Lower costs and protect health coverage; continue oversight of abuses of power'],
      result: 'Beat Trump-endorsed Rep. Mike Collins, 59.0% to 41.0% (AP call, 7:55 p.m. EST). Georgia certified its results on November 20. Began the cycle as Republicans’ top target; outraised Collins more than 10 to 1.',
      themes: ['corruption', 'oligarchy', 'cost', 'health'],
      lens: 'Ossoff ran the purest anti-corruption campaign of the cycle, built on the president’s and his family’s rising wealth, and his aggressive style became a model other Democrats copied. He claimed a coalition including “an ever-growing number of Republicans.” The critical lens cuts both ways: his opponent accused him of folding on a stock-trading bill, a charge the AJC called complicated, and The Free Press noted he attacks billionaire influence while raising large sums himself.',
      speech: { youtubeId: 'fsoikoGhJW0', title: 'Election Night with Jon Ossoff, 11.03.2026, Georgia', channel: 'Jon Ossoff',
        highlights: [{ quote: 'the American people have rebuked the depravity, corruption, and incompetence of the failed lame duck President Donald J. Trump.', source: 'https://www.youtube.com/watch?v=fsoikoGhJW0&t=162s' }] },
      keywords: ['corruption', 'stock trading', 'Jewish', 'Collins'],
      sources: [
        { label: 'OPB/AP: Ossoff wins re-election', url: 'https://www.opb.org/article/2026/11/03/georgia-sen-jon-ossoff-wins-reelection-defeating-rep-mike-collins-to-hold-a-key-democratic-seat/' },
        { label: 'WSB-TV: Ossoff’s anti-corruption campaign', url: 'https://www.wsbtv.com/news/local/atlanta/georgia-election-2026-jon-ossoff-wins-reelection-hold-senate-seat/HQ4YM7U3V5GURNJ7SEZOYEUTZM/?outputType=amp' },
        { label: 'AJC: Ossoff and the stock trading fight', url: 'https://www.ajc.com/politics/2026/10/why-did-ossoff-oppose-a-congressional-stock-trading-ban-its-complicated/' },
        { label: 'Atlanta News First: Ossoff and Collins lay out visions', url: 'https://www.atlantanewsfirst.com/2026/10/28/georgias-us-senate-showdown-ossoff-collins-lay-out-visions-2026/?outputType=amp' },
        { label: 'The Free Press: Democrats who attack billionaires but take their money', url: 'https://www.thefp.com/p/the-democrats-who-attack-billionaires-but-take-their-money' }
      ] },

    { id: 'hamilton', name: 'Rev. Adam Hamilton', party: 'D', officeType: 'senate', jurisdiction: 'Kansas', jurisdictionShort: 'KS', status: 'called', nationalFirst: false, wave: true,
      background: 'Minister of the largest Methodist congregation in the U.S.; never held office; registered Republican until earlier in 2026. Age 62.',
      firsts: [{ scope: 'milestone', text: 'First Democrat to win a U.S. Senate seat in Kansas since 1932' }],
      platform: ['High prices from the Iran war and tariffs', 'Health care cuts in the 2025 Republican spending law', 'Ran as a moderate, aiming at Marshall and congressional Republicans more than at Trump'],
      result: 'Unseated Sen. Roger Marshall, 51.2% to 45.8%, 572,401 votes to 512,385; Libertarian David Graham took 3.0%. Kansas certified the result on December 1 after a partial recount requested by Graham added two votes to Hamilton. Trump carried Kansas by 16 points in 2024.',
      themes: ['cost', 'health'],
      lens: 'The clearest case of conservatives switching rather than staying home: a former Republican, endorsed by former Republican Govs. Bill Graves and Mike Hayden, winning a state Trump visited the week before. Marshall’s own record became the issue: his remark that national security was more important than voters’ pocketbooks, and reporting that the physician had sued hundreds of patients over unpaid bills at 18% interest.',
      speech: null,
      keywords: ['pastor', 'Methodist', 'former Republican', 'Kansas', 'rural'],
      sources: [
        { label: 'Kansas Secretary of State: official vote totals', url: 'https://sos.ks.gov/elections/26elec/2026-General-Election-Official-Vote-Totals.pdf' },
        { label: 'NBC News: Hamilton unseats Marshall', url: 'https://www.nbcwashington.com/elections/kansas-senate-race-2026-adam-hamilton-roger-marshall/4176978/?amp=1' },
        { label: 'NBC News: Hamilton’s bipartisan support', url: 'https://www.nbcnewyork.com/elections/kansas-senate-race-2026-adam-hamilton-roger-marshall' },
        { label: 'SBS/NBC: Kansas vote count', url: 'https://news.sbs.co.kr/english/endPagePrintPopup.do?news_id=N1008830306' },
        { label: 'AFP via ARY: Trump rallied in Kansas', url: 'https://arynews.tv/kansas-sends-democrat-to-us-senate-for-first-time-since-1932' }
      ] },

    { id: 'jackson', name: 'Troy Jackson', party: 'D', officeType: 'senate', jurisdiction: 'Maine', jurisdictionShort: 'ME', status: 'called', nationalFirst: false, wave: true,
      background: 'Fifth-generation logger from Aroostook County; former president of the Maine Senate. Became the nominee in July, about 100 days before the election. Age 58.',
      firsts: [{ scope: 'milestone', text: 'First challenger to oust a sitting Maine senator since 1978' }],
      platform: ['Populist, labor-focused message for working-class Mainers', 'Medicare for All', 'Abolish ICE', 'Collins as a “rubber stamp” for Trump on tariffs, the Iran war and the 2025 spending bill'],
      result: 'Defeated five-term Sen. Susan Collins, 379,629 votes to 338,596, about 52.9% to 47.1% (AP call; Maine certified the results on November 23, per Maine Morning Star). Collins conceded early Wednesday.',
      themes: ['oligarchy', 'cost', 'health', 'immigration', 'left'],
      lens: 'Jackson’s politics do not fit a left-right line: he first ran for office as a Republican in 2000, won as an independent in 2002, held conservative positions on abortion as a rural legislator, and now campaigns with Bernie Sanders for Medicare for All. What stayed constant was class. He entered politics after leading a 1998 logger blockade over the hiring of Canadian workers, and he ran against “the billionaire class.”',
      speech: null,
      keywords: ['logger', 'labor', 'union', 'Collins', 'rural', 'billionaire class'],
      sources: [
        { label: 'NBC News: Jackson defeats Collins', url: 'https://www.nbcchicago.com/elections/maine-senate-race-2026-troy-jackson-susan-collins-2/4012117/?amp=1' },
        { label: 'NBC News: Jackson’s political evolution', url: 'https://www.nbcmiami.com/elections/maine-senate-race-2026-troy-jackson-susan-collins-2/3883431/?amp=1' },
        { label: 'FOX 35/AP: Jackson’s 100-day campaign', url: 'https://www.fox35orlando.com/news/troy-jackson-defeats-susan-collins-maine-election-2026' },
        { label: 'WSB-TV: First ousted Maine senator since 1978', url: 'https://www.wsbtv.com/news/trending/election-2026-troy-jackson-topples-longtime-sen-susan-collins-maine/S5YR2UVCCJCBBLA3NXFMVYG44Q/?outputType=amp' }
      ] },

    { id: 'cooper', name: 'Roy Cooper', party: 'D', officeType: 'senate', jurisdiction: 'North Carolina', jurisdictionShort: 'NC', status: 'called', nationalFirst: false, wave: true,
      background: 'Two-term former Governor of North Carolina; ran as a moderate.',
      firsts: [{ scope: 'milestone', text: 'First Democrat elected to the Senate from North Carolina since 2008' }],
      platform: ['End “chaos and corruption in Washington”', 'Make health care, housing and groceries more affordable', 'End the Iran war and “stop the pain at the pump”'],
      result: 'Beat Michael Whatley, former Republican National Committee chair and Trump’s pick, 58.8% to 39.1%, for the seat of retiring Sen. Thom Tillis (NBC projection). North Carolina’s State Board of Elections certified the result on November 24.',
      themes: ['corruption', 'cost', 'health'],
      lens: 'Cooper led throughout the race, and Republicans pulled funding from Whatley. His win shows the anti-corruption frame worked for a mainstream moderate as well as for insurgents: his victory speech opened on corruption before it reached prices or the war.',
      speech: null,
      keywords: ['moderate', 'governor', 'corruption', 'North Carolina'],
      sources: [
        { label: 'Al Jazeera: Cooper flips North Carolina', url: 'https://www.aljazeera.com/news/2026/11/4/democrat-roy-cooper-flips-north-carolina-us-senate-seat' }
      ] },

    { id: 'brown', name: 'Sherrod Brown', party: 'D', officeType: 'senate', jurisdiction: 'Ohio', jurisdictionShort: 'OH', status: 'called', nationalFirst: false, wave: true,
      background: 'Three-term former U.S. Senator who lost in 2024; former top Democrat on the Senate Banking Committee. Age 73.',
      firsts: [{ scope: 'milestone', text: 'Seventh former senator since 1946 to lose a seat and later return' }],
      platform: ['Called Husted “the face of data centers” over rising energy costs', 'Promised to stand up to Big Tech', 'Affordability, the Iran war and health care costs'],
      result: 'Unseated appointed Sen. Jon Husted, about 50% to 45%, a margin of roughly 220,000 to 230,000 votes depending on the count (AP call, 11:10 p.m.). Ohio certified the results on December 4; we could not read the certified figures. A special election: Brown must run again in 2028.',
      themes: ['tech', 'cost'],
      lens: 'The race that made Big Tech a Senate issue. Husted had championed data centers as lieutenant governor, and a leaked Republican memo, which NPR could not confirm, called them the anchor around his neck. The crypto industry spent heavily to stop Brown. Ohio has the fifth-most data centers in the country.',
      speech: null,
      keywords: ['data centers', 'Big Tech', 'crypto', 'Ohio', 'populist'],
      sources: [
        { label: 'WUNC/NPR: Brown wins Ohio', url: 'https://www.wunc.org/2026-11-03/democrat-sherrod-brown-wins-ohio-senate-race' },
        { label: 'Washington Examiner: Brown reclaims seat', url: 'https://www.washingtonexaminer.com/?p=4783122' },
        { label: 'SF Standard: Silicon Valley meets a blue wave', url: 'https://sfstandard.com/2026/11/04/silicon-valley-s-political-spending-spree-meets-blue-wave-data-center-revolt/' },
        { label: 'E&E News: Data centers heat up Ohio Senate race', url: 'https://www.eenews.net/articles/data-centers-heat-up-ohio-senate-race/' }
      ] },

    { id: 'colom', name: 'Scott Colom', party: 'D', officeType: 'senate', jurisdiction: 'Mississippi', jurisdictionShort: 'MS', status: 'called', nationalFirst: false, wave: true,
      background: 'District attorney in northeast Mississippi since 2015 election. In 2023 Sen. Cindy Hyde-Smith blocked his nomination to a federal judgeship by withholding her “blue slip.”',
      firsts: [
        { scope: 'state', text: 'First Black person elected to the U.S. Senate from Mississippi since Reconstruction (Hiram Revels and Blanche Bruce were chosen by the Legislature in 1870 and 1875)' },
        { scope: 'milestone', text: 'First Democrat elected to the Senate from Mississippi since John Stennis in 1982' }
      ],
      platform: ['Higher minimum wage, lower costs and protections for rural hospitals (Axios)', 'Attacked Hyde-Smith’s vote for the 2025 budget law with Medicaid cuts (AP)', 'Cost of living as the centerpiece, under the line “Cindy High-Prices” (NPR)'],
      result: 'Beat Republican Sen. Cindy Hyde-Smith, 49.4% to 48.5%, 480,153 votes to 472,122, a lead of 8,031 votes in the Secretary of State’s official statewide recapitulation; independent Ty Pinkins took about 2%. AP called the race on November 11, and Hyde-Smith conceded.',
      themes: ['health', 'cost'],
      lens: 'Most forecasters had rated the race safely Republican (Mississippi Today). The margin is under one point, about 8,000 votes. Hyde-Smith’s campaign called Colom a stooge of Chuck Schumer and George Soros; Colom had said he did not request the Soros-linked PAC money.',
      speech: null,
      keywords: ['Mississippi', 'Medicaid', 'district attorney', 'cost of living', 'Hyde-Smith'],
      sources: [
        { label: 'Mississippi Secretary of State: statewide recapitulation, official results', url: 'https://www.sos.ms.gov/Content/documents/Elections/results/Statewide%20Recapitulation%20Report2026.pdf' },
        { label: 'WLOX: Secretary of State releases final numbers', url: 'https://www.wlox.com/2026/11/14/ms-secretary-state-releases-final-election-numbers/' },
        { label: 'Mississippi Today: Colom wins', url: 'https://mississippitoday.org/2026/11/11/scott-colom-wins-senate-mississippi-hyde-smith/' },
        { label: 'NPR: Colom wins Mississippi Senate race', url: 'https://www.npr.org/2026/11/11/g-s1-151688/mississippi-senate-race-scott-colom' },
        { label: 'CNBC: Colom wins over Hyde-Smith', url: 'https://www.cnbc.com/2026/11/11/democrat-scott-colom-projected-to-win-mississippi-senate-election-over-incumbent-hyde-smith.html' },
        { label: 'ABC News: Colom flips Mississippi', url: 'https://abcnews.com/Politics/democrat-colom-mississippis-black-senator-100-years-ap/story?id=137984057' },
        { label: 'Axios: Who is Scott Colom', url: 'https://www.axios.com/2026/11/05/scott-colom-democrat-mississippi-senate-race' },
        { label: 'AP via Yahoo: Colom announces Senate run', url: 'https://www.yahoo.com/news/articles/democratic-prosecutor-scott-colom-announces-171701846.html' }
      ] },

    /* ---------------- HOUSE ---------------- */
    { id: 'kiros', name: 'Melat Kiros', party: 'D', officeType: 'house', jurisdiction: 'Colorado · CO-01 (Denver)', jurisdictionShort: 'CO-01', status: 'called', nationalFirst: true,
      background: 'Former lawyer and Ph.D. student; democratic socialist; Ethiopian-born. Age 29.',
      firsts: [
        { scope: 'national', text: 'First Gen Z woman elected to Congress' },
        { scope: 'state', text: 'First Black woman elected to Congress from Colorado' }
      ],
      platform: ['Housing First, federal money for housing construction, and zoning and permitting reform', 'Medicare for All; cancel medical debt', 'Abolish ICE; expand federal child care', 'Refuse corporate PAC and pro-Israel lobby money'],
      result: '78.3% to 13.9% over Republican Christy Peterson (Ballotpedia, Nov. 19; AP call). Colorado certified its results on November 27. Ousted Rep. Diana DeGette, in office since 1997, in the June 30 primary, 48.6% to 44.2%.',
      themes: ['left', 'health', 'immigration', 'cost', 'tech', 'corruption'],
      lens: 'The decisive race was the primary. Late-counted younger voters leaned to Kiros, and some voters cited U.S. support for Israel’s war in Gaza. University of Denver political scientist Seth Masket said DeGette was spending “like she’s in trouble.” In a seat this Democratic the general election is a formality, so a few thousand primary voters chose Denver’s member of Congress.',
      speech: { youtubeId: 'z2eeF9dUctg', title: 'HISTORY MADE! Watch Ethiopian-American Melat Kiros’s Epic Victory Speech!', channel: 'VOEA Amharic',
        highlights: [{ theme: 'Primary night, June 30: “We will not wait!”', source: 'https://www.cpr.org/2026/06/30/colorado-district-1-primary-election-2026-results/' }] },
      keywords: ['Black', 'Gen Z', 'youngest', 'democratic socialist', 'housing', 'Ethiopian'],
      sources: [
        { label: 'KUNC: Kiros wins CO-01', url: 'https://www.kunc.org/news/2026-11-04/democratic-socialist-melat-kiros-wins-colorados-1st-congressional-district' },
        { label: 'NPR via KUNC: First Gen Z woman elected to Congress', url: 'https://www.kunc.org/npr-news/2026-11-03/melat-kiros-becomes-the-first-gen-z-woman-elected-to-congress' },
        { label: 'CPR: Primary results and analysis', url: 'https://www.cpr.org/2026/06/30/colorado-district-1-primary-election-2026-results/' },
        { label: 'Colorado Politics: Candidate positions', url: 'https://www.coloradopolitics.com/2026/10/02/kiros-blau-peterson-congressional-district-1/' }
      ] },

    { id: 'hamawy', name: 'Dr. Adam Hamawy', party: 'D', officeType: 'house', jurisdiction: 'New Jersey · NJ-12', jurisdictionShort: 'NJ-12', status: 'called', nationalFirst: false,
      background: 'Plastic and reconstructive surgeon; former Army combat surgeon in the Iraq war; volunteered at a Gaza hospital in 2024.',
      firsts: [{ scope: 'state', text: 'First Muslim member of Congress from New Jersey' }],
      platform: ['“Healthcare, not bombs”', 'End U.S. military aid to Israel', 'Abolish ICE'],
      result: 'Beat Republican Gregg Mele 70.7% to 27.8%, 171,346 votes to 67,470, for the seat of retiring Rep. Bonnie Watson Coleman (New Jersey’s official certified results, December 2).',
      themes: ['health', 'left', 'immigration'],
      lens: 'Like Kiros, Hamawy’s real test was the June 2 primary in a safely Democratic seat. His campaign tied foreign policy directly to domestic spending. Sanders endorsed him as a Medicare for All supporter, though no source found quotes Hamawy using that phrase himself.',
      speech: { youtubeId: '1tGUD7JciGk', title: 'Adam Hamawy celebrates “historic” victory of US House seat in New Jersey', channel: 'Middle East Eye', highlights: [] },
      keywords: ['Muslim', 'doctor', 'surgeon', 'Gaza', 'veteran'],
      sources: [
        { label: 'New Jersey official certified results, U.S. House', url: 'https://nj.gov/state/elections/assets/pdf/election-results/2026/2026-official-general-results-us-house.pdf' },
        { label: 'The National: Hamawy wins NJ-12', url: 'https://www.thenationalnews.com/news/us/2026/11/04/adam-hamawy-new-jersey-gaza-egypt/' },
        { label: 'Siasat: New Jersey’s first Muslim congressman', url: 'https://www.siasat.com/adam-hamawy-becomes-new-jerseys-first-muslim-congressman-3569418/' },
        { label: 'Nation of Change: “Healthcare, not bombs” primary win', url: 'https://www.nationofchange.org/2026/06/04/gaza-surgeon-wins-new-jersey-house-primary-on-healthcare-not-bombs-campaign/' },
        { label: 'Roll Call: Watson Coleman to retire', url: 'https://rollcall.com/2025/11/10/bonnie-watson-coleman-retire-new-jersey/' }
      ] },

    { id: 'valdez', name: 'Claire Valdez', party: 'D', officeType: 'house', jurisdiction: 'New York · NY-07', jurisdictionShort: 'NY-07', status: 'called', nationalFirst: false,
      background: 'New York State Assembly member; union organizer with UAW Local 2110; citizen of Ysleta del Sur Pueblo and Mexican-American.',
      firsts: [{ scope: 'state', text: 'New York’s first known Indigenous member of Congress' }],
      platform: ['Pass the PRO Act (labor organizing rights)', 'Tenant protections and a public housing option', 'Fully fund and retrofit NYCHA public housing; repeal the Faircloth Amendment', 'Medicare for All'],
      result: 'Beat Republican Melvin Rivera 83.7% to 14.6%, 151,437 votes to 26,452, with all expected votes counted (NBC News Decision Desk). Beat Antonio Reynoso, the retiring Rep. Nydia Velázquez’s preferred successor, by about 20 points in the primary.',
      themes: ['left', 'cost', 'health'],
      lens: 'Valdez was endorsed by NYC Mayor Zohran Mamdani and was part of a citywide sweep by DSA-endorsed candidates. Some summaries call her New York’s first Native American congresswoman; Indian Country Today’s reporting supports the stronger claim that she is the state’s first known Indigenous member of Congress of any gender.',
      speech: null,
      keywords: ['Native American', 'Indigenous', 'labor', 'union', 'Mamdani', 'housing'],
      sources: [
        { label: 'Ballotpedia: NY-07 election 2026', url: 'https://ballotpedia.org/New_York%27s_7th_Congressional_District_election,_2026' },
        { label: 'ICT News: Is another Indigenous woman headed to Congress?', url: 'https://ictnews.org/politics/election-2026/is-another-indigenous-woman-headed-to-congress/' },
        { label: 'Queens Eagle: Valdez on her primary victory', url: 'https://queenseagle.com/all/2026/8/7/not-going-to-compromise-claire-valdez-on-her-primary-victory-and-hopes-for-the-house' },
        { label: 'Ballotpedia: Claire Valdez', url: 'https://ballotpedia.org/Claire_Valdez' }
      ] },

    { id: 'moss', name: 'Jeremy Moss', party: 'D', officeType: 'house', jurisdiction: 'Michigan · MI-11', jurisdictionShort: 'MI-11', status: 'called', nationalFirst: false,
      background: 'Michigan state senator; succeeds Rep. Haley Stevens, who ran for the Senate.',
      firsts: [{ scope: 'state', text: 'Michigan’s first openly LGBTQ+ member of Congress' }],
      platform: ['Support the federal Equality Act; sponsored Michigan’s 2023 civil rights expansion for sexual orientation and gender identity', 'Widen public-records access for government', 'Concern over tariff instability for Michigan manufacturing'],
      result: 'Beat Republican Ethan Baker, 59.5% to 38.1%, for the seat Haley Stevens vacated to run for the Senate (Ballotpedia, Nov. 19). Michigan certified its results on November 23; we could not read the certified figures.',
      themes: ['corruption'],
      lens: 'Moss’s legislative record in Lansing gives a concrete basis for judging him: he led the expansion of the Elliott-Larsen Civil Rights Act and long pushed to open the governor’s office and legislature to Michigan’s FOIA law. That is substantive representation with a paper trail.',
      speech: null,
      keywords: ['gay', 'LGBTQ', 'FOIA', 'Oakland County'],
      sources: [
        { label: 'Advocate: Moss elected to Congress', url: 'https://www.advocate.com/politics/election/jeremy-moss-michigan-elected-congress' },
        { label: 'WXYZ: MI-11 results', url: 'https://www.wxyz.com/news/national-politics/america-votes/democrat-jeremy-moss-wins-election-in-michigans-11th-congressional-district' },
        { label: 'Michigan Advance: Moss announces candidacy (2025)', url: 'https://michiganadvance.com/2025/05/08/jeremy-moss-announces-candidacy-for-congress-says-democrats-need-a-bold-voice-in-trump-era/' }
      ] },

    { id: 'powell', name: 'Denise Powell', party: 'D', officeType: 'house', jurisdiction: 'Nebraska · NE-02 (Omaha)', jurisdictionShort: 'NE-02', status: 'called', nationalFirst: false,
      background: 'Small business owner and former corporate executive; daughter of Cuban and Chilean immigrants.',
      firsts: [{ scope: 'state', text: 'Nebraska’s first Latina member of Congress' }],
      platform: ['End tariffs to lower everyday costs', 'Medicare-like public option and a $35 insulin cap', 'Restore a $3,600 Child Tax Credit and make it permanent', 'Path to citizenship for long-term immigrants'],
      result: 'Flipped the seat 56.8% to 40.6%, 147,699 votes to 105,417, over Republican Omaha councilman Brinker Harding after Rep. Don Bacon retired (AP call 11:57 p.m.; Nebraska certified the results on December 1).',
      themes: ['cost', 'health', 'immigration'],
      lens: 'NE-02 is a genuine swing district that elected a moderate Republican for a decade. Bacon’s retirement removed the incumbency advantage, and a 16-point Democratic margin in an open seat is one of the clearer measures of the wave.',
      speech: { youtubeId: '4iNIoBXcFrw', title: 'Denise Powell makes history in Nebraska Dist. 2 race', channel: 'First Alert 6', highlights: [] },
      keywords: ['Hispanic', 'Latina', 'Omaha', 'swing district'],
      sources: [
        { label: 'Washington Examiner: Powell flips NE-02', url: 'https://www.washingtonexaminer.com/?p=4776536' },
        { label: 'NBC Palm Springs: Latino representation in Nebraska (Oct 2026)', url: 'https://www.nbcpalmsprings.com/ca-us-and-world/2026/10/14/linmanuel-miranda-hits-campaign-trail-in-nebraska-to-boost-latino-representation' },
        { label: 'Powell campaign: Economy', url: 'https://deniseforcongress.org/working-to-strengthen-our-local-and-national-economy/' }
      ] },

    { id: 'benitez-thompson', name: 'Teresa Benitez-Thompson', party: 'D', officeType: 'house', jurisdiction: 'Nevada · NV-02 (Reno)', jurisdictionShort: 'NV-02', status: 'called', nationalFirst: false,
      background: 'Former three-term Nevada Assembly Majority Leader; licensed social worker.',
      firsts: [{ scope: 'state', text: 'First Democrat ever to win Nevada’s 2nd District' }],
      platform: ['Restore federal grant funding cut by the administration', 'Defend the Medicaid expansion', 'Affordability and anti-corruption'],
      result: 'Beat Trump-endorsed Republican David Flippo, 50.2% to 44.3%, 161,066 votes to 142,170, for the seat left open when Rep. Mark Amodei retired in February; Lynn Chapman of the Independent American Party took 5.5% (figures from The Nevada Independent).',
      themes: ['health', 'cost', 'corruption'],
      lens: 'No Democrat had ever won this district, which makes it one of the larger partisan reversals among the profiles here. Reporting points to the national wave, a contested Republican primary in which Flippo beat Amodei’s preferred successor, and criticism of Flippo over his recent move to Reno and a missing financial disclosure. She campaigned even in the district’s most conservative counties.',
      speech: null,
      keywords: ['Hispanic', 'Reno', 'social worker'],
      sources: [
        { label: 'Nevada Independent: Benitez-Thompson flips NV-02', url: 'https://thenevadaindependent.com/article/teresa-benitez-thompson-flips-northern-nevada-house-seat-for-first-time-in-blue-wave/' },
        { label: 'Nevada Independent (Spanish): analysis', url: 'https://thenevadaindependent.com/article/teresa-benitez-thompson-consigue-para-democratas-escano-del-norte-de-nevada-por-primera-vez-durante-ola-azul/' },
        { label: 'Fallon Post: Her platform', url: 'https://www.thefallonpost.org/article/9149,democrat-benitez-thompson-sees-her-shot-in-nevada-s-2nd-u-s-house-district-race-and-takes-it' }
      ] },

    { id: 'laubacher', name: 'Rear Adm. Eileen Laubacher (Ret.)', party: 'D', officeType: 'house', jurisdiction: 'Colorado · CO-04', jurisdictionShort: 'CO-04', status: 'called', nationalFirst: false,
      background: 'Retired Navy rear admiral; Naval Academy class of 1990. Intelligence officer; defense attaché in New Delhi, 2019–2022; senior director for South Asia on the National Security Council, 2022–2024. Campaign says she retired from the Navy in October 2024 after 34 years of service.',
      firsts: [],
      platform: ['Campaign describes its goal as “service before self”, and as serious, honest representation of constituents’ concerns', 'Government that delivers for residents rather than “corporate donors and billionaires”'],
      result: 'Beat Republican incumbent Lauren Boebert, 48.8% to 47.9%; Libertarian Douglas Mangeris took about 3.3%. AP called the race on November 13 with 99% of estimated votes counted (187,518 to 184,066 at that point), and Colorado certified its results on November 27. The margin was outside Colorado’s automatic recount range.',
      themes: ['oligarchy'],
      speech: null,
      keywords: ['Navy', 'admiral', 'intelligence', 'veteran', 'Naval Academy', 'Boebert'],
      sources: [
        { label: 'Navy.mil: Rear Adm. Eileen Laubacher biography', url: 'https://www.navy.mil/Leadership/Flag-Officer-Biographies/Search/Article/2236454/rear-admiral-eileen-laubacher/' },
        { label: 'Eileen for Colorado: About', url: 'https://www.eileenforcolorado.com/about' },
        { label: 'Wikipedia: Eileen Laubacher', url: 'https://en.wikipedia.org/wiki/Eileen_Laubacher' },
        { label: 'NYT: Laubacher defeats Boebert (Nov. 13, 2026)', url: 'https://www.nytimes.com/2026/11/13/us/elections/eileen-laubacher-defeated-lauren-boebert.html' }
      ] },

    /* ---------------- MUNICIPAL ---------------- */
    { id: 'raman', name: 'Nithya Raman', party: 'N', officeType: 'municipal', jurisdiction: 'Los Angeles', jurisdictionShort: 'LA', status: 'called', nationalFirst: false,
      background: 'Los Angeles City Councilmember and urban planner; member of the Democratic Socialists of America. The mayoral race is officially nonpartisan.',
      firsts: [{ scope: 'state', text: 'Defeated a sitting LA mayor for the first time since 2005' }],
      platform: ['Cut homeless encampments at least in half by 2028 with street medical teams and housing', 'Replace the police chief', 'Fix basic services: potholes, sidewalks, streetlights'],
      result: 'Defeated Mayor Karen Bass, 54.9% to 45.1%, 617,168 votes to 506,099 in the full count (NBC News Decision Desk; the earlier 52.1% figure was a partial count). NBC projected the race on November 5 and Bass conceded. Bass led the June primary 34% to 29%.',
      themes: ['cost', 'left', 'process'],
      lens: 'LAist’s reporting credits Bass’s falling popularity after the Palisades Fire, which began while she was abroad, rising homelessness, younger voters, a field operation of 11,000 volunteers, and labor backing, plus more than $8.5 million from one outside donor. Bass had the endorsements of Newsom, Harris and Pelosi. It is a case study in incumbency becoming a liability.',
      speech: { youtubeId: 'vquC7apsR90', title: '“An Immigrant as Your Mayor!” Nithya Raman Gets Emotional After Historic LA Win | WORLD NEWS | US', channel: 'The Financial Express',
        highlights: [{ quote: 'I’m an immigrant to this country.', source: 'https://www.youtube.com/watch?v=vquC7apsR90&t=215s' }] },
      keywords: ['mayor', 'housing', 'homelessness', 'DSA', 'Palisades'],
      sources: [
        { label: 'LAist: Raman defeats Bass', url: 'https://laist.com/news/politics/raman-defeats-bass-in-race-for-la-mayor-ushering-in-new-era-of-progressive-politics' },
        { label: 'NBC LA: Mayoral results', url: 'https://www.nbclosangeles.com/elections/los-angeles-mayor-election-results-bass-raman/3965846/' },
        { label: 'AP via Your Valley: Raman ousts Bass', url: 'https://www.yourvalley.net/stories/los-angeles-city-council-member-nithya-raman-ousts-embattled-mayor-karen-bass,738182' }
      ] },

    { id: 'lewis-george', name: 'Janeese Lewis George', party: 'D', officeType: 'municipal', jurisdiction: 'Washington, D.C.', jurisdictionShort: 'DC', status: 'called', nationalFirst: false,
      background: 'D.C. Councilmember for Ward 4.',
      firsts: [
        { scope: 'state', text: 'First D.C. mayor elected under ranked choice voting (Initiative 83)' },
        { scope: 'state', text: 'First D.C. mayor associated with democratic-socialist politics' }
      ],
      platform: ['Universal affordable child care', 'Build 72,000 housing units; lower utility costs', 'New police chief and rebuilt community trust', 'End local police coordination with ICE'],
      result: 'Won a majority of first choices in the seven-way June 16 primary, so no ranked-choice rounds were needed (IVN). AP projected her November win; she took 85.9% (126,932 votes) in the general election against independent Rhonda Hamilton (Ballotpedia, Nov. 19).',
      themes: ['process', 'left', 'cost', 'immigration'],
      lens: 'One tempting reading is that ranked choice helped a consensus candidate win a fractured field. Reporting shows she cleared 50% of first choices, so the new system did not change the outcome. That is a useful reminder that a new voting rule existing is not evidence it decided a race.',
      speech: null,
      keywords: ['mayor', 'ranked choice', 'RCV', 'Black', 'woman', 'DC'],
      sources: [
        { label: 'FOX 5 DC: Lewis George elected mayor', url: 'https://www.fox5dc.com/news/janeese-lewis-george-elected-dc-mayor-citys-first-democratic-socialist-leader-ap' },
        { label: 'IVN: D.C.’s first ranked choice election', url: 'https://ivn.us/dcs-first-ranked-choice-election-just-exposed-how-many-votes-the-old-system-left-behind' },
        { label: 'theGrio: Lewis George wins', url: 'https://thegrio.com/2026/11/04/janeese-lewis-george-wins-dc-mayor-race/' },
        { label: 'PBS: Primary win', url: 'https://www.pbs.org/newshour/politics/janeese-lewis-george-wins-the-democratic-primary-for-mayor-of-washington-d-c' }
      ] }
  ];

  /* ---------------- Claim checks ----------------
     Statements about the 2026 results and local government that are easy to get wrong.
     status: holds | qualified (partly right; the accurate version is stated) | wrong | open (no source found) */
  M.ledger = [
    { group: "firsts", status: "holds", claim: "Keisha Lance Bottoms is the first Black woman governor in U.S. history", finding: "First Black woman elected governor; also Georgia’s first Black and first woman governor.", source: "https://www.wtoc.com/2026/11/04/keisha-lance-bottoms-makes-history-nations-first-black-female-governor/" },
    { group: "firsts", status: "qualified", claim: "Bottoms was a Biden administration “senior adviser”", finding: "Her title was director of public engagement (2022–23).", source: "https://www.wtoc.com/2026/11/04/keisha-lance-bottoms-makes-history-nations-first-black-female-governor/" },
    { group: "platforms", status: "open", claim: "Bottoms’ speech focused on homeowner property-tax relief", finding: "Reported platform was Medicaid expansion, school funding, dropping the grocery tax and a data center moratorium.", source: "https://www.wfae.org/united-states-world/2026-11-03/georgia-elects-the-nations-first-black-female-governor" },
    { group: "platforms", status: "open", claim: "Bottoms won by pairing suburban Atlanta turnout with rural Black mobilization", finding: "Only analysis found credits Fulton County and metro Atlanta turnout; no exit data on rural turnout.", source: "https://www.fox5atlanta.com/news/map-fulton-county-election-results-how-your-neighbors-voted-nt-ap" },
    { group: "firsts", status: "qualified", claim: "Gina Hinojosa is Texas’s first Hispanic governor", finding: "Sources say first Latina governor; no source addresses earlier Hispanic men.", source: "https://www.ksat.com/news/texas/2026/11/04/democrat-gina-hinojosa-topples-greg-abbott-to-become-first-latina-governor-of-texas/" },
    { group: "platforms", status: "qualified", claim: "Hinojosa pledged utility and water caps on AI data centers", finding: "She pledged to force lawmakers to regulate data centers and to block permits that lack resident input; “caps” not found.", source: "https://abcnews.com/Technology/wireStory/data-centers-beating-midterm-elections-reckoning-ahead-tech-137902293" },
    { group: "firsts", status: "wrong", claim: "Deb Haaland is the nation’s first Native American governor", finding: "Oklahoma has elected two tribal citizens as governor. She is the first Native American woman elected governor.", source: "https://www.wlox.com/2026/11/04/democrat-deb-haaland-become-first-native-american-female-governor-us-history/?outputType=amp" },
    { group: "platforms", status: "qualified", claim: "Haaland emphasized clean energy transition, tribal sovereignty and land conservation", finding: "Platform: universal childcare, a public health option, renewable energy to lower utility costs; she also said oil and gas revenue would fund priorities.", source: "https://debhaaland.com/2026/05/debs-plan-works-for-new-mexicans/" },
    { group: "platforms", status: "holds", claim: "Amy Acton campaigned on a data center moratorium unless operators self-fund utilities", finding: "A conditional moratorium, plus union labor, brownfield siting, NDA bans and incentive clawbacks.", source: "https://signalcleveland.org/amy-acton-ohio-data-center-plan-november-election-2026/" },
    { group: "firsts", status: "holds", claim: "Xavier Becerra is California’s first elected Latino governor", finding: "First elected by voters; Romualdo Pacheco succeeded to the office in 1875.", source: "https://www.ktvu.com/news/xavier-becerra-will-be-californias-next-governor" },
    { group: "results", status: "holds", claim: "Trump won Wisconsin by 0.9% in 2024", finding: "Just over 29,000 votes, under one point; exact percentage not stated in sources retrieved.", source: "https://isthmus.com/news/news/strong-democratic-turnout-drives-decisive-crowley-victory/" },
    { group: "results", status: "wrong", claim: "Aaron Ford won an open seat", finding: "He unseated incumbent Republican Gov. Joe Lombardo.", source: "https://www.nhpr.org/2026-11-04/nevada-attorney-general-aaron-ford-beats-republican-incumbent-for-governor" },
    { group: "results", status: "holds", claim: "Nevada holds the No. 2 slot on the 2028 Democratic primary calendar", finding: "February 1, 2028, after South Carolina; approved by the DNC in August 2026.", source: "https://thenevadaindependent.com/article/nevada-democrats-wont-vote-for-president-first-in-2028-heres-what-it-means" },
    { group: "firsts", status: "holds", claim: "Amy Klobuchar elected Minnesota’s first woman governor", finding: "Beat Lisa Demuth 55.5% to 42.6% (certified November 19).", source: "https://www.valleynewslive.com/2026/11/04/klobuchar-elected-minnesota-governor-first-woman-hold-office/" },
    { group: "firsts", status: "holds", claim: "Abdul El-Sayed is the nation’s first Muslim U.S. senator", finding: "First Muslim elected to the Senate.", source: "https://aa.com.tr/en/world/abdul-el-sayed-becomes-1st-muslim-elected-to-us-senate-in-michigan-win/4110982" },
    { group: "firsts", status: "qualified", claim: "El-Sayed is a physician", finding: "He holds an MD but never did a residency or held a license. PolitiFact: a doctor, not a licensed physician.", source: "https://politifact.com/article/2026/oct/14/abdul-el-sayed-doctor-physician-michigan-senate/" },
    { group: "platforms", status: "open", claim: "El-Sayed championed manufacturing jobs and called out corporate PACs", finding: "Coverage describes opposition to corporate influence generally; manufacturing jobs not found.", source: "https://www.aljazeera.com/amp/news/2026/11/4/call-me-senator-how-abdul-el-sayed-beat-trumps-hate-to-create-history" },
    { group: "firsts", status: "holds", claim: "Peggy Flanagan is the first Native American woman U.S. senator", finding: "First Native American woman elected to the Senate (MPR, CBS).", source: "https://www.mprnews.org/story/2026/11/03/10-things-to-know-about-minnesotas-next-us-senator-peggy-flanagan" },
    { group: "firsts", status: "qualified", claim: "Flanagan is a former lieutenant governor", finding: "She is the sitting lieutenant governor.", source: "https://www.kttc.com/2026/11/04/democrat-peggy-flanagan-wins-election-us-senate-minnesota/?outputType=amp" },
    { group: "firsts", status: "holds", claim: "Chris Pappas is the first openly gay male U.S. senator", finding: "Beat former Sen. John E. Sununu.", source: "https://www.wptv.com/politics/america-votes/chris-pappas-wins-new-hampshire-senate-race-becoming-first-openly-gay-male-senator" },
    { group: "platforms", status: "open", claim: "Pappas campaigned on bipartisanship, LGBTQ+ rights and small business", finding: "Coverage describes a campaign on the economy, the Iran war, and casting Sununu as out of touch.", source: "https://www.nhpr.org/nh-news/2026-11-03/pappas-wins-u-s-senate-race-defeating-sununu-in-marquee-matchup" },
    { group: "results", status: "qualified", claim: "Annie Andrews beat “Trump-appointed” interim Sen. Darline Graham after Lindsey Graham’s death", finding: "Lindsey Graham died July 11, 2026. Gov. Henry McMaster appointed Darline Graham; Trump approved and endorsed her.", source: "https://www.hppr.org/2026-07-14/south-carolinas-governor-appoints-lindsey-grahams-sister-to-serve-out-his-term" },
    { group: "results", status: "qualified", claim: "Andrews flipped a seat held by the GOP for nearly 30 years", finding: "She is the first Democrat elected to the Senate from South Carolina since 1998; the seat itself had been Republican far longer.", source: "https://wlos.com/news/local/south-carolina-elects-democrat-annie-andrews-to-us-senate-first-since-1998-wciv-abc-news-4-election-day-polls-donald-trump-senate-house-election-results-washington-dc" },
    { group: "results", status: "wrong", claim: "James Talarico defeated John Cornyn", finding: "Ken Paxton ousted Cornyn in the May runoff; Talarico beat Paxton.", source: "https://www.cbsnews.com/news/texas-senate-gop-runoff-results-paxton-cornyn-trump-talarico/" },
    { group: "firsts", status: "qualified", claim: "Talarico is the first Democratic senator from Texas since 1993", finding: "First Democrat elected to the Senate from Texas since 1988.", source: "https://san.com/cc/james-talarico-defeats-ken-paxton-flips-texas-senate-seat-for-first-time-since-1988/" },
    { group: "firsts", status: "open", claim: "Jon Ossoff is the first Jewish senator from Georgia to win re-election", finding: "No source states the re-election claim. Confirmed instead: he was Georgia’s first Jewish senator when elected in 2021, and won re-election over Rep. Mike Collins on an anti-corruption campaign.", source: "https://www.atlantanewsfirst.com/2026/10/28/georgias-us-senate-showdown-ossoff-collins-lay-out-visions-2026/?outputType=amp" },
    { group: "firsts", status: "qualified", claim: "Melat Kiros is Colorado’s first Black woman in Congress and among the youngest members", finding: "First Black Colorado woman elected to Congress is confirmed; the verifiable age claim is “first Gen Z woman elected to Congress.”", source: "https://www.kunc.org/npr-news/2026-11-03/melat-kiros-becomes-the-first-gen-z-woman-elected-to-congress" },
    { group: "platforms", status: "qualified", claim: "Kiros is an attorney campaigning on affordable housing guarantees", finding: "A former lawyer and Ph.D. student; housing plank is Housing First, federal construction money, and zoning reform.", source: "https://www.coloradopolitics.com/2026/10/02/kiros-blau-peterson-congressional-district-1/" },
    { group: "firsts", status: "qualified", claim: "Adam Hamawy is a retired U.S. Army combat surgeon", finding: "Described as a former Army combat surgeon who served in Iraq; formal retirement not established.", source: "https://www.thenationalnews.com/news/us/2026/11/04/adam-hamawy-new-jersey-gaza-egypt/" },
    { group: "firsts", status: "holds", claim: "Claire Valdez is New York’s first female Native American representative", finding: "Stronger: New York’s first known Indigenous member of Congress of any gender.", source: "https://ictnews.org/politics/election-2026/is-another-indigenous-woman-headed-to-congress/" },
    { group: "platforms", status: "open", claim: "Jeremy Moss campaigned on automotive clean-tech investment", finding: "Documented record is civil rights expansion and public-records access.", source: "https://www.advocate.com/politics/election/jeremy-moss-michigan-elected-congress" },
    { group: "firsts", status: "holds", claim: "Denise Powell is Nebraska’s first Hispanic member of Congress", finding: "Reported before the election as set to be Nebraska’s first Latino member; she won.", source: "https://www.nbcpalmsprings.com/ca-us-and-world/2026/10/14/linmanuel-miranda-hits-campaign-trail-in-nebraska-to-boost-latino-representation" },
    { group: "results", status: "qualified", claim: "Teresa Benitez-Thompson won NV-02, held by Mark Amodei", finding: "Amodei retired in February; she beat David Flippo and is the first Democrat ever to win the district.", source: "https://thenevadaindependent.com/article/teresa-benitez-thompson-flips-northern-nevada-house-seat-for-first-time-in-blue-wave/" },
    { group: "results", status: "qualified", claim: "Janeese Lewis George won a fractured field through ranked-choice transfers", finding: "She won a majority of first choices; no ranked-choice rounds were needed.", source: "https://ivn.us/dcs-first-ranked-choice-election-just-exposed-how-many-votes-the-old-system-left-behind" },
    { group: "results", status: "wrong", claim: "Boca Raton: Andy Thomson defeated Scott Singer on Nov. 3", finding: "The election was March 10. Singer was term-limited; Thomson beat Mike Liebelson by five votes.", source: "https://www.wlrn.org/light/government-politics/2026-03-16/mayor-boca-raton-recount-andy-thomson" },
    { group: "results", status: "qualified", claim: "Fargo and Waukesha mayoral elections were held Nov. 3", finding: "Fargo voted June 9; Waukesha voted April 7.", source: "https://kfgo.com/2026/06/10/josh-boschee-elected-mayor-of-fargo/" },
    { group: "results", status: "qualified", claim: "Irving’s Albert Zapanta is “Unaffiliated”; Chandler’s Matt Orlando is a Democrat", finding: "Both races are officially nonpartisan; party labels not on the ballot.", source: "https://ballotpedia.org/Mayoral_election_in_Irving,_Texas_(2026)" },
    { group: "local", status: "open", claim: "Council-manager is used by 54% of cities over 10,000 and 59% over 100,000", finding: "No ICMA source found for these figures. ICMA 2018: 40.0% of municipalities over 2,500.", source: "https://icma.org/sites/default/files/Survey%20Research%20Snapshot_MFOG.pdf" },
    { group: "local", status: "qualified", claim: "Council-manager cities are nearly 10% more efficient", finding: "Traces to a 2011 IBM benchmarking study of 100 cities; association, not proven cause.", source: "https://icma.org/blog-posts/professional-management-drives-localgov-efficiency-effectiveness" },
    { group: "local", status: "qualified", claim: "More than 38,000 special districts", finding: "39,555 in 2022; 40,199 in the 2025 update. 38,542 was the 2017 count.", source: "https://www.census.gov/library/stories/2023/08/2022-census-of-governments.html" },
    { group: "local", status: "qualified", claim: "Most independent special districts have five-member boards", finding: "From a 2009–10 Sacramento County grand jury survey of 31 districts; not a national figure.", source: "https://www.sacgrandjury.org/docs/reports/09-10/report-5-survey-independent-special-districts.pdf" },
    { group: "local", status: "qualified", claim: "Missoula County canceled the Irrigation, Rural Fire and Turah Meadows elections and appointed unopposed incumbents", finding: "Irrigation District candidates were elected by acclamation; Rural Fire and Turah Meadows had no filers, so seats went to appointment.", source: "https://www.missoulacounty.gov/news/commissioners-cancel-some-special-district-elections-elect-unopposed-candidates-by-acclamation/" },
    { group: "money", status: "qualified", claim: "80% of people in jail are eligible to vote", finding: "About 78% were unconvicted in 2024. Unconvicted is not the same as eligible.", source: "https://www.prisonpolicy.org/reports/pie2026.html" },
    { group: "money", status: "open", claim: "Jail voter turnout is under 2% nationwide", finding: "No national figure exists. Massachusetts: 1% in the 2024 primary, 5% in the general.", source: "https://campaignlegal.org/index%2ephp/press-releases/court-ordered-report-reveals-low-voting-rates-jails-highlights-need-more-voter" },
    { group: "results", status: "holds", claim: "In July 2026 Trump dismissed EAC commissioners Hicks and Hovland; McCormick resigned", finding: "July 9, 2026. The commission has had no commissioners and no quorum since.", source: "https://www.votebeat.org/national/2026/07/09/trump-fires-election-assistance-commission-members-hicks-hovland-mccormick/" },
    { group: "money", status: "qualified", claim: "RCV results: Longmont 56.1%, Irvine 51.6%, Honolulu 40.6%, Alaska 51.9% keep", finding: "Longmont about 56%; Irvine passing at about 52.7% with ballots still being counted; Honolulu 40.6% includes blanks (44.6% of votes cast); Alaska’s repeal measure failed by about seven points. Alaska certified on November 23 and California on December 11; the final Irvine and Alaska percentages were not rechecked.", source: "https://fairvote.org/longmont-co-votes-to-adopt-ranked-choice-voting/" },
    { group: "money", status: "qualified", claim: "80% of RCV jurisdictions post results within 24 hours", finding: "79% (31 of 39), per FairVote.", source: "https://fairvote.org/79-of-jurisdictions-release-rcv-results-within-24-hours/" },
    { group: "money", status: "qualified", claim: "Independent spending in congressional races exceeded $1 billion", finding: "True but understated: five groups alone passed $1 billion by late October.", source: "https://en.yenisafak.com/world/dark-money-super-pacs-pour-1b-into-us-midterm-races-3724861" },
    { group: "money", status: "qualified", claim: "Princeton’s Bridging Divides Initiative tracked threats against election workers", finding: "BDI surveys local elected officials. The Brennan Center’s 2026 survey of election officials found 32% had faced threats, harassment or abuse.", source: "https://www.brennancenter.org/media/15483/download/2026_local_election_officials_final_0.pdf?inline=1" },
    { group: "results", status: "holds", claim: "The 2026 Iran war drove fuel prices", finding: "U.S. strikes began February 28, 2026; gas averaged $4.15 on Election Day, the highest on any Election Day.", source: "https://fortune.com/2026/11/06/gas-prices-midterm-election-iran-war-incumbents" },
    { group: "results", status: "wrong", claim: "All nine Senate seats that flipped were in states Trump won in 2024", finding: "Eight of the nine were. Maine flipped and Harris carried it in 2024.", source: "https://en.wikipedia.org/wiki/2026_United_States_Senate_elections" },
    { group: "results", status: "open", claim: "Immigration enforcement was the issue that decided the House vote", finding: "One post-election model found it pushed voters in both directions and netted about zero (R+0.1, not significant); corruption (D+6.9) and the Iran war (D+3.2) were the measurable effects.", source: "https://americancompass.org/post-midterm-survey/" },
    { group: "results", status: "holds", claim: "Democrats won the House popular vote by about 13 to 14 points, the biggest midterm margin since 1974", finding: "With 99.5% of votes counted (December 5), the Cook Political Report tally is 56.3% to 42.1%, a margin of about 14 points (reported via Wikipedia and MS NOW); several outlets call it the largest midterm margin since 1974. Brookings had reported 13 points from an earlier count. Not yet a certified national total.", source: "https://www.cfr.org/articles/2026-election-by-the-numbers" },
    { group: "money", status: "qualified", claim: "Political advertising reached $12 billion according to AdImpact", finding: "AdImpact projects $11.6 billion for 2025 to 2026, above $11.2 billion in 2024; no $12 billion figure was found on its pages.", source: "https://adimpact.com/political-projections-26-updated" },
    { group: "results", status: "open", claim: "Of 164 statewide ballot measures, 53 were citizen initiatives and 111 legislative referrals", finding: "Ballotpedia confirms 164 measures in 40 states but not that split; 53 and 108 are long-run averages for even-numbered years.", source: "https://ballotpedia.org/2026_ballot_measures" },
    { group: "results", status: "qualified", claim: "Democrats now hold 20 state trifectas and Republicans 16", finding: "That was a November 12 snapshot. On November 19 Ballotpedia lists 16 Democratic and 23 Republican today, and says Democrats gain six and Republicans lose five after the 2026 elections (North Carolina undetermined). North Carolina certified on November 24, with a state House recount still open then; the trifecta count was not rechecked after certification.", source: "https://ballotpedia.org/State_government_trifectas" },
    { group: "results", status: "open", claim: "The Callais ruling caused Black turnout in Georgia to surge", finding: "Georgia’s white-Black turnout gap was the lowest of any midterm in 20 years (preliminary voter file); the analysis does not establish a cause. Georgia certified on November 20; we did not find an updated analysis.", source: "https://www.brennancenter.org/our-work/analysis-opinion/surprising-turnout-rates-2026-midterms" },
    { group: "local", status: "holds", claim: "Voters favored limiting data centers in nearly every local ballot measure decided so far", finding: "52 of 53 decided local measures (Ballotpedia); earlier trackers reported 44 of 45 and 40 of 41. These are mid-November counts; the final tally was not rechecked.", source: "https://ballotpedia.org/Data_center-related_ballot_measures,_2026" },
    { group: "money", status: "qualified", claim: "Four constitutional amendments to overturn Citizens United are pending in Congress", finding: "Five are: H.J.Res. 54, 119, 121, 122 and 191 (the last introduced by a Republican in June 2026), plus Senate companion S.J.Res. 43. None has moved since referral to committee.", source: "https://www.govinfo.gov/content/pkg/BILLS-119hjres191ih/html/BILLS-119hjres191ih.htm" },
    { group: "money", status: "qualified", claim: "H.J.Res. 119 caps individual donations at $100", finding: "It sets $100 a year to influence another person’s election and $1,000 a year in total, including a person’s own spending and gifts to candidates, campaigns and parties.", source: "https://www.govinfo.gov/content/pkg/BILLS-119hjres119ih/html/BILLS-119hjres119ih.htm" },
    { group: "money", status: "qualified", claim: "22 states have asked Congress for an amendment to overturn Citizens United", finding: "American Promise and Move to Amend each say 25 (Nov. 19, 2026); the Brennan Center counted 23 in January 2026.", source: "https://americanpromise.net/" },
    { group: "money", status: "qualified", claim: "Movement Voter Project moved more than $82 million in 2023-24", finding: "That is MVP’s own count, including gifts it advised donors to make directly. OpenSecrets lists $19.1 million in contributions for the 2024 cycle. They count different things.", source: "https://movement.vote/faq/how-much-partisan-money-has-mvp-moved/" }
  ];
})(window.MOSAIC);
