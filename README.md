How much of the Arctic and Antarctic oceans is covered by sea ice, day by day since 26 October 1978, from the National Snow and Ice Data Center's Sea Ice Index (NSIDC, Version 4). Three tables: daily extent, monthly mean extent and area, and each year's minimum and maximum extent with its date, for the Northern Hemisphere (Arctic) and Southern Hemisphere (Antarctic). Extent is the area of ocean with at least 15% ice cover, in million square kilometres (million km²), measured by satellite passive microwave sensors.

## What stands out

The 2026 Arctic minimum was 4.598 million km² (5-day mean) on 12 September 2026, the 11th lowest of the 48 years from 1979 to 2026. NSIDC, which treats extents within 0.04 million km² as statistically tied, calls it tied 10th lowest with 2008 (4.586), 2010 (4.615) and 2025 (4.602). The 20 lowest Arctic minimums are the 20 years from 2007 to 2026: the lowest before 2007, 5.319 in 2005, is above every minimum since. The lowest of all is still 2012, at 3.387.

The 2026 Arctic winter maximum, 14.286 million km² on 15 March, is the lowest in the record, 0.021 below 2025's 14.307 (within NSIDC's tie margin). In the Antarctic the four lowest summer minimums were 2023 (1.854), 2022, 2025 and 2024.

## Data

`data/annual-extremes.csv`: one row per year and hemisphere, 1979 to the current year (96 rows to 2026).

- `year`, `hemisphere` (`north` or `south`), `year_complete` (`false` for the current year).
- `min_extent_mkm2`, `min_date`, `min_rank`: the year's lowest 5-day trailing mean of daily extent, the last day of that 5-day window, and its rank among all years (1 = lowest; tied values share a rank).
- `max_extent_mkm2`, `max_date`, `max_rank`: the same for the highest 5-day mean (1 = lowest maximum).

`data/monthly.csv`: one row per month and hemisphere, November 1978 to the last complete month (1,152 rows to October 2026).

- `year`, `month`, `hemisphere`; `extent_mkm2` and `area_mkm2`: NSIDC's monthly mean extent and area (2 decimals); `source_product`: NSIDC's input product; `note`: why a value is empty.

`data/daily-extent.csv`: one row per day and hemisphere that NSIDC publishes (31,828 rows to 27 November 2026).

