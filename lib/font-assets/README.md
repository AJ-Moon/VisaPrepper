# Self-hosted web fonts

The WOFF2 files are packaged from [Google Fonts revision `659809e`](https://github.com/google/fonts/tree/659809eda7ec80537c26fcc286990c183a71dab0/ofl). Each original SIL Open Font License is included alongside its font.

| Asset | Upstream folder | Version |
| --- | --- | --- |
| Figtree | `ofl/figtree` | 2.002 |
| Fraunces | `ofl/fraunces` | 1.000, `b76b70a41` |
| Noto Sans Arabic | `ofl/notosansarabic` | 2.012 |
| Noto Sans Devanagari | `ofl/notosansdevanagari` | 2.007 |
| Noto Sans Bengali | `ofl/notosansbengali` | 3.011 |

Figtree is unchanged and retains all original variable axes.

`scripts/subset-fonts.py` trims the other four so visitors download less. The glyph shapes are unchanged:

- Fraunces keeps Latin characters and its `opsz` and `wght` axes. `SOFT` is fixed at 0 and `WONK` at 1, the values browsers already used because the site never sets them.
- Noto Sans Arabic keeps the Urdu alphabet, marks, digits and punctuation. Devanagari and Bengali keep their full Unicode blocks. All three keep weights 400 to 700; the site declares 500 and 600.

`tests/font-coverage.test.ts` fails if the site uses a character these files do not cover. If that happens, add the character to the script and run it again on the full fonts.
