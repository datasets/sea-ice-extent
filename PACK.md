---
title: The 2026 Arctic sea ice minimum was the 11th lowest in 48 years, and the 20 lowest all came in 2007-2026
url: https://datahub.io/core/sea-ice-extent
alt: Line chart of annual minimum and maximum sea ice extent for the Arctic and Antarctic, 1979 to 2026, in million square kilometres. The Arctic minimum falls from about 7 in the early 1980s to between 3.4 and 5.1 since 2007, with 4.60 in 2026.
---

# sea-ice-extent: promotion copy

Every number is in the dataset README (NSIDC Sea Ice Index, Version 4, data to 27 November 2026). Copy rules: give the rank as "11th lowest by numerical order; NSIDC calls it tied 10th"; say "since 1979" or "in the 48-year satellite record", never "ever"; do not claim the decline has stopped or name causes; mention that 2025-2026 use a new sensor (AMSR2) where the rank is discussed at length. Credit in every post: "Data: NSIDC Sea Ice Index" (NSIDC asks for citation). Consistent with the DataHub story https://datahub.io/blog/arctic-sea-ice (link it where there is room). Niche communities that own the topic: r/climate and r/dataisbeautiful (check self-promotion rules first). No emoji, no hashtags.

## bluesky

Arctic sea ice bottomed out at 4.60 million km² on 12 September 2026: 11th lowest in 48 years (NSIDC: tied 10th). All 20 lowest minimums came in 2007-2026. Daily, monthly and annual CSVs for both poles, updated weekly. Data: NSIDC Sea Ice Index. {link}

approve:
posted:

## x

Arctic sea ice bottomed out at 4.60 million km² on 12 September 2026: 11th lowest in 48 years (NSIDC: tied 10th). All 20 lowest minimums came in 2007-2026. Daily, monthly and annual CSVs for both poles, updated weekly. Data: NSIDC Sea Ice Index. {link}

approve:
posted:

## discord

**New dataset: Arctic and Antarctic sea ice extent, daily since 1978 (NSIDC Sea Ice Index), updated weekly**

The 2026 Arctic minimum was 4.598 million km² on 12 September, the 11th lowest of the 48 years since 1979 by numerical order; NSIDC, which treats values within 0.04 million km² as ties, calls it tied 10th with 2008, 2010 and 2025. The 20 lowest minimums are exactly the 20 years 2007-2026, and 2012 (3.387) is still the lowest. The 2026 winter maximum, 14.286 on 15 March, was the lowest since 1979, just below 2025.

Three CSVs: daily extent for both hemispheres, monthly mean extent and area, and each year's minimum and maximum (NSIDC's 5-day trailing mean) with dates and ranks, checked against NSIDC's own table. Gaps (every other day to August 1987, none from 3 December 1987 to 12 January 1988) and the 2025 switch to the AMSR2 sensor are documented. Data: NSIDC Sea Ice Index, Version 4 (open, cite NSIDC). {link}

approve:
posted:

## reddit

subreddit: dataisbeautiful
title: Daily Arctic and Antarctic sea ice extent since 1978 as open CSVs (NSIDC data, updated weekly): the 2026 Arctic minimum was 11th lowest of 48 years

I work on DataHub. This packages the NSIDC Sea Ice Index (Version 4) as three tidy CSVs: daily extent for both hemispheres from 26 October 1978, monthly mean extent and area, and each year's minimum and maximum using NSIDC's 5-day trailing mean, with dates and ranks. From 1988 the annual values match NSIDC's own rankings table within 0.001 million km². A scheduled job refetches NSIDC's files weekly; raw files and build scripts are in the GitHub repo.

The 2026 Arctic minimum was 4.598 million km² on 12 September: 11th lowest numerically, tied 10th in NSIDC's terms (it treats values within 0.04 as ties). The 20 lowest minimums are the 20 years 2007-2026. Caveats: from 2025 NSIDC uses a new sensor (AMSR2) that reads Arctic extent slightly lower, by under about 0.1 million km²; adding 0.1 would move 2026 to 14th. Extent is not thickness or volume. Data: NSIDC Sea Ice Index (cite NSIDC). Happy to take corrections on method.

approve:
posted:
