# Devibi — Phase 10: Blog Content
# Full structure for the first 6 blog posts. Implement exactly as written.

---

## PHASE 10: BLOG CONTENT
## Full structure for the first 6 blog posts. Implement exactly as written.

### Writing Rules for All Blog Posts
- Minimum 2,000 words per post
- British English throughout
- No buzzwords (see tone rules in copy.md)
- Every post links to one Solutions page, one Service page, one related post
- Every post ends with a CTA box (see template below)
- Author name must be real — assign before publishing
- All dates use DD Month YYYY format (e.g. 14 April 2026)

**End-of-post CTA box template:**
```tsx
<aside className="bg-colorLinenRuffle rounded-[20px] p-8 my-10">
  <h3 className="font-raleway font-bold text-[22px] mb-2">{ctaHeading}</h3>
  <p className="font-dmSans text-[15px] text-colorCodGray mb-6">{ctaBody}</p>
  <a href="/contact" className="button rounded-[50px] border-2 border-black bg-black
    text-white hover:bg-colorOrangyRed hover:border-colorOrangyRed
    py-4 px-8 font-dmSans text-[15px] font-medium transition-all duration-300 inline-block">
    {ctaLabel}
  </a>
</aside>
```

---

### BLOG POST 1

```
URL:              /blogs/web-app-development-cost-uk
Title tag:        How Much Does a Web App Cost to Build in the UK? (2026) | Devibi
Meta description: Web app development costs in the UK range from £8,000 to £150,000+
                  depending on complexity. Here's exactly what drives the price and
                  how to budget for your project.
Category:         For SaaS Founders
Target keyword:   web app development cost uk
Buyer stage:      Decision
```

**H1:**
```
How Much Does a Web App Cost to Build in the UK? (2026 Guide)
```

**Intro paragraph (must contain keyword within first 100 words):**
```
Web app development cost in the UK is one of the most searched — and
least straightforward — questions any founder or business owner faces.
Quotes vary wildly. Agencies are vague. And by the time you get to
scoping calls, the numbers rarely match the ballpark you found online.

This guide breaks it down honestly. What drives the cost. What a
realistic budget looks like at different levels of complexity. And
what questions to ask before you sign anything.
```

**H2: What a web app actually costs in the UK**
```
Key points to cover:
- Simple web app (internal tool, basic CRUD): £8,000–£25,000
- Mid-complexity web app (user accounts, integrations, dashboard): £25,000–£60,000
- Complex SaaS product (multi-tenant, AI features, advanced reporting): £60,000–£150,000+
- Explain these are build costs — not including hosting, maintenance or future iteration
- Note that fixed-price agencies (like Devibi) give you a locked scope; T&M agencies will vary
```

**H2: The five things that drive web app development costs**
```
Key points to cover:
1. Complexity of features — a login page costs almost nothing; a billing engine costs a lot
2. Design requirements — custom UI vs template-based
3. Integrations — every third-party API (Stripe, Xero, SendGrid) adds cost
4. AI features — LLM integration, RAG systems, custom models all add significant cost
5. Team seniority — junior teams are cheaper to hire, more expensive to fix
```

**H2: Discovery and scoping — why this phase is worth paying for**
```
Key points to cover:
- Most cost overruns happen because scope wasn't properly defined upfront
- A proper discovery phase (typically £3,000–£8,000) produces: tech spec, wireframes,
  risk register, MVP scope
- This is the most valuable phase of any project — skipping it is the single biggest
  mistake companies make
- Internal link: /services/launch-blueprint
```

**H2: Fixed-price vs time-and-materials — which is cheaper?**
```
Key points to cover:
- T&M: you pay for every hour. Feels cheaper at the start, often isn't at the end.
- Fixed-price: scope is locked. You know the total before you start.
- Fixed-price ONLY works when the scope is properly defined (see above)
- For MVPs and new products, fixed-price sprints are almost always better value
- Quote: "A fixed-price quote is only as reliable as the discovery work behind it"
```

