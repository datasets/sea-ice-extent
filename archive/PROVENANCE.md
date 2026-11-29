# Provenance

All files retrieved on 2026-11-29 (UTC) by `scripts/fetch.mjs` with the User-Agent `datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`. No API key: the CSVs are in NSIDC's public HTTPS folder https://noaadata.apps.nsidc.org/NOAA/G02135/, linked as "HTTPS File System Location" from the dataset page. `sources.json` lists every file with its URL, bytes, SHA-256 and Last-Modified; the weekly refresh rewrites it.

Publisher: National Snow and Ice Data Center (NSIDC), CIRES, University of Colorado Boulder, distributing the Sea Ice Index for NOAA (the metadata record names NOAA as originating center). Dataset: Sea Ice Index, Version 4, G02135, DOI 10.7265/a98x-0f50, release date 31 July 2025.

| File | What it is | Bytes | Upstream Last-Modified | SHA-256 |
|---|---|---|---|---|
| `N_seaice_extent_daily_v4.0.csv` | Arctic daily extent, 26 Oct 1978 to 27 Nov 2026 | 1,917,913 | Sat, 28 Nov 2026 11:21:03 GMT | `0e05de49c501dda03457fc85da3ac158acf8c59121e1593435536102bc194cbb` |
| `S_seaice_extent_daily_v4.0.csv` | Antarctic daily extent, same period | 1,840,899 | Sat, 28 Nov 2026 11:21:03 GMT | `4f9d6a5fb24170c29c84e90ba1580b6321987add6746011b36595b96f5910541` |
| `{N,S}_{01..12}_extent_v4.0.csv` | 24 monthly files: mean extent and area for one month of every year (hashes in `sources.json`) | 2,352 each (S_05: 2,361) | Mon, 02 Nov 2026 | see `sources.json` |
| `Sea_Ice_Index_Min_Max_Rankings_G02135_v4.0.xlsx` | NSIDC's table of annual 5-day minimums and maximums, 1979-2025 (cross-check only) | 86,153 | Sat, 28 Nov 2026 11:21:54 GMT | `f1bacdc103d531146c7e1373d3c04e53eca2997ae642ddfdf3c0755fdecb8642` |
| `nsidc-rankings-{nh,sh}-5day.csv` | Sheets "NH-Annual-5-Day-Extent" and "SH-Annual-5-Day-Extent" of that workbook, extracted by `fetch.mjs` (values as published) | | | |
| `nsidc-g02135-v4.html` | Dataset landing page (citation, condition of use), https://nsidc.org/data/g02135/versions/4 | 119,901 | | `7e4661c8b69b9cbad1d04eb1f1d3a399a59833d36c3c205a7cbce2f4fd6e3bd2` |
| `nsidc-data-use-and-copyright.html` | NSIDC data use and copyright page, https://nsidc.org/about/data-use-and-copyright | 70,068 | | `e2e9521a1fe91358b0b42e609a44aaf7658f2e1ce80cb9f4aa9d590e81a29ad8` |
| `nsidc-g02135-v4-metadata-dif.xml` | NSIDC metadata record (DIF), linked as "View Metadata Record" from the dataset page | 15,811 | | `bf2107940508c78b7d8ccb977bd81ddd26822704f44c26e6b1ac8b9c8df48b79` |
| `nsidc-g02135-v4-userguide.pdf` | G02135 Version 4 user guide (file formats, processing, sensors, gaps) | 2,010,615 | Mon, 22 Jun 2026 22:42:26 GMT | `d6f5cbd136f8dac750a210e00beae1fa5e1f0b82e6d50cc75968045710398b7d` |

The archived HTML pages were checked for embedded API tokens; none found.

## Terms of use and licence

Read before any data was fetched (29 November 2026). Quoted verbatim.

Metadata record, `Use_Constraints` and `Access_Constraints`:

> These data are freely, openly, and fully available to use without restrictions, provided that you cite the data according to the recommended citation at https://nsidc.org/about/use_copyright.html.

> These data are freely, openly, and fully accessible without restrictions.

Dataset page, "Data Citation and Acknowledgment":

> As a condition of using these data, you must cite the use of this data set. Such a practice gives credit to data set producers and advances principles of transparency and reproducibility.

NSIDC data use and copyright page:

> You may download and use photographs, imagery, or text from our web site, unless limitations for its use are specifically stated. Please credit the National Snow and Ice Data Center as described below.

> As a condition of use, NSIDC requests that authors include a data citation in the reference section of your publication and/or other media to acknowledge those who have created the data set. In addition, you should cite the data product within the text of the publication to allow the data products to be discovered and re-used by others.

Citation requested (dataset page):

> Fetterer, F., Knowles, K., Meier, W. N., Savoie, M., Windnagel, A. K. & Stafford, T. (2025). Sea Ice Index . (G02135, Version 4). [Data Set]. Boulder, Colorado USA. National Snow and Ice Data Center. https://doi.org/10.7265/a98x-0f50.

