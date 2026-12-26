Arctic sea ice at its late-summer low now covers about 4.5 million square kilometres, more than a third less than in the 1980s; the record low came in 2012. Daily, monthly and yearly sea ice extent for the Arctic and Antarctic since 1978, from the US National Snow and Ice Data Center, updated weekly.

## Coverage and sources

How much of the Arctic and Antarctic oceans is covered by sea ice, day by day since 26 October 1978, from the National Snow and Ice Data Center's Sea Ice Index (NSIDC, Version 4). Three tables: daily extent, monthly mean extent and area, and each year's minimum and maximum extent with its date, for the Northern Hemisphere (Arctic) and Southern Hemisphere (Antarctic). Extent is the area of ocean with at least 15% ice cover, in million square kilometres (million km²), measured by satellite passive microwave sensors.

## What stands out

The 2026 Arctic minimum was 4.598 million km² (5-day mean) on 12 September. NSIDC ranks it tied for 10th lowest in the 1979–2026 record, alongside 2008, 2010 and 2025. Strict numerical ordering of this dataset's three-decimal values places it 11th among 48 years; the difference reflects NSIDC's statistical tie rule. All 20 lowest Arctic minimums occurred in 2007–2026: even the highest of these, 5.120 in 2009, is below the lowest earlier minimum, 5.319 in 2005. The record minimum is 3.387 in 2012.

The 2026 Arctic winter maximum was 14.286 million km² (5-day mean) on 15 March. NSIDC ranks it statistically tied with 2025 for the lowest maximum in 1979–2026; numerically it is 0.021 below 2025's 14.307. By numerical order, the four lowest Antarctic summer minimums in 1979–2026 were 2023 (1.854), 2022 (1.976), 2025 (1.998) and 2024 (2.029).

## Stories from this data

