# Finance Research Lab

**Interactive corporate finance research | M&A · IPO valuation · capital investment**

A public, AI-assisted educational implementation inspired by three academic finance case studies. It does **not** reproduce or certify the original university submissions. All financial assumptions are illustrative unless explicitly labelled as public historical facts.

## Open the lab

Download this repository and open `index.html` in a modern browser. No account, API keys or dependencies required. If your browser blocks local script files, serve the directory with `python -m http.server 8000 --bind 127.0.0.1` and visit localhost:8000. Change assumptions, inspect the calculations and export a scenario to CSV. All calculations run locally.

| Module | Analysis |
| --- | --- |
| Hologic take-private | Cash and contingent consideration; discounted incremental cash-flow scenarios |
| SGTM IPO | Five-year FCFF DCF, terminal value, enterprise-to-equity bridge, EV/EBITDA scenario and WACC/growth sensitivity |
| CTM-inspired fleet maintenance | Five-year incremental project cash flows, NPV, IRR, simple payback and sensitivity |

## Public historical facts

- Hologic: announced October 21, 2025; $76 cash plus up to $3 contingent consideration per share; announced enterprise value up to $18.3 billion. Closed April 7, 2026. [Announcement](https://www.hologic.com/about/press-release/hologic-be-acquired-blackstone-and-tpg-79-share) · [SEC merger filing](https://www.sec.gov/Archives/edgar/data/859737/000119312525244423/d72397d8k.htm) · [Closing information](https://www.hologic.com/acquisition).
- SGTM: AMMC approved the prospectus on November 17, 2025; 12 million existing shares offered at a reference price of MAD 420 (before specific discounts), maximum MAD 5.04 billion. [AMMC notice](https://www.ammc.ma/sites/default/files/CP_SGTM_059_2025_EN.pdf). This is a secondary offering, not new capital raised by the issuer.
- CTM: public transport operator. [Casablanca Stock Exchange issuer profile](https://www.casablanca-bourse.com/en/live-market/emetteurs/CTM030693). The fleet case is hypothetical and does not represent CTM operating data, management forecasts, deployed AI or the original team model.

## Reproducibility

`models.js` contains pure calculation functions; `index.html` is the interactive client; `tests/models.test.cjs` covers reference calculations and validation. Run `node --test tests/models.test.cjs` (Node 22 recommended). The release includes 16 calculation checks; GitHub Actions runs the suite on pushes and pull requests. See [methodology](docs/methodology.md) for conventions and limitations.

## Privacy and attribution

No CV, personal information, employer records, university submissions, proprietary models or teammate work are included. No telemetry or external API calls. Source links are provided for public facts only. MIT licence covers this new code, not third-party materials. Educational demonstration only; not investment advice or a recommendation.

## Roadmap

Add audited source-data extracts, comparable company datasets, explicit forecast model evaluation on synthetic sensor data, accessibility testing and independent review. Current release is a scenario modelling toolkit, not an original historical valuation or a trained predictive-maintenance system.