**H2: What a realistic web app budget looks like at each stage**
```
Key points to cover:
Table format:
| Stage           | What you get                          | Typical cost    |
|-----------------|---------------------------------------|-----------------|
| Discovery       | Scope, wireframes, tech spec          | £3,000–£8,000   |
| MVP Sprint      | Working product, core features only   | £25,000–£60,000 |
| V2 iteration    | Additional features, based on user data | £10,000–£30,000|
| Ongoing retainer| New features, maintenance, support    | £3,000–£8,000/m |
```

**H2: Questions to ask a web app development agency before you sign**
```
Key points to cover:
1. Is this a fixed price or an estimate? What's the change process?
2. Who specifically will be building it — junior or senior developers?
3. How often will I see progress?
4. What happens if the scope changes?
5. What's included in the handover at the end?
- Internal link: /solutions/saas-founders
```

**H2: Key takeaways**
```
- UK web app costs range from £8k (simple tool) to £150k+ (complex SaaS)
- Discovery is the most valuable investment you can make before build starts
- Fixed-price only works with a locked scope
- Ask who's building it — seniority matters more than agency size
- Internal link to /contact
```

**End CTA box:**
```
Heading: Want a Straight Answer on What Your Web App Would Cost?
Body:    Book a free 30-minute call. We'll listen to what you're trying
         to build and give you a realistic cost range — no obligation.
CTA:     Book a Free Call
```

---

### BLOG POST 2

```
URL:              /blogs/law-firm-client-portal-development-uk
Title tag:        Law Firm Client Portal: Build Custom vs Buy Off-the-Shelf (UK Guide) | Devibi
Meta description: Considering a client portal for your law firm? This guide compares
                  custom-built portals vs off-the-shelf options like Clio and Actionstep —
                  with UK cost breakdowns and timelines.
Category:         For Law Firms
Target keyword:   law firm client portal uk
Buyer stage:      Consideration
```

**H1:**
```
Law Firm Client Portal: Build Custom or Buy Off-the-Shelf?
A UK Guide for 2026
```

**Intro paragraph:**
```
Every law firm eventually faces the same question: do we buy a client
portal that almost does what we need, or do we build one that does
exactly what we need?

The honest answer depends on your firm's size, your workflow and
how important the client experience is to you. This guide walks through
both options — the costs, the trade-offs and the signs that one
approach makes more sense than the other.
```

**H2: What does a law firm client portal actually do?**
```
Key points to cover:
- Secure client login to view case progress
- Document upload and download (both directions)
- Electronic signatures
- Billing and invoice visibility
- Messaging between client and solicitor
- Automated status updates
- Most firms currently do all of this over email — explain the cost of that
```

**H2: Off-the-shelf options: what's available for UK law firms**
```
Key points to cover:
- Clio — widely used, strong features, US-focused, pricing in USD
- Actionstep — good for mid-size firms, strong workflow tools
- LEAP — popular in UK conveyancing, integrated practice management
- MyCase — US-focused, not widely used in UK
- Honest assessment: these tools are good for 80% of firms.
  The question is whether you're in the 20% that needs something different.
- Cost: typically £50–£200 per user per month
```

**H2: When off-the-shelf is the right choice**
```
Key points to cover:
- Your workflow matches the tool's assumptions
- You have fewer than 20 staff
- You don't need deep integrations with other internal systems
- You want to be up and running within a week
- Budget is under £500/month
```

**H2: When custom development makes more sense**
```
Key points to cover:
- You need integration with a case management system the vendor doesn't support
- Your client experience is a competitive differentiator — you want something
  that looks and works like your firm, not a generic portal
- You need specific workflow automation that off-the-shelf doesn't support
- You're a larger firm (50+ staff) where per-user costs add up
- You've already tried an off-the-shelf tool and it didn't fit
- Internal link: /solutions/law-firms
```

**H2: How much does a custom law firm client portal cost in the UK?**
```
Key points to cover:
Table:
| Scope                           | Typical cost     | Timeline    |
|---------------------------------|------------------|-------------|
| Basic portal (docs, messaging)  | £15,000–£25,000  | 8–10 weeks  |
| Full portal (all features above)| £30,000–£55,000  | 12–16 weeks |
| Portal + AI document tools      | £45,000–£80,000  | 16–20 weeks |
| Ongoing retainer (post-launch)  | £2,000–£5,000/m  | Ongoing     |

- Note: these are UK market rates for senior development teams
- Cheaper options exist — and they tend to produce cheaper results
```

