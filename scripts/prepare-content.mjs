import { readFile, writeFile } from "node:fs/promises";
const audit = JSON.parse(
  await readFile("qa/reference/articles-index.json", "utf8"),
);
const summaries = [
  [
    "12 Oct 2026",
    5,
    "Funds keep reserves to back their winners a second time. We rarely follow on, and the reasons come down to what a reserve is for.",
  ],
  [
    "01 Sep 2026",
    4,
    "We have passed on companies with traction, key clients and strong teams. A yes needs five conditions to hold at once, and the no is everything else.",
  ],
  [
    "24 Aug 2026",
    4,
    "A management team expected to pay close to what the group had paid for their company, but the case for paying far less came from the seller’s side of the table.",
  ],
  [
    "19 Apr 2026",
    5,
    "On paper the highest seed price always wins, but the trouble starts eighteen months later, when the next investor has to agree with it.",
  ],
  [
    "16 Oct 2025",
    3,
    "Liquidity is rising in private markets, but not all exits are equal.",
  ],
  [
    "31 Aug 2025",
    2,
    "Venture is where we started, and nothing in our model says it is where we have to stay.",
  ],
  [
    "07 Aug 2025",
    4,
    "Most venture portfolios are built around one big win. That assumption shapes everything that follows.",
  ],
  [
    "01 Aug 2025",
    1,
    "Radian now operates as Paligan, under an independent identity and with the same approach to investing.",
  ],
  [
    "07 Jul 2025",
    4,
    "CLAs have become the default early-stage instrument, mostly because nobody has to argue about a valuation.",
  ],
  [
    "02 Jun 2025",
    3,
    "Most objections to CLAs are objections to how they get drafted.",
  ],
  [
    "05 May 2025",
    5,
    "Pattern recognition is what venture calls a shortcut once it has worked twice.",
  ],
  [
    "07 Apr 2025",
    3,
    "Founders spend months on their pitch deck and an afternoon deciding who gets onto their cap table.",
  ],
  [
    "03 Mar 2025",
    4,
    "The fund model is so dominant in venture that few people ask whether it is the right structure for the investor, as opposed to the manager.",
  ],
  [
    "27 May 2024",
    3,
    "Some frameworks stay with you long after the context that produced them is gone.",
  ],
];
// Independent explanatory copy. These are not reproductions of the publisher's articles.
const copy = [
  [
    "A reserve is a choice about capital that has not yet been invested. Keeping it available may protect an ownership target, but it also means declining other opportunities today. A deal-by-deal structure makes that trade-off visible because there is no common pool from which to draw a second cheque.",
    "An existing position tells us where the relationship began. It does not establish what the next round is worth. The new price, preference terms, cash runway and evidence of progress deserve the same scrutiny as the original investment. Familiarity should improve the questions rather than remove them.",
    "An investor can contribute through introductions, operating context and careful preparation even without promising another cheque. Those contributions depend on trust and relevance. A small investor who understands a specific problem may be useful well beyond the size of the position.",
    "A short bridge and a growth round solve different problems. A bridge needs a credible destination, a timetable and a clear explanation of what changes before the next financing. Without those, a smaller cheque can simply postpone the same unresolved decision.",
    "Fresh underwriting is harder when there is an existing relationship. Investors may defend an earlier decision, or underestimate the cost of losing access to a strong company. Writing down the reasons to decline helps separate those pressures from the merits of the new round.",
    "When further support is uncertain, the initial investment has to stand on its own. The entry price and ownership terms need to work without an assumed series of later allocations. That discipline should be understood by the company and every participant before money changes hands.",
  ],
  [
    "Understanding a market starts with identifying who pays and why. A large addressable market is a boundary, not a route to revenue. The useful evidence connects a specific customer problem to a repeatable purchase and explains why an incumbent cannot easily absorb the solution.",
    "A team is assessed through the decisions it has already made. How founders respond to an unwelcome finding often says more than a polished presentation. References, working sessions and clear responsibility help establish whether the relationship can withstand a difficult period.",
    "Timing combines customer readiness, delivery capability and funding needs. An attractive idea can arrive before buyers are ready or after the distribution advantage has disappeared. The financing should buy measurable progress against those conditions.",
    "A concentrated portfolio requires a practical ability to help. Availability and relevant experience matter more than broad promises. Before investing, both sides should understand the questions on which the investor can be useful and the limits of that involvement.",
    "Valuation follows the business evidence and the structure of the round. A good company can still be an unsuitable investment at a particular price. The analysis should include dilution, future financing needs and the range of outcomes that could justify the entry terms.",
    "Selectivity has a cost: promising businesses will be missed, and some declined companies will perform well. Keeping a record of the reasons makes it possible to learn from those decisions without pretending that every success was predictable.",
    "A clear framework makes a refusal more useful. It also keeps a persuasive narrative from compensating for several missing conditions. The objective is a decision that remains understandable after the excitement of the meeting has passed.",
  ],
  [
    "The buyer and seller can rationally attach different values to the same asset. One evaluates future cash flows and operating possibilities; the other also carries financing constraints, management attention and the consequences of continuing to own it. Those differences are part of the negotiation.",
    "A persuasive price argument connects to the seller’s alternatives. Maintaining a non-core business can involve additional funding, reporting complexity and execution risk. The relevant comparison is between real options available now, rather than an historic acquisition price.",
    "The ability to walk away needs preparation. A buyer should establish funding capacity, transition costs and the conditions under which ownership would cease to be attractive. A price ceiling agreed before negotiation is easier to defend than one improvised in the room.",
    "A low purchase price does not remove operating obligations. Customer concentration, staff retention, working capital and separation from a former parent can dominate the eventual return. Each belongs in the investment case before the transaction is signed.",
    "The transferable question is what continued ownership costs the other party. Asking it does not guarantee a bargain, but it can reveal why a transaction that looks unlikely on historic numbers is feasible on forward-looking terms.",
  ],
  [
    "An early valuation sets expectations about the progress required before another investor enters. The price is therefore connected to the next financing milestone, not just the ownership transferred today. Cash runway determines how much time there is to make that promise credible.",
    "At a fixed amount raised, a higher valuation reduces immediate dilution. That arithmetic is real. The investment decision also needs to consider whether the company can build enough evidence to support a later round on acceptable terms.",
    "A cap table calculation cannot capture every consequence of a difficult financing. A flat or lower round can change employee incentives, negotiations and the choices available to the founders. These outcomes deserve a place alongside the percentage calculation.",
    "Investors have their own interests in price and ownership. Stating them makes the discussion more useful. The shared task is to find a financing that gives the business enough room to execute while leaving future participants a credible investment case.",
    "A conversion cap can anchor expectations even when a priced round is deferred. Its apparent simplicity should not hide the ownership consequences of interest, discounts and several instruments converting together.",
    "A high price can be justified by exceptional evidence, scarce access or unusually efficient growth. The point is to identify that evidence explicitly rather than treating a competitive process as proof on its own.",
    "Work backwards from the next milestone. Estimate the resources, dilution and time needed to reach it, then examine the range of prices a future investor could support. The current round should leave the company with useful choices.",
  ],
  [
    "Longer private-company holding periods create a need for liquidity before a company-wide exit. Transactions in existing shares can meet that need, but they differ substantially in governance rights, information access and execution complexity.",
    "A seller may need to rebalance a portfolio, meet a personal obligation or manage the lifespan of a fund. Understanding that motivation helps distinguish a liquidity event from a negative judgment about the company.",
    "The buyer needs to examine the rights attached to the actual security. A headline discount is incomplete without the preference stack, transfer restrictions and the information available for underwriting.",
    "For a founder, controlled liquidity can reduce personal financial pressure and make a longer operating horizon possible. The size and timing of the transaction should remain consistent with continued commitment to the business.",
    "The important comparison is economic substance. Two share classes at the same price can produce different outcomes, while a lower price may simply reflect weaker rights or a more uncertain path to liquidity.",
    "A separate vehicle can isolate the economics of an individual secondary purchase. Participants can evaluate the specific company, share class and seller circumstances without accepting unrelated positions.",
    "A transaction is a signal that needs context. Amount sold, remaining exposure and the reason for the sale together provide a more useful account than the existence of a sale alone.",
  ],
  [
    "Credit starts with a contractual claim on cash rather than an ownership claim on uncertain growth. The first questions concern repayment capacity, security and the consequences of a downside case. Familiar underwriting habits can be applied while the instrument changes.",
    "Understanding the borrower, checking assumptions and aligning incentives remain necessary. A stated yield cannot substitute for evidence that the business can service its obligations through a difficult period.",
    "A flexible structure makes declining an unsuitable deal possible. It also avoids forcing every opportunity into equity simply because equity is familiar. The instrument should follow the needs and cash-generating properties of the business.",
    "Operating experience can reveal where financing is missing despite useful assets or predictable receipts. That insight is only valuable if the credit terms, priority and enforcement assumptions are understood independently.",
    "Each opportunity requires a coherent route from commitment to repayment. Selection begins with the specific risk and the available protection, then considers whether the expected compensation is adequate.",
  ],
  [
    "A large portfolio can improve the chance of holding an exceptional winner. It also increases the number of businesses that must be understood and followed. The strategy should be evaluated as a whole rather than justified by a single successful outcome.",
    "Time is a scarce resource for founders as well as investors. Weak engagement can leave a company with additional reporting obligations and little practical support. Portfolio construction determines how often that mismatch occurs.",
    "Diversification has a legitimate role when individual outcomes are highly uncertain. The choice is about how uncertainty is managed, and whether the investor has the process and resources required by the selected approach.",
    "Concentration raises the standard for every decision. A smaller number of positions means each mistake matters more, so the evidence, terms and ability to contribute need deliberate attention.",
    "Focus is useful when it permits better knowledge and more relevant involvement. It cannot eliminate uncertainty, but it can make responsibilities clearer and the reasons for each investment easier to examine.",
  ],
  [
    "The reference site records a change from the Radian name to Paligan. In this independent interface study, the article route is retained to demonstrate the public archive and its navigation. This explanatory text is newly written and is not a statement issued by the firm.",
    "An identity change can distinguish an organisation from similarly named businesses while preserving continuity for existing relationships. Clear communication normally explains what changes, which contacts remain useful and where readers can find the current official information.",
  ],
  [
    "A convertible loan can provide capital before the parties agree a priced equity round. Conversion mechanics determine how the claim becomes shares later. The practical attraction is speed, but the economic outcome still needs careful modelling.",
    "Several instruments with different caps, discounts and maturity dates can make future ownership difficult to predict. Deferring a valuation debate is useful only when the company understands what will happen at conversion.",
    "The instrument may suit a short path to a defined financing milestone. The company should know the capital needed, the evidence it expects to produce and what happens if a qualifying round does not arrive on schedule.",
    "A priced round can offer greater clarity when the amount raised is substantial or the governance relationship needs to be settled now. Transaction costs should be compared with the uncertainty removed by agreeing ownership terms.",
    "Choose the financing around the operating plan. The decision should account for the next round, existing obligations and the downside case, rather than rely on the assumption that a familiar document is automatically simple.",
  ],
  [
    "A convertible loan combines a debt claim with a mechanism for acquiring equity. The document defines when conversion occurs, how the price is calculated and which obligations survive if the expected financing is delayed.",
    "Uncertainty often concerns inconsistent drafting rather than the instrument itself. Missing conversion triggers, unclear ranking and incompatible maturity terms can create risks that a short headline summary does not reveal.",
    "A useful review follows several scenarios: a successful financing, a lower valuation, an acquisition before conversion and a business that needs more time. The agreement should produce understandable outcomes in each.",
    "The jurisdiction of the company affects the mechanics and documentation. This local reconstruction does not provide jurisdiction-specific advice; actual transactions require review by appropriately qualified advisers.",
    "Ask whether the terms match the business and the expected financing path. A convenient label should never replace an assessment of the underlying rights and obligations.",
    "Simple documents can describe complex economics. Good preparation includes a conversion model and a shared explanation of the assumptions behind it, so participants are not discovering the consequences at closing.",
  ],
  [
    "Recognising a familiar pattern can accelerate an initial screen. It can also carry yesterday’s market conditions into a different setting. A useful process separates the observation from the conclusion it is being used to support.",
    "Judgment requires explaining the causal path between a product, a customer decision and an economic result. It also requires stating what evidence would weaken that explanation and where the investor lacks relevant information.",
    "Fast decisions and persuasive stories are easy to observe; the quality of an underwriting process takes longer to evaluate. Recording assumptions makes the less visible work easier to review after the outcome is known.",
    "A decision record should distinguish facts, estimates and unresolved questions. Independent references and downside scenarios can challenge a compelling narrative without turning the process into a checklist that substitutes for thought.",
    "Founders benefit from specific questions and a coherent explanation of the decision. Even a refusal can be useful when it identifies the assumption that remains unproven rather than appealing to a vague lack of fit.",
    "The advantage lies in understanding something important about the business more clearly. Consistent review helps an investor improve that understanding while resisting the temptation to treat every favourable outcome as proof of skill.",
  ],
  [
    "Ownership brings a long relationship with people whose incentives may differ. Conflicting liquidity needs, unclear decision rights and limited follow-on capacity can become material precisely when the company has the least time to resolve them.",
    "Alignment does not require identical opinions. It requires a shared understanding of the likely holding period, communication needs and the decisions that may arise under pressure. Those expectations should be discussed before closing.",
    "References should include companies that experienced setbacks. How an investor behaved when growth slowed or a financing became difficult provides useful evidence about the relationship founders are considering.",
    "A thoughtful shareholder base can improve access to customers, expertise and future capital. Those benefits need to be specific and relevant to the operating plan rather than an accumulation of impressive names.",
    "The most attractive offer is not always the highest headline price. Compare the terms, the ownership relationship and the ability to execute the next stage of the business with sufficient independence.",
  ],
  [
    "A pooled fund asks investors to commit before all the eventual companies are known. Diversification, manager selection and governance therefore become central to the investor’s decision.",
    "A deal-by-deal approach presents each opportunity separately. Participation can reflect a view on a particular company and its terms, but that choice requires time and enough information to assess the opportunity.",
    "The ability to decline is valuable only when there is a useful process for deciding. Investors need clear economics, a description of the risks and a realistic timetable for making a commitment.",
    "Separate vehicles create a clear boundary around the investment. Administration, reporting and conflicts still need attention; a different structure does not remove the responsibility to manage them well.",
    "Individual decisions can lead to uneven exposure and slower capital assembly. Those costs belong in the comparison with a pooled strategy alongside the benefits of discretion and transparency.",
    "The suitable model depends on the investor’s capacity and objectives. What matters is understanding the allocation of discretion, work and risk before accepting the structure.",
  ],
  [
    "Risk work begins by separating the size of a possible loss from the apparent confidence of a forecast. A narrow central estimate can conceal a wide range of outcomes when its assumptions move together.",
    "In private investing, prices update less frequently and exits take longer. That changes the tools available but not the need to identify exposure, liquidity constraints and the conditions under which the thesis stops working.",
    "A signal has value only within a process that explains what to do with it. Position sizing, independent checks and a written account of uncertainty connect an observation to a decision that can later be reviewed.",
    "A durable framework keeps attention on the relationship between evidence and action. It should be portable enough to survive a change in market or instrument while remaining specific enough to expose a weak assumption.",
  ],
];
const articles = audit.map((a, i) => ({
  slug: a.url.split("/").at(-1),
  title: a.title,
  category: a.category,
  date: summaries[i][0],
  minutes: summaries[i][1],
  description: summaries[i][2],
  sections: (a.headings.filter((h) => !["Next", "More"].includes(h)).length
    ? a.headings.filter((h) => !["Next", "More"].includes(h))
    : ["An independent identity", "Continuity"]
  ).map((heading, j) => ({
    heading,
    id: heading
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-$/, ""),
    paragraphs: [copy[i][j] || copy[i][0]],
  })),
}));
await writeFile("src/data/articles.json", JSON.stringify(articles, null, 2));
console.log(
  `Prepared ${articles.length} articles with independently written explanatory text.`,
);
