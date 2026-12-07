/*
  DEBT OPTIONS LIST — edit this file to add, change or remove options.
  Each option is one { ... } block. Copy a block to add another.

  name       : name as shown on the card
  type       : short label, e.g. "Loan comparison", "Consolidation lender", "Non-profit"
  bestFor    : any of "consolidation", "fair-credit", "counselling", "car-loan"
  highlights : 2–4 short points, in your own words (avoid quoting rates — they go stale)
  note       : optional one-line "banker's take"
  url        : the link. Leave as "" and the card shows "Coming soon".
  cta        : button text
  affiliate  : true if we may be paid through this link, false if not

  Keep "placeholder: true" until a partner has approved you; those cards show a dashed outline.
*/
window.OFFERS = [
  {
    name: "Loan Genie",
    type: "Loan matching",
    bestFor: ["consolidation"],
    highlights: [
      "Short online form that matches you with a Canadian loan provider",
      "Loan Genie says applying won't affect your credit score",
      "One way to roll high-interest balances into a single payment"
    ],
    note: "Only worth it if the APR is clearly lower than your cards, and the term isn't much longer.",
    url: "https://cmi.rocks/go/6b16f0edc9c4b?affiliate_sub1=debtcrusher&affiliate_sub2=options-consolidation&lang=en",
    cta: "Check my loan options",
    affiliate: true
  },
  {
    name: "Fairstone",
    type: "Consolidation lender",
    bestFor: ["consolidation", "fair-credit"],
    highlights: [
      "Add 2–4 points once your Fairstone link is approved",
      "Example: branches across Canada as well as online"
    ],
    note: "",
    url: "",
    cta: "Check Fairstone",
    affiliate: true,
    placeholder: true
  },
  {
    name: "Non-profit credit counselling",
    type: "Non-profit",
    bestFor: ["counselling"],
    highlights: [
      "Free, confidential review of your budget and debts, through accredited non-profit agencies",
      "Can set up a debt management plan with your creditors (modest fees apply)",
      "A good first call if payments are already hard to make"
    ],
    note: "If a loan would only stretch the problem out, start here. We don't earn anything from this link.",
    url: "https://creditcounsellingcanada.ca/find-a-credit-counsellor",
    cta: "Find a non-profit counsellor",
    affiliate: false
  }
];

/*
  CALCULATOR "NEXT STEP" BOX — appears under the payoff results.
  If any debt's interest rate is at or above minApr, it suggests a consolidation loan
  (loanUrl) with the free non-profit option beside it. If payments don't cover the
  interest, it shows only the non-profit option.
  When Debt Rehab Canada is approved, swap loanUrl, loanName and loanCta here.
*/
window.NEXT_STEP = {
  minApr: 15,
  loanName: "Loan Genie",
  loanCta: "Check personal loan options",
  loanUrl: "https://cmi.rocks/go/6b16f0edc9c4b?affiliate_sub1=debtcrusher&affiliate_sub2=calc-results&lang=en",
  counsellingUrl: "https://creditcounsellingcanada.ca/find-a-credit-counsellor"
};