**H2: What to look for when choosing a legal web app developer**
```
Key points to cover:
1. Experience with GDPR and data security (non-negotiable)
2. Fixed-price or time-and-materials — understand the difference
3. Do they do discovery first, or jump straight to build?
4. Who owns the code at the end?
5. What does ongoing support look like?
- Internal link: /services/practical-ai
```

**H2: Key takeaways**
```
- Off-the-shelf is right for most firms — evaluate Clio, Actionstep or LEAP first
- Custom makes sense when you need integrations, differentiation or specific workflows
- Custom portal costs range from £15k–£80k depending on scope
- Always do discovery before committing to a build
```

**End CTA box:**
```
Heading: Thinking About a Custom Client Portal for Your Firm?
Body:    Book a free 30-minute call. We'll tell you whether a custom
         build makes sense for your firm — and if it does, what it
         would cost.
CTA:     Book a Free Discovery Call
```

---

### BLOG POST 3

```
URL:              /blogs/estate-agent-software-uk
Title tag:        Estate Agent Software UK: Custom CRM vs Off-the-Shelf (2026 Guide) | Devibi
Meta description: Comparing off-the-shelf estate agent CRMs like Reapit and Jupix with
                  custom-built software. UK cost guide, timelines and how to decide which
                  is right for your agency.
Category:         For Estate Agents
Target keyword:   estate agent software uk
Buyer stage:      Consideration
```

**H1:**
```
Estate Agent Software UK: Should You Build Custom or Buy Off-the-Shelf?
```

**Intro paragraph:**
```
Most UK estate agents use off-the-shelf software — Reapit, Jupix,
Alto or one of a dozen others. They work well enough. But every
agency that grows past a certain point starts hitting the same wall:
the software doesn't quite fit how the agency works.

This guide is for agencies at that wall. It covers what custom estate
agent software actually involves, what it costs, and the signs that
it's worth building.
```

**H2: What off-the-shelf estate agent software does well**
```
Key points to cover:
- Ready immediately — no development time
- Mature features for standard workflows (listings, viewings, offers)
- Portals integration (Rightmove, Zoopla) built in
- Support teams available
- Named tools: Reapit, Jupix, Alto, Dezrez, SME Professional
- These are genuinely good tools for agencies following standard workflows
```

**H2: Where off-the-shelf software lets agencies down**
```
Key points to cover:
- Rigid workflow — you adapt to the software, not the other way around
- Limited custom reporting — you know what you want to measure, the tool doesn't
- Poor integration with other systems (accountancy software, document tools)
- Per-user pricing that becomes expensive at scale
- No mobile app, or a generic one that doesn't reflect your brand
- Slow development of features your agency specifically needs
```

**H2: What custom estate agent software actually looks like**
```
Key points to cover:
- A CRM built around your sales pipeline, not a generic one
- Automated lead follow-up (new enquiry → instant acknowledgement → agent task)
- Custom reporting dashboard (the metrics your directors actually review)
- Branded client portal (buyers and sellers log in to track progress)
- Mobile app for agents in the field
- Integration with your existing tools (accountancy, e-sign, comms)
- Internal link: /solutions/real-estate
```

**H2: What does custom estate agent software cost in the UK?**
```
Key points to cover:
Table:
| What you're building              | Typical cost     | Timeline    |
|-----------------------------------|------------------|-------------|
| Custom CRM only                   | £20,000–£40,000  | 10–14 weeks |
| CRM + client portal               | £35,000–£60,000  | 14–18 weeks |
| CRM + portal + mobile app         | £55,000–£90,000  | 18–24 weeks |
| AI lead automation added to above | +£10,000–£20,000 | +4–6 weeks  |

- Explain that ongoing maintenance and new features typically cost
  £2,000–£5,000 per month
```

