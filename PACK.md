---
title: The 2026 Arctic sea ice minimum tied for 10th lowest in 1979–2026; all 20 lowest minimums occurred in 2007–2026
url: https://datahub.io/core/sea-ice-extent
alt: Line chart of annual minimum and maximum sea ice extent for the Arctic and Antarctic, 1979 to 2026, in million square kilometres. The Arctic minimum falls from about 7 in the early 1980s to between 3.4 and 5.1 since 2007, with 4.60 in 2026.
---

# sea-ice-extent: promotion copy

Every number is in the dataset README (NSIDC Sea Ice Index, Version 4, data to 27 November 2026). Copy rules: give NSIDC's announced rank first: "tied for 10th lowest in 1979–2026"; explain strict numerical ordering (11th) only where space allows; say "since 1979" or "in the 48-year satellite record", never "ever"; do not claim the decline has stopped or name causes; mention that 2025-2026 use a new sensor (AMSR2) where the rank is discussed at length. Credit in every post: "Data: NSIDC Sea Ice Index" (NSIDC asks for citation). Consistent with the DataHub story https://datahub.io/blog/arctic-sea-ice (link it where there is room). Niche communities that own the topic: r/climate and r/dataisbeautiful (check self-promotion rules first). No emoji, no hashtags.

## bluesky

The 2026 Arctic five-day mean minimum was 4.60 million km² on 12 September, tied for 10th lowest in 1979–2026 according to NSIDC. All 20 lowest minimums occurred in 2007–2026. Explore both poles in three CSVs. Data: NSIDC Sea Ice Index. {link}

approve:
posted:

## x

The 2026 Arctic five-day mean minimum was 4.60 million km² on 12 September, tied for 10th lowest in 1979–2026 according to NSIDC. All 20 lowest minimums occurred in 2007–2026. Explore both poles in three CSVs. Data: NSIDC Sea Ice Index. {link}

approve:
posted:

## discord

**New dataset: Arctic and Antarctic sea ice extent, daily since 1978 (NSIDC Sea Ice Index), updated weekly**

The 2026 Arctic minimum was 4.598 million km² on 12 September, tied for 10th lowest in 1979–2026 by NSIDC's ranking (alongside 2008, 2010 and 2025; strictly numerically it is 11th of 48 years, since NSIDC treats values within 0.04 million km² as ties). The 20 lowest minimums are exactly the 20 years 2007-2026, and 2012 (3.387) is still the lowest. The 2026 winter maximum, 14.286 on 15 March, is statistically tied with 2025 for the lowest in 1979–2026 (numerically 0.021 below it).

Three CSVs: daily extent for both hemispheres, monthly mean extent and area, and each year's minimum and maximum (a five-calendar-day trailing mean evaluated on observed dates, with early-year differences from NSIDC's rankings documented) with dates and ranks, checked against NSIDC's own table. Gaps (every other day to August 1987, none from 3 December 1987 to 12 January 1988) and the 2025 switch to the AMSR2 sensor are documented. Data: NSIDC Sea Ice Index, Version 4 (open, cite NSIDC). {link}

approve:
posted:

## reddit

subreddit: dataisbeautiful
title: Daily Arctic and Antarctic sea ice extent since 1978 as open CSVs (NSIDC data, updated weekly): the 2026 Arctic minimum tied for 10th lowest in 1979–2026

I work on DataHub. This packages the NSIDC Sea Ice Index (Version 4) as three tidy CSVs: daily extent for both hemispheres from 26 October 1978, monthly mean extent and area, and each year's minimum and maximum using a five-calendar-day trailing mean evaluated on observed dates (early-year differences from NSIDC's rankings documented), with dates and ranks. For 1988–2025 the annual values match NSIDC's own rankings table within 0.001 million km². A scheduled job refetches NSIDC's files weekly; raw files and build scripts are in the GitHub repo.

The 2026 Arctic minimum was 4.598 million km² on 12 September: tied for 10th lowest in 1979–2026 in NSIDC's ranking (it treats values within 0.04 as ties); 11th by strict numerical order. The 20 lowest minimums are the 20 years 2007-2026. Caveats: NSIDC uses a new sensor (AMSR2) from January 2025; its January–June 2025 comparison found Arctic extent differences averaging 0.05 million km² and reaching less than 0.2, mostly with AMSR2 lower. As an illustrative sensitivity test, adding 0.1 to both 2025 and 2026 moves the 2026 minimum from 11th to 14th by numerical order; that is neither a calibrated correction nor an uncertainty bound. Extent is not thickness or volume. Data: NSIDC Sea Ice Index (cite NSIDC). Happy to take corrections on method.

approve:
posted:
