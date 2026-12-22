The Representation Mosaic: research files
==========================================

These are the working files behind the site, published so readers can check them.

Research notes (Markdown, plain text)
  governors.md, senate.md, house_and_mayors.md, municipal_framework.md,
  platforms.md, themes_and_context.md   Notes on the races, candidates and context.
  money.md                              The national money figures on the Money page, each with its source, date and verdict.
  justice.md                            The figures on the Justice page, each with its source, date and verdict.
  insights-lab.md                       The claims behind the Insights and Lab page, each with its source, date and verdict (confirmed, disagree, not used).
  build-power-levers.md                 The facts behind the Build power "Pick your lever" guide and winners scorecard, with verdicts and what was not used.
  citizens-united-mvp-epstein.md        Efforts to overturn Citizens United, Movement Voter Project's money counts, and four Epstein-records links, with verdicts.
  source-readings-nov19.md              Second-pass readings of the sources behind the Money, Build power and Insights pages: what was read in full, what was blocked, and what changed.
  context-2DjpTrafsXc.md                Notes and summary of a third-party commentary video on Texas.
  final-results-2026-12-21.md           The December 21 update: what was rechecked, the "Every winner" index, coverage and open items.
  results-brief-2026-12-21.md           The brief every research record for the "Every winner" index was written to.
  national-picture-2026-12-21.md        Final seat totals, flips, the Minnesota 1st recount, turnout, voter shifts, leadership votes and corrections, with verdicts.
  profile-recheck-2026-12-21.md,
  profile-recheck-2-2026-12-21.md       Rechecks of the 29 profiles and the claim checks against final and certified counts.
  The records themselves are in the repository folder data/results-2026/ (one JSON file per group of states); the site reads the same data from /js/data-results.js.

transcripts/
  Transcripts of the YouTube videos linked in the site's Speeches section.
  Most were supplied by the site's editor from the videos' transcripts (the Talarico and
  El-Sayed ones through Rev.com). They were not proofread and can contain errors.
  Always watch the video to verify. Files named <person>.txt are the raw text as supplied;
  files named <person>-transcript.txt are the cleaned versions shown on the site, with
  timestamps from the video.

captions/
  YouTube's own captions for the speech videos, retrieved on November 8, 2026.
    <video id>.en*.vtt     the caption track as downloaded
    <video id>.txt         cleaned text with timestamps and a header giving title, channel and caption kind
    <video id>.cues.json   the same cleaned lines as data
  "Caption kind" is either a subtitle track uploaded by the publisher (human-made) or
  captions generated automatically by YouTube. Neither is an official transcript.

Not published
  The raw metadata files that yt-dlp wrote beside the captions (<video id>.info.json) are left
  out because they contain the IP address of the machine that downloaded them and signed
  stream links.

Video link format: https://www.youtube.com/watch?v=<video id>&t=<seconds>s