- [The 20 lowest Arctic sea ice minimums all came after 2006, and 2026 was another of them](https://datahub.io/blog/arctic-sea-ice): Arctic sea ice shrank to 4.60 million km² on 12 September 2026, tied for 10th lowest in 48 years of satellite records, according to NSIDC. All 20 of the lowest minimums came in 2007–2026.

## Data

`data/annual-extremes.csv`: one row per year and hemisphere, 1979 to the current year (96 rows to 2026).

- `year`, `hemisphere` (`north` or `south`), `year_complete` (`false` for the current year).
- `min_extent_mkm2`, `min_date`, `min_rank`: the year's lowest 5-day trailing mean of daily extent, the last observed date of that 5-day window (the earliest date if rounded means tie), and its rank among all years (1 = lowest; tied values share a rank).
- `max_extent_mkm2`, `max_date`, `max_rank`: the same for the highest 5-day mean (1 = lowest maximum).

`data/monthly.csv`: one row per month and hemisphere, November 1978 to the last complete month (more than 1,150 rows).

- `year`, `month`, `hemisphere`; `extent_mkm2` and `area_mkm2`: NSIDC's monthly mean extent and area (2 decimals); `source_product`: NSIDC's input product; `note`: why a value is empty.

`data/daily-extent.csv`: one row per day and hemisphere that NSIDC publishes (about 32,000 rows).

- `date`, `hemisphere`, `extent_mkm2` (3 decimals, unsmoothed), `missing_mkm2` (NSIDC's Missing column: area of grid cells still without data after gap filling, almost always 0), `source_product`.

**How annual extrema are calculated.** For each date present in NSIDC's daily CSV, we average the available observations from that date and the preceding four calendar days. We round each mean to three decimals before selecting the calendar year's minimum and maximum, retaining the earliest date when rounded values tie. During the every-other-day SMMR period through 20 August 1987, an observed date normally contributes a window of three observations. NSIDC's documented smoothing also includes missing calendar dates; evaluating those dates independently reproduces its 1979–1987 extrema within 0.001 million km². Our observed-date calculation differs from its workbook by up to 0.055 million km² in the Arctic and 0.037 in the Antarctic during those years, and dates can differ. For 1988–2025, our extrema match the archived workbook within 0.001 million km², with identical dates. The workbook does not yet include 2026. Each build compares completed-year values and reports date differences. For the incomplete latest year, our publication rule releases an extreme only when the last date covered by both hemispheres is at least 30 day-of-year positions beyond the latest historical occurrence of that extreme in completed years. This is our heuristic, not an NSIDC rule, and does not certify that an annual extreme is final.

**Ranks** are competition ranks calculated separately for each hemisphere from this dataset's three-decimal values: 1 means lowest, and exactly equal values share a rank. NSIDC's announcements also recognize statistical ties within 0.04 million km², so their rankings can differ. Narrative claims here use NSIDC's announced rankings where available.

## Gaps, sensors and caveats

- **Every other day to August 1987.** The Nimbus-7 SMMR sensor gives data every other day from 26 October 1978 to 20 August 1987; daily from 21 August 1987.
- **No data from 3 December 1987 to 12 January 1988** (41 days, both hemispheres). There are no daily rows for those days, and NSIDC publishes no December 1987 or January 1988 monthly value (`-9999`, left empty here with a note). This dataset does not insert rows for dates absent from NSIDC's daily CSVs; NSIDC itself fills missing grid cells and can interpolate isolated missing days.
- **Sensors.** NSIDC's user guide lists: Nimbus-7 SMMR, 26 October 1978 to 20 August 1987; DMSP-F8 SSM/I, 21 August 1987 to 18 December 1991; DMSP-F11 SSM/I, 19 December 1991 to 29 September 1995; DMSP-F13 SSM/I, 30 September 1995 to 31 December 2007; DMSP-F17 SSMIS, 1 January 2008 to 31 December 2022; GCOM-W1 AMSR2, 1 January 2025 to present. (The table does not name the sensor for 2023-2024; those rows come from the same NSIDC-0051 product as earlier years.) Data to 31 December 2024 come from NSIDC-0051, from 2025 from AMSR2 (NSIDC-0803); one month and one day (May 2024 and 22 May 2024, south) also use the near-real-time product NSIDC-0081, and 1 January 2025 (north) is filled from both products.
- **The 2025 switch to AMSR2.** NSIDC says AMSR2 places the ice edge slightly inward, giving Arctic extents smaller by "less than about 0.1 million sq km", and that the intercalibration is preliminary. The data are not adjusted. NSIDC uses AMSR2 from January 2025. Its January–June 2025 comparison found Arctic extent differences averaging 0.05 million km² and reaching less than 0.2 million km², mostly with AMSR2 lower. As an illustrative sensitivity test, adding 0.1 million km² to both 2025 and 2026 moves the 2026 minimum from 11th to 14th by numerical order. This is neither a calibrated correction nor an uncertainty bound.
- **Arctic area has changes in coverage.** Satellites cannot observe a region around the North Pole, the pole hole. Extent counts it as ice; area excludes it. The excluded area was 1.19 million km² for SMMR, 0.31 for SSM/I from August 1987, 0.029 for SSMIS from January 2008 through December 2024, and 0.064 for AMSR2 from January 2025. These changes affect comparisons of Arctic `area_mkm2` across instruments; NSIDC removed the August 1987 Arctic area value. Use extent for long-run comparisons, while retaining the AMSR2 intercalibration caveat above.
- **Extent is not volume or thickness.** NSIDC warns that extent depends on the 15% cutoff and the algorithm: "useful in a temporal series, but use caution when citing the numbers apart from the time series or when comparing with values derived from other studies". Other indices (for example EUMETSAT OSI SAF) give different values and ranks.
- **Recent days can change.** NSIDC fills missing grid cells on a second pass the next day, so the latest day's value may be revised slightly, and NSIDC regenerates the files when it reprocesses input data.

## Source and licence

National Snow and Ice Data Center (NSIDC), University of Colorado Boulder, distributed for NOAA: Sea Ice Index, Version 4 (G02135), https://nsidc.org/data/g02135/versions/4. Files from https://noaadata.apps.nsidc.org/NOAA/G02135/ (daily extent files, the 24 monthly extent and area files, and the minimum/maximum rankings workbook used as a cross-check). User guide: https://nsidc.org/sites/default/files/documents/user-guide/g02135-v004-userguide.pdf.

Licence: NSIDC's own terms apply. The data are freely available for use without restrictions, provided that users cite the dataset according to NSIDC's recommended citation. NSIDC does not name a standard licence; CC BY 4.0 would be an approximation, and the archived terms do not establish public-domain status. Cite as NSIDC asks:

Fetterer, F., Knowles, K., Meier, W. N., Savoie, M., Windnagel, A. K. & Stafford, T. (2025). Sea Ice Index (G02135, Version 4). [Data Set]. Boulder, Colorado USA. National Snow and Ice Data Center. https://doi.org/10.7265/a98x-0f50.

This dataset is updated weekly: a scheduled job fetches NSIDC's files (NSIDC adds a day every day), rebuilds the CSVs with `scripts/build.mjs` and checks the annual extremes against NSIDC's own table. The files therefore grow every week and usually run to within a few days of today; the figures quoted above were checked on 26 December 2026.