- `date`, `hemisphere`, `extent_mkm2` (3 decimals, unsmoothed), `missing_mkm2` (NSIDC's Missing column: area of grid cells still without data after gap filling, almost always 0), `source_product`.

**How the annual minimum and maximum are defined.** As NSIDC does for its announcements and rankings: each day's extent is averaged with the extents of the four days before it (a 5-day trailing mean), and a calendar year's minimum and maximum are the lowest and highest of those means. The date is the last day of the 5-day window. Where days are missing, the window averages the days it has (two or three values in the every-other-day years to August 1987). From 1988 on, every value matches NSIDC's own table of annual 5-day minimums and maximums (its rankings workbook) to within 0.001 million km², with the same dates, in both hemispheres; in 1979-1987 NSIDC handles the every-other-day data differently and its values differ from these by up to 0.055 (Arctic) and 0.037 (Antarctic). The build checks this every time it runs. For the current, incomplete year an extreme is given only once the data run at least 30 days past the latest date that extreme has fallen on in any complete year (Arctic minimum: 23 September; Antarctic maximum: 12 October); until then it is empty.

**Ranks** are numerical order on the 3-decimal values, calculated for this dataset, and change as years are added. NSIDC ranks with ties (it treats extents within 0.04 million km² as tied), so its announced ranks can differ by one or two places.

## Gaps, sensors and caveats

- **Every other day to August 1987.** The Nimbus-7 SMMR sensor gives data every other day from 26 October 1978 to 20 August 1987; daily from 21 August 1987.
- **No data from 3 December 1987 to 12 January 1988** (41 days, both hemispheres). There are no daily rows for those days, and NSIDC publishes no December 1987 or January 1988 monthly value (`-9999`, left empty here with a note). Missing days are never filled in.
- **Sensors.** NSIDC's user guide lists: Nimbus-7 SMMR, 26 October 1978 to 20 August 1987; DMSP-F8 SSM/I, 21 August 1987 to 18 December 1991; DMSP-F11 SSM/I, 19 December 1991 to 29 September 1995; DMSP-F13 SSM/I, 30 September 1995 to 31 December 2007; DMSP-F17 SSMIS, 1 January 2008 to 31 December 2022; GCOM-W1 AMSR2, 1 January 2025 to present. (The table does not name the sensor for 2023-2024; those rows come from the same NSIDC-0051 product as earlier years.) Data to 31 December 2024 come from NSIDC-0051, from 2025 from AMSR2 (NSIDC-0803); one month and one day (May 2024 and 22 May 2024, south) also use the near-real-time product NSIDC-0081, and 1 January 2025 (north) is filled from both products.
- **The 2025 switch to AMSR2.** NSIDC says AMSR2 places the ice edge slightly inward, giving Arctic extents smaller by "less than about 0.1 million sq km", and that the intercalibration is preliminary; its Special Report 28 found Arctic differences averaging 0.05 million km² for January-June 2025, mostly AMSR2 lower. The data are not adjusted. Rankings of 2025 and 2026 against earlier years carry this uncertainty: an added 0.1 million km² would move the 2026 Arctic minimum from 11th to 14th.
- **Arctic area has steps.** The satellites cannot see a circle around the North Pole (the pole hole). Extent counts it as ice; area leaves it out. The hole was 1.19 million km² for SMMR, 0.31 for SSM/I (from 21 August 1987) and 0.029 for SSMIS (from January 2008), so Arctic `area_mkm2` jumps at those dates; NSIDC removed the August 1987 Arctic area value. Use extent for long-run comparisons.
- **Extent is not volume or thickness.** NSIDC warns that extent depends on the 15% cutoff and the algorithm: "useful in a temporal series, but use caution when citing the numbers apart from the time series or when comparing with values derived from other studies". Other indices (for example EUMETSAT OSI SAF) give different values and ranks.
- **Recent days can change.** NSIDC fills missing grid cells on a second pass the next day, so the latest day's value may be revised slightly, and NSIDC regenerates the files when it reprocesses input data.

## Source and licence

National Snow and Ice Data Center (NSIDC), University of Colorado Boulder, distributed for NOAA: Sea Ice Index, Version 4 (G02135), https://nsidc.org/data/g02135/versions/4. Files from https://noaadata.apps.nsidc.org/NOAA/G02135/ (daily extent files, the 24 monthly extent and area files, and the minimum/maximum rankings workbook used as a cross-check). User guide: https://nsidc.org/sites/default/files/documents/user-guide/g02135-v004-userguide.pdf.

Licence: open, with attribution. NSIDC names no licence. Its metadata record says: "These data are freely, openly, and fully available to use without restrictions, provided that you cite the data according to the recommended citation". The dataset page says: "As a condition of using these data, you must cite the use of this data set." DataHub labels the data CC BY 4.0, the open licence closest to those terms; NSIDC's own terms apply. Cite as NSIDC asks:

Fetterer, F., Knowles, K., Meier, W. N., Savoie, M., Windnagel, A. K. & Stafford, T. (2025). Sea Ice Index (G02135, Version 4). [Data Set]. Boulder, Colorado USA. National Snow and Ice Data Center. https://doi.org/10.7265/a98x-0f50.

This dataset is updated weekly: a scheduled job fetches NSIDC's files (NSIDC adds a day every day), rebuilds the CSVs with `scripts/build.mjs` and checks the annual extremes against NSIDC's own table. Data in this version run to 27 November 2026, retrieved 29 November 2026.