**H2: The hidden cost of off-the-shelf software at scale**
```
Key points to cover:
- At 30 users, Reapit costs approx. £1,500–£3,000/month (£18,000–£36,000/year)
- In 3–5 years that's the cost of a custom build — but you still don't own it
- Custom software is a capital asset; off-the-shelf is an ongoing expense
- Break-even calculation example
```

**H2: Signs it's time to consider a custom build**
```
Key points to cover:
1. You have 20+ staff and per-user costs are significant
2. You've customised your current tool to its limits and it still doesn't fit
3. Your reporting is done manually in spreadsheets because the software can't do it
4. Your competitors are offering a better client experience because of their technology
5. You've been asking your current software vendor for the same feature for two years
- Internal link: /services/web-development
```

**H2: Key takeaways**
```
- Off-the-shelf tools (Reapit, Jupix, Alto) are the right choice for most agencies
- Custom makes sense at scale, with differentiated workflows or specific reporting needs
- Custom estate agent CRM costs £20k–£90k depending on scope
- Custom software is an asset you own — off-the-shelf is an ongoing expense
```

**End CTA box:**
```
Heading: Thinking About Custom Software for Your Agency?
Body:    Tell us what your current software can't do. We'll tell you
         whether a custom build makes sense and what it would cost.
CTA:     Start a Conversation
```

---

### BLOG POST 4

```
URL:              /blogs/ai-for-accounting-firms-uk
Title tag:        AI for UK Accounting Firms: 5 Workflows Worth Automating in 2026 | Devibi
Meta description: UK accounting firms are using AI to cut hours from
                  invoice processing, reporting and client onboarding.
                  Here are the 5 workflows with the highest ROI — and
                  how to build them.
Category:         For Accounting Firms
Target keyword:   ai for accounting firms uk
Buyer stage:      Awareness
```

**H1:**
```
AI for UK Accounting Firms: 5 Workflows Worth Automating in 2026
```

**Intro paragraph:**
```
AI won't replace accountants. But the firms that use it well will
be able to do more — with the same headcount.

That's the practical case for AI in accounting. Not technology for
its own sake. Not fear of being replaced. Just a better way to handle
the repeatable work that currently eats hours your team could spend
on higher-value client work.

These are the five accounting workflows where AI delivers the most
reliable return — based on what we're building for UK firms right now.
```

**H2: Why now — the state of AI in UK accounting in 2026**
```
Key points to cover:
- Most large firms have a digital transformation strategy; most small-to-mid firms don't
- The technology is mature enough to be reliable — LLMs for document work,
  OCR for invoice processing, automation for workflow routing
- The firms that adopt early have a measurable advantage in capacity and margins
- HMRC's Making Tax Digital initiative has already pushed firms toward digital workflows —
  AI is the logical next step
```

**H2: Workflow 1 — Invoice processing and data extraction**
```
Key points to cover:
- The problem: staff manually keying invoice data into accounting software
- The AI solution: OCR + LLM extracts supplier name, amount, VAT, category, date
  and posts directly to Xero/QuickBooks with flagging for exceptions
- Time saved: typically 3–6 hours per week for a practice processing 200+ invoices
- Build vs buy: tools like Dext and AutoEntry do this — but they don't integrate
  with everything and they charge per document. A custom integration can be
  cheaper at scale.
- Cost to build: £8,000–£20,000 for a custom invoice automation tool
```

**H2: Workflow 2 — Automated client reporting**
```
Key points to cover:
- The problem: monthly reports take a day to compile, format and send
- The AI solution: connect to client data sources, generate structured report
  with AI-written commentary, route for partner review, send on approval
- Result: reports go from a full day to 30 minutes of review
- What good looks like: branded PDF, variance analysis, plain-English commentary
  written in your firm's tone
- Internal link: /solutions/accounting-firms
```

**H2: Workflow 3 — Client onboarding and KYC checks**
```
Key points to cover:
- The problem: new client onboarding involves collecting documents,
  running AML checks and setting up the file — all manual
- The AI solution: digital onboarding form → automatic document verification →
  AML check via API → file created in practice management system
- UK regulatory context: MLRO obligations, AML Regulations 2017
- Time saved: typically 2–3 hours per new client
```

