# Nepal Demographic Atlas — Global Context

An interactive, browser-based data dashboard of Nepal's caste and ethnic communities. Includes a 50-year national population timeline (1971–2021) and four caste/ethnicity census snapshots (1991, 2001, 2011, 2021), with profiles, absolute and indexed trends, population shares, search, ranking, and CSV export.

**Coverage:** The dashboard describes people enumerated within Nepal. It does not include global diaspora or NRNA membership. The 2021 census separately recorded 2,190,592 absentee household members living abroad; this is not a comprehensive global ethnic-population count.

## Global population comparison (2025–2026)

The opening section compares 237 countries and areas using paired July 2025 and July 2026 populations from UN World Population Prospects 2024 (medium variant), before the existing Nepal census explorer. Users can rank by population, absolute increase, percentage increase and absolute decrease; choose a region, search and sort the country table, compare any other country/area against Nepal, and export the filtered dataset. The global estimates are not equivalent to official Nepal census counts.

- [UN World Population Prospects 2024](https://population.un.org/wpp/)
- [StatisticsTimes country population table](https://www.statisticstimes.com/demographics/countries-by-population.php)
- [World population projections](https://www.worldometers.info/world-population/world-population-projections/)

The global period is July 2025 to July 2026, rather than a calendar-year estimate. Net change is 2026 minus 2025 population; growth rate is net change divided by the 2025 population. Separately published world totals are 8,231,613,070 and 8,300,678,396 respectively; summed rounded individual country/area values differ by only a few people. All original Nepal census methodology and exclusions remain in place.

## Usage

Open `index.html` in a browser. All data and chart code are local; no build process, API key, or external dependencies are required.

To host on GitHub Pages, select **Settings → Pages → Deploy from a branch → main / (root)** and save. GitHub Pages must be enabled in the repository settings.

## Data

- [National Population and Housing Census 2021: Caste/Ethnicity Report](https://censusnepal.cbs.gov.np/results/files/result-folder/Caste%20Ethnicity_report_NPHC_2021.pdf)
- [Nepal statistical tables, Census 2011](https://giwmscdnone.gov.np/media/app/public/36/posts/1695537893_38.pdf#page=68)
- [2001 census CBS Table 16](https://docs.censusnepal.cbs.gov.np/Documents/2d3c863e-2745-43be-b041-9eb8f9a36dcb.pdf)
- [Asia-Pacific Population Journal (1997), Table 2: 1991 ethnic composition, sourced from CBS (1993)](https://www.unescap.org/sites/default/d8files/APPJ-Vol-12-No-2.pdf#page=43)
- [CBS demographic tables (national sex totals)](https://giwmscdnone.gov.np/media/app/public/36/posts/1695537672_28.pdf#page=24)
- [2021 Census National Report](https://censusnepal.cbs.gov.np/results/files/result-folder/National%20Report_English.pdf#page=22)

Census category definitions may change between years. Population counts are not estimates of worldwide diaspora populations.


The national historical series includes six census totals. The ethnicity tables begin in 1991; no ethnic counts are extrapolated backwards. Each table reconciles to its published denominator: 18,491,097 (1991), 22,736,934 (2001), 26,494,504 (2011), 29,164,578 (2021). The 2001 official national series reports 23,151,423, so 2001 ethnicity shares intentionally use the smaller table base. Community sex-disaggregated counts are unavailable for 1991 in the source used; missing values are left blank. Historical spellings and selected label variants are matched, but counts are not harmonized for category splits or reclassification.