No restriction on automated download, redistribution or commercial use was found; the only condition is citation. NSIDC names no licence and does not state that the data are public domain (NSIDC is part of the University of Colorado, so this is not simply a US federal work). This package records NSIDC's own unrestricted-use-with-citation terms without assigning a standard licence that NSIDC has not named (the datapackage uses the id CC-BY-4.0 only as the closest allowlisted approximation). The derived tables are facts calculated from NSIDC's numbers. The citation is in the README. NSIDC also asks (workbook Documentation sheet) that figures carry the credit "Credit: Sea Ice Index, National Snow and Ice Data Center."

## How the CSVs are made

`scripts/build.mjs` reads the files above and writes the three CSVs. Checks made when building (2026-11-29):

- Daily: 31,828 rows (north and south together); no duplicate or out-of-order days; every extent between 0 and 25 million km². Gaps after 20 August 1987: only 3 December 1987 to 12 January 1988 (41 days), in both hemispheres. Before that, every other day (SMMR).
- Monthly: 1,152 rows (November 1978 to October 2026, both hemispheres). `-9999` (December 1987 and January 1988, both hemispheres; Arctic area for August 1987) is written as empty with a note. Area is below extent in every row. For the 908 complete months from 1989 on, the monthly extent equals the mean of NSIDC's daily extents to within 0.005 (rounding).
- Annual extremes: the 5-day trailing mean rule. NSIDC's rankings workbook (Documentation sheet) "contains daily and 5-day trailing average minimum and maximum sea ice extent values and rankings, 1978 to present" and says "1978 is excluded from the annual rankings"; the user guide (section 3.3.4, time series graphs) defines the mean: "the daily extent series is smoothed using a 5-day trailing mean. The extent value for a given day is averaged with the extent value from the previous four days". NSIDC announces annual minimums and maximums on the 5-day values, so this dataset gives those (the workbook also has unsmoothed daily extremes, not used). Compared with NSIDC's rankings workbook for 1979-2025: identical to within 0.001 million km² and on the same dates from 1988 in both hemispheres; in 1979-1987 differences up to 0.055 (north) and 0.037 (south), because NSIDC handles the every-other-day SMMR years differently (the user guide describes filling up to three missing days from the days before; this build averages the days present in the window, as the Factory's published story did). The build fails if any year from 1988 differs by more than 0.001.

## Consistency with the DataHub story

The DataHub blog story "The 20 lowest Arctic sea ice minimums all came after 2006, and 2026 was another of them" (https://datahub.io/blog/arctic-sea-ice, 15 November 2026) used the same NSIDC files retrieved on 8 November 2026 and the same method. Rebuilt from NSIDC's 28 November files, every Arctic number it quotes is unchanged: 2026 minimum 4.598 on 12 September, 11th lowest numerically (NSIDC: tied 10th with 2008, 2010 and 2025); the 20 lowest minimums are 2007-2026; 2012 lowest at 3.387; 2005 at 5.319 the lowest before 2007; 2026 maximum 14.286 on 15 March, lowest, with 2025 at 14.307. The rankings workbook is byte-identical to the story's copy.

## Sensors and the 2025 change (context, not archived)

- NSIDC user guide, Table "Platform and Instrument" (archived PDF): SMMR 26 Oct 1978 - 20 Aug 1987; F8 SSM/I 21 Aug 1987 - 18 Dec 1991; F11 SSM/I 19 Dec 1991 - 29 Sep 1995; F13 SSM/I 30 Sep 1995 - 31 Dec 2007; F17 SSMIS 1 Jan 2008 - 31 Dec 2022; GCOM-W1 AMSR2 1 Jan 2025 - present. The table has no row for 2023-2024. The guide also records a switch to DMSP-F18 SSMIS from 1 April 2016 for near-real-time processing.
- NSIDC, "User Notice: Sea Ice Index transitioning to Version 4 with AMSR2 data", 23 July 2025, https://nsidc.org/data/user-resources/data-announcements/user-notice-sea-ice-index-transitioning-version-4-amsr2-data (Arctic extents smaller by "less than about 0.1 million sq km"; intercalibration preliminary).
- NSIDC Special Report 28, "Sea Ice Index Version 4 Analysis", July 2025, https://nsidc.org/sites/default/files/documents/technical-reference/nsidc-special-report-28.pdf (Arctic differences averaging 0.05 million km² for January-June 2025; about 80% of daily differences negative).
- NSIDC, "Arctic sea ice has reached minimum extent for 2026", https://nsidc.org/news-analyses/news-stories/arctic-sea-ice-has-reached-minimum-extent-2026-antarctic-sea-ice-maximum-most-likely-reached-well (tenth lowest, tied with 2008, 2010 and 2025).
- NSIDC, "Arctic sea ice record low maximum strikes again", https://nsidc.org/news-analyses/news-stories/arctic-sea-ice-record-low-maximum-strikes-again (14.29 million km² on 15 March; statistically tied with 2025; values within 40,000 km² are considered tied).