**H2: Workflow 4 — Document classification and filing**
```
Key points to cover:
- The problem: emails contain attachments — invoices, bank statements,
  correspondence — that someone has to file manually
- The AI solution: classify incoming documents, file to the right client
  folder automatically, flag anything ambiguous
- This sounds simple but it saves significant time at volume
- Build consideration: this works best as part of a broader client portal
  or document management system
```

**H2: Workflow 5 — Deadline tracking and compliance alerts**
```
Key points to cover:
- The problem: VAT return deadlines, SA deadlines, Companies House filings —
  managed across spreadsheets or a dated practice management system
- The AI solution: automatic deadline extraction from client data,
  escalating alerts to the responsible manager, client portal notifications
- This is low-complexity to build but high-value for compliance risk
- Internal link: /services/practical-ai
```

**H2: Build vs buy — when to use off-the-shelf AI vs custom tools**
```
Key points to cover:
- Buy when: the problem is standard, the tool is mature, per-unit costs are acceptable
  (Dext for invoices, Karbon for workflow, Silverfin for reporting)
- Build when: the workflow is specific to your firm, you need integration with
  systems the vendor doesn't support, or per-unit costs become expensive at scale
- A hybrid often makes sense: use off-the-shelf for commodity tasks,
  build custom for your firm's specific competitive advantage
```

**H2: Key takeaways**
```
- The 5 highest-ROI AI workflows: invoice processing, client reporting,
  onboarding, document filing, deadline tracking
- Most can be built for £8,000–£30,000 as standalone tools
- Start with the workflow that costs your team the most hours per week
- Off-the-shelf tools exist for some of these — evaluate them first
```

**End CTA box:**
```
Heading: Want to Know Which Workflows Are Worth Automating in Your Firm?
Body:    Book a free AI Discovery Call. We'll spend 30 minutes
         understanding your current processes and tell you which
         ones are worth building — and what it would cost.
CTA:     Book a Free AI Discovery Call
```

---

### BLOG POST 5

```
URL:              /blogs/saas-mvp-development-uk
Title tag:        How to Build a SaaS MVP in the UK: Timeline, Cost and Process (2026) | Devibi
Meta description: A practical guide to SaaS MVP development in the UK.
                  What it costs (£25k–£60k), how long it takes (8–12 weeks),
                  and the process that stops it going wrong.
Category:         For SaaS Founders
Target keyword:   saas mvp development uk
Buyer stage:      Awareness
```

**H1:**
```
How to Build a SaaS MVP in the UK: Timeline, Cost and Process (2026)
```

**Intro paragraph:**
```
If you're a UK SaaS founder planning your first or second MVP build,
you'll have two immediate questions: how much will this cost, and how
long will it take?

The honest answer is: it depends on what you're building. But that
answer isn't useful without a framework. This guide gives you that
framework — the phases, the costs, the timeline and the things that
make MVP builds go wrong.
```

**H2: What is an MVP — and what it isn't**
```
Key points to cover:
- MVP = minimum viable product. The smallest thing you can build that
  lets you validate your core assumption with real users
- Not a prototype, not a wireframe, not a pitch deck. Working software.
- Not the full product. Not version 2. The minimum that creates value.
- Common mistake: founders build their "comfortable" version of the MVP,
  not the minimum version. Every extra feature adds cost and time.
- "If you're not embarrassed by your first version, you launched too late"
  — Reid Hoffman
```

**H2: The phases of a SaaS MVP build**
```
Key points to cover:
Phase 1 — Discovery (1–2 weeks, £3,000–£8,000)
  - Define the problem, the user, the core workflow
  - Produce: tech spec, wireframes, risk register, MVP scope document
  - This is not optional. Skip it and you'll pay for it later.

Phase 2 — Design (2–3 weeks, included in build cost or £5,000–£12,000 separate)
  - UI design for every screen in the MVP
  - Signed off by you before build starts
  - Prototype ready for user testing

Phase 3 — Build (6–8 weeks, £25,000–£60,000)
  - Weekly working demos — not just progress updates
  - Core features built, tested and iterated
  - Integration with third-party services (Stripe, SendGrid, etc.)

Phase 4 — QA and Launch (1–2 weeks, included)
  - Cross-device testing
  - Performance and security checks
  - Deployment and monitoring setup
- Internal link: /services/mvp-sprint
```

