# Quantitative Portfolio Lab

An AI-assisted educational portfolio construction and risk project within Finance Research Lab.

[Open notebook in Google Colab](https://colab.research.google.com/github/abdomiro2004-art/finance-research-lab/blob/main/quantitative-portfolio-lab/portfolio_risk_lab.ipynb) · [20-project roadmap](project-roadmap.md)

## Research workflow
1. Generate clearly labelled synthetic returns or download adjusted ETF prices in market mode.
2. Split the data chronologically into a 70% estimation sample and 30% holdout.
3. Construct long-only, capped minimum-volatility and maximum-Sharpe portfolios alongside equal weights.
4. Plot the efficient frontier and compare holdout performance (CAGR, volatility, Sharpe, Sortino, drawdown).
5. Simulate 5,000 one-year joint-return bootstrap paths and estimate VaR and expected shortfall.
6. Apply hypothetical equity-crash, interest-rate and rebound scenarios.

## Running
Open the Colab link and select Runtime > Run all. Default mode is synthetic with a fixed seed; no network or market data needed. To try market mode, install yfinance in a Colab cell with `%pip install yfinance` if needed and change MODE to "market". Dependencies: NumPy, pandas, SciPy, Matplotlib, IPython, and optional yfinance. No credentials required. No historical results are claimed until market mode is actually run; network and provider availability are not guaranteed.

The project is a teaching demonstration, not production portfolio software. Limitations include constant risk-free rate, static weights, daily rebalancing without costs, retrospective asset choice, sample estimation error and independent-day resampling. No personal data or original university work is included. This is AI-assisted code, not evidence of independent professional experience. The parent repository's existing modules are unchanged.
