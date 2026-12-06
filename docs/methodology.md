# Calculation conventions

## Units and provenance

All operating inputs in the three modules are invented examples. Dollar amounts are in USD millions for the M&A cash-flow model, except consideration per share. The IPO and maintenance modules use MAD millions; share counts use millions of shares. Rates are entered as percentage points in the interface and converted to decimals before calculation. Year-end cash flow timing is assumed throughout, except initial investment at time zero. No live market feeds, actual company operational data or original university work are included.

## Hologic

Historical announced offer terms: 76 USD cash and up to 3 USD in contingent consideration per share. Expected nominal consideration is cash plus contingent amount multiplied by a user-specified probability. It does not value the contingent right using time, risk or outcome-specific cash flows. After-tax synergies are the assumed gross annual savings times (1 - tax rate), multiplied by a first-year ramp factor in year 1. Upfront integration cost is deducted at time zero. Discount the five annual flows at the selected rate. No terminal synergies, financing schedule, accretion/dilution or full deal returns are claimed.

## SGTM

Forecast FCFF starts with the entered year-one value and grows at the entered forecast growth rate through year five. Enterprise value = sum(FCFF_t / (1 + WACC)^t) + FCFF_5*(1 + terminal growth)/(WACC - terminal growth)/(1 + WACC)^5. WACC must exceed terminal growth. Equity value = enterprise value minus net debt. Per-share equity value = equity value divided by total assumed shares outstanding. Multiple-based scenario = (assumed EBITDA * assumed EV/EBITDA multiple - net debt) / shares. The multiple is not derived from actual peers. The illustrative model does not constitute a historical IPO valuation. The public offering of existing shares is distinct from total shares outstanding.

## Fleet maintenance

Year-zero cash flow is negative CAPEX. The year-one incremental net savings equal avoided maintenance costs plus avoided downtime costs minus additional operating costs. This net amount grows at the chosen rate. Residual value is added in year five. Inputs are after-tax cash-flow proxies; tax shields, depreciation and working capital are not modelled separately. NPV discounts the entire stream. IRR uses bisection on conventional cash flows (one initial outflow, subsequent nonnegative flows); returns N/A for unsupported or unbracketed cases. Simple payback interpolates within the year cumulative undiscounted cash flows first reach zero. It is not a discounted or risk-adjusted metric. This is a hypothetical investment case, not a trained maintenance prediction model.

## Sensitivity

Five-by-five tables vary the discount rate by -2 to +2 percentage points. The IPO varies terminal growth over the same offsets. The other modules vary the savings input by -20% to +20%. The centre is the current scenario. Invalid combinations display N/A.

## Limitations

No investment advice. No independent model validation, trained AI models or audited inputs. Source links in the README document historical facts only. The interface is static, performs calculations locally, does not request third-party scripts, and does not automatically save inputs. Exported CSV files are under user control.