**H2: How much does SaaS MVP development cost in the UK?**
```
Key points to cover:
Table:
| Type of MVP                      | Cost range        | Timeline     |
|----------------------------------|-------------------|--------------|
| Simple CRUD app, 1 user type     | £20,000–£35,000   | 8–10 weeks   |
| Multi-role app with integrations | £35,000–£60,000   | 10–14 weeks  |
| Complex product with AI features | £60,000–£100,000  | 14–20 weeks  |

- Why UK rates are higher than offshore — seniority, communication, quality
- Why offshore is often false economy for MVPs (explain rework costs)
- Fixed-price vs time-and-materials consideration
```

**H2: The 5 reasons SaaS MVPs go over budget**
```
Key points to cover:
1. Scope wasn't locked before build started
2. "Just one more feature" syndrome — each feels small, together they're massive
3. Changing direction mid-build (discovery phase prevents this)
4. Poor communication — weekly demos catch misalignment early
5. Junior team that needs senior oversight (hidden rework cost)
```

**H2: How to choose a SaaS development agency in the UK**
```
Key points to cover:
1. Fixed-price or time-and-materials? Understand the implications.
2. Do they do discovery first? (Red flag if no)
3. How often will you see working software?
4. Who specifically is building it — ask for CVs
5. Do they have relevant SaaS case studies? Ask to speak to a reference.
- Internal link: /solutions/saas-founders
```

**H2: Key takeaways**
```
- UK SaaS MVP costs: £20k–£100k depending on complexity
- Timeline: 8–20 weeks from discovery to launch
- Discovery is the most important phase — don't skip it
- Scope, scope, scope — lock it before build starts
- Weekly demos catch problems before they become expensive
```

**End CTA box:**
```
Heading: Planning a SaaS MVP Build?
Body:    Book a free 30-minute call. We'll look at your idea, tell you
         how we'd approach the MVP scope and give you a realistic
         cost and timeline estimate.
CTA:     Book a Free Call
```

---

### BLOG POST 6

```
URL:              /blogs/add-ai-to-web-app-uk
Title tag:        How to Add AI to Your Web App or SaaS Product (UK Guide 2026) | Devibi
Meta description: A practical guide to adding AI features to your web app or SaaS product.
                  What to build first, what it costs, and when to use APIs vs custom models.
                  UK-focused.
Category:         For SaaS Founders
Target keyword:   add ai features web app uk
Buyer stage:      Awareness
```

**H1:**
```
How to Add AI to Your Web App or SaaS Product (2026 Guide)
```

**Intro paragraph:**
```
Most SaaS founders know they should be adding AI to their product.
Most aren't sure where to start. And most are worried about building
something that feels like a gimmick rather than a feature users
will actually pay for.

This guide cuts through the noise. Here's what AI features are
worth building, how to decide which to build first, and what
you should expect to pay for them in the UK.
```

**H2: The AI features SaaS users actually use**
```
Key points to cover:
- Not every AI feature is worth building. The ones that get used are:
  1. Smart search (semantic search over the product's own data)
  2. Automated summaries and reports
  3. Predictive suggestions (next action, recommended content)
  4. AI writing assistance (in-app, context-aware)
  5. Anomaly detection and alerts
- The ones that tend to disappoint: generic chatbots, AI-generated content
  nobody reads, features that replicate free tools like ChatGPT
```

**H2: AI feature 1 — Smart search**
```
Key points to cover:
- What it is: semantic search over your product data using embeddings
- Why it's worth building: users expect it, it reduces support volume,
  it's a genuine retention driver
- How it works: user query → embedding → vector similarity search → ranked results
- Complexity: medium. Typically 3–6 weeks to build properly.
- Cost: £8,000–£20,000 depending on data volume and complexity
- Tools: OpenAI embeddings, Pinecone or Supabase pgvector, Claude for reranking
```

