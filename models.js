'use strict';
function num(x,label){if(typeof x!=="number"||!Number.isFinite(x))throw Error(label+" must be a finite number.");return x}

function nonneg(x,label){num(x,label);if(x<0)throw Error(label+" must be non-negative.");return x}

function positive(x,label){num(x,label);if(x<=0)throw Error(label+" must be positive.");return x}

function rate(x,label){num(x,label);if(x<=-1)throw Error(label+" must exceed -100%.");return x}

function npv(r,flows){rate(r,"Discount rate");if(!Array.isArray(flows)||!flows.length)throw Error("Cash flows required.");return flows.reduce((v,c,t)=>v+num(c,"Cash flow")/((1+r)**t),0)}

function irr(flows){if(!Array.isArray(flows)||flows.length<2||!Number.isFinite(flows[0])||flows[0]>=0||flows.slice(1).some(c=>!Number.isFinite(c)||c<0)||!flows.slice(1).some(c=>c>0))return null;let lo=-0.99,hi=1;while(npv(hi,flows)>0&&hi<1000)hi=hi*2+1;if(npv(lo,flows)<0||npv(hi,flows)>0)return null;for(let i=0;i<120;i++){const mid=(lo+hi)/2;if(npv(mid,flows)>0)lo=mid;else hi=mid}return(lo+hi)/2}

function payback(flows){if(!Array.isArray(flows)||flows[0]>=0)return 0;let running=flows[0];for(let t=1;t<flows.length;t++){const c=flows[t];if(c>0&&running+c>=0)return t-1-running/c;running+=c}return null}

function merger(a){const cash=nonneg(a.cash,"Cash offer"),contingent=nonneg(a.contingent,"Maximum contingent offer"),prob=nonneg(a.prob,"Contingent payout scenario probability");if(prob>1)throw Error("Probability must be between 0 and 100%.");const savings=nonneg(a.savings,"Annual pre-tax synergies"),tax=nonneg(a.tax,"Tax rate");if(tax>1)throw Error("Tax rate cannot exceed 100%.");const integration=nonneg(a.integration,"Integration cost"),w=rate(a.wacc,"Discount rate"),ramp=nonneg(a.ramp,"First-year ramp");if(ramp>1)throw Error("Ramp cannot exceed 100%.");const flows=[-integration,...Array.from({length:5},(_,i)=>savings*(1-tax)*(i===0?ramp:1))];return{expectedOffer:cash+contingent*prob,maxOffer:cash+contingent,annualAfterTax:savings*(1-tax),synergyNpv:npv(w,flows),flows}}

function dcf(a){const f=nonneg(a.fcff,"Year-one FCFF"),g=rate(a.growth,"Forecast growth"),w=rate(a.wacc,"WACC"),tg=rate(a.terminal,"Terminal growth");if(w<=tg)throw Error("WACC must exceed terminal growth.");const debt=num(a.netDebt,"Net debt"),shares=positive(a.shares,"Shares outstanding"),ebitda=nonneg(a.ebitda,"EBITDA"),multiple=nonneg(a.multiple,"EV/EBITDA multiple");const flows=Array.from({length:5},(_,i)=>f*((1+g)**i));const terminal=flows[4]*(1+tg)/(w-tg);const pvTerminal=terminal/((1+w)**5),pvForecast=npv(w,[0,...flows]),ev=pvForecast+pvTerminal,equity=ev-debt;return{ev,equity,price:equity/shares,pvForecast,pvTerminal,terminalShare:ev===0?null:pvTerminal/ev,peerPrice:(ebitda*multiple-debt)/shares,flows}}

function maintenance(a){const capex=positive(a.capex,"Initial CAPEX"),savings=nonneg(a.savings,"Annual avoided maintenance costs"),downtime=nonneg(a.downtime,"Annual downtime savings"),opex=nonneg(a.opex,"Annual operating costs"),g=rate(a.growth,"Annual net savings growth"),w=rate(a.wacc,"Discount rate"),salvage=nonneg(a.salvage,"Year-five residual value");const net=savings+downtime-opex,flows=[-capex,...Array.from({length:5},(_,i)=>net*((1+g)**i)+(i===4?salvage:0))];return{npv:npv(w,flows),irr:irr(flows),payback:payback(flows),yearOne:net,flows}}
const FinanceLab={npv,irr,payback,merger,dcf,maintenance};
if(typeof module==='object'&&module.exports)module.exports=FinanceLab;else globalThis.FinanceLab=FinanceLab;
