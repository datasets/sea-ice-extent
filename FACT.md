# Fact check: sea-ice-extent

Claim (README "What stands out"): The 2026 Arctic minimum was 4.598 million km² (5-day mean) on 12 September 2026. NSIDC ranks it tied for 10th lowest in 1979–2026 with 2008 (4.586), 2010 (4.615) and 2025 (4.602) (statistical tie within 0.04, from NSIDC's announcement); strict numerical order of the three-decimal values gives 11th of 48 years. The 20 lowest Arctic minimums are 2007–2026; the lowest before 2007, 5.319 in 2005, is above every minimum since (highest since: 5.120 in 2009). Lowest of all: 2012, 3.387. The 2026 Arctic maximum, 14.286 on 15 March, is numerically the lowest, 0.021 below 2025's 14.307 (NSIDC: statistically tied with 2025). Antarctic four lowest minimums by numerical order: 2023 (1.854), 2022 (1.976), 2025 (1.998), 2024 (2.029). README sensitivity test: adding 0.1 to both 2025 and 2026 moves the 2026 minimum to 14th by numerical order.

Columns of `data/annual-extremes.csv`: 0 year, 1 hemisphere, 2 year_complete, 3 min_extent_mkm2, 4 min_date, 5 min_rank, 6 max_extent_mkm2, 7 max_date, 8 max_rank. No quoted fields (`grep -c '"' data/annual-extremes.csv` gives 0), so splitting on commas is safe.

Recompute (run in the dataset root):

```sh
node -e 'const r=require("fs").readFileSync("data/annual-extremes.csv","utf8").trim().split("\n").slice(1).map(l=>l.split(","));const H=h=>r.filter(x=>x[1]==h&&x[3]!=="");const N=H("north"),S=H("south");const y=(A,k)=>A.find(x=>x[0]==k);const n26=y(N,"2026");const asc=(A,i)=>[...A].sort((a,b)=>a[i]-b[i]);console.log({arcticYears:N.length+" ("+N[0][0]+"-"+N.at(-1)[0]+")",min2026:n26.slice(3,6),tiedWithin0_04:N.filter(x=>x[0]!="2026"&&Math.abs(x[3]-n26[3])<0.04).map(x=>x[0]+" "+x[3]),lowest20Years:asc(N,3).slice(0,20).map(x=>x[0]).sort().join(" "),lowestEver:asc(N,3)[0].slice(0,5),lowestBefore2007:asc(N.filter(x=>x[0]<2007),3)[0].slice(0,5),highestFrom2007:asc(N.filter(x=>x[0]>=2007),3).at(-1).slice(0,5),max2026:n26.slice(6),max2025:y(N,"2025").slice(6),maxGap:(y(N,"2025")[6]-n26[6]).toFixed(3),antarcticLowestMin4:asc(S,3).slice(0,4).map(x=>x[0]+" "+x[3]),rank2026IfAmsr2Plus0_1:1+N.filter(x=>(+x[3]+(+x[0]>=2025?0.1:0))<+n26[3]+0.1).length})'
```

Output (data to 27 November 2026, NSIDC files of 28 November 2026):

```
{
  arcticYears: '48 (1979-2026)',
  min2026: [ '4.598', '2026-09-12', '11' ],
  tiedWithin0_04: [ '2008 4.586', '2010 4.615', '2025 4.602' ],
  lowest20Years: '2007 2008 2009 2010 2011 2012 2013 2014 2015 2016 2017 2018 2019 2020 2021 2022 2023 2024 2025 2026',
  lowestEver: [ '2012', 'north', 'true', '3.387', '2012-09-17' ],
  lowestBefore2007: [ '2005', 'north', 'true', '5.319', '2005-09-22' ],
  highestFrom2007: [ '2009', 'north', 'true', '5.120', '2009-09-13' ],
  max2026: [ '14.286', '2026-03-15', '1' ],
  max2025: [ '14.307', '2025-03-22', '2' ],
  maxGap: '0.021',
  antarcticLowestMin4: [ '2023 1.854', '2022 1.976', '2025 1.998', '2024 2.029' ],
  rank2026IfAmsr2Plus0_1: 14
}
```

Things to check:

- Recompute the 5-day trailing means from `data/daily-extent.csv` independently (mean of the days present among the day and the four calendar days before it; minimum and maximum over each calendar year), and compare with `annual-extremes.csv` and with NSIDC's table `archive/nsidc-rankings-{nh,sh}-5day.csv` (1988-2025 should agree within 0.001, same dates).
- The licence quote against https://nsidc.org/data/g02135/versions/4 and the metadata record (`archive/nsidc-g02135-v4-metadata-dif.xml`, `Use_Constraints`); the CC BY 4.0 label is DataHub's, NSIDC names no licence.
- Consistency with the published story (https://datahub.io/blog/arctic-sea-ice and `factory/releases/arctic-sea-ice/FACTCHECK.md`): same 2026 minimum, ranks and tie group.
- NSIDC's "tied 10th" wording and 0.04 tie margin: https://nsidc.org/news-analyses/news-stories/arctic-sea-ice-has-reached-minimum-extent-2026-antarctic-sea-ice-maximum-most-likely-reached-well
