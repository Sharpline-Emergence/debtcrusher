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
    name: "Loans Canada",
    type: "Loan comparison",
    bestFor: ["consolidation", "fair-credit", "car-loan"],
    highlights: [
      "One application, offers from several Canadian lenders",
      "Options for good and less-than-perfect credit",
      "Personal, consolidation and car loans"
    ],
    note: "Useful for seeing what you qualify for. Compare the APR and fees, not just the payment.",
    url: "",
    cta: "See my loan options",
    affiliate: true,
    placeholder: true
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