**H2: AI feature 2 — Automated summaries and reports**
```
Key points to cover:
- What it is: AI that takes structured data from your product and generates
  a readable summary or report
- Why it's worth building: saves users time, adds visible value,
  easy to demonstrate in a demo
- Examples: weekly digest email, monthly performance summary, meeting notes
- Complexity: low-to-medium. Often 2–4 weeks.
- Cost: £5,000–£15,000
- Models: Claude is strong here for structured, accurate prose
```

**H2: AI feature 3 — Predictive suggestions**
```
Key points to cover:
- What it is: based on user behaviour or data patterns, suggest the next action
- Examples: "You usually run this report on Fridays", "3 tasks are overdue",
  "This lead matches your best customers"
- Why it's worth building: high-value feature for power users, differentiates
  from competitors quickly
- Complexity: high. Requires training data and careful UX design.
- Cost: £20,000–£50,000 depending on complexity
```

**H2: AI feature 4 — Contextual writing assistance**
```
Key points to cover:
- What it is: in-app AI that helps users write, within the context of your product
- Examples: email drafting in a CRM, proposal generation in a sales tool,
  case note drafting in a legal tool
- Why it's worth building: directly saves user time, high perceived value
- Complexity: low-to-medium. 2–5 weeks.
- Cost: £6,000–£15,000
- Key consideration: it should use your product's context, not just a
  generic ChatGPT box
- Internal link: /services/practical-ai
```

**H2: How to decide which AI feature to build first**
```
Key points to cover:
Framework — score each candidate feature on:
1. Time saved per user per week (higher = better)
2. Complexity of build (lower = better for first feature)
3. Visibility — can the user see and feel the AI working?
4. Stickiness — does it make the product harder to leave?

Start with the feature that scores highest on (1) and (3)
and lowest on (2). That's your AI pilot.
- Internal link: /solutions/saas-founders
```

**H2: API vs custom model — what's the difference and which do you need?**
```
Key points to cover:
- API (OpenAI, Anthropic Claude, etc.): fastest to build, reliable, pay-per-use.
  Right for 90% of product AI features.
- Fine-tuned model: train on your data, lower per-call cost at scale,
  better accuracy for specific tasks. Worth it at high volume (1M+ calls/month).
- Custom model from scratch: almost never worth it for a product company.
  Requires data science team and significant data assets.
- Practical advice: start with APIs. Consider fine-tuning only when
  you have the usage data to justify it.
```

**H2: What does AI feature development cost in the UK?**
```
Key points to cover:
Table:
| Feature                    | Complexity | Typical cost      | Timeline  |
|----------------------------|------------|-------------------|-----------|
| Smart search               | Medium     | £8,000–£20,000    | 3–6 weeks |
| Automated summaries        | Low-Med    | £5,000–£15,000    | 2–4 weeks |
| Predictive suggestions     | High       | £20,000–£50,000   | 6–12 weeks|
| Writing assistance         | Low-Med    | £6,000–£15,000    | 2–5 weeks |
| Anomaly detection          | High       | £15,000–£40,000   | 5–10 weeks|
| Full AI Pilot (scoped)     | Varies     | £15,000–£40,000   | 6–10 weeks|
```

**H2: Key takeaways**
```
- The AI features worth building: smart search, automated summaries,
  writing assistance. Start there.
- Use APIs (OpenAI, Claude) to build fast. Consider fine-tuning later.
- Score features on time saved, build complexity and user visibility.
- AI pilots typically cost £15k–£40k in the UK.
- The worst AI features are ones that replicate free tools. Build something
  only possible with your product's data.
```

**End CTA box:**
```
Heading: Want to Add AI to Your Web App?
Body:    Book a free 30-minute call. Tell us what your product does
         and we'll suggest the two or three AI features that would
         deliver the most value to your users — and what each would cost.
CTA:     Book a Free AI Discovery Call
```
