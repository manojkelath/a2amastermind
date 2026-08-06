// Seeds A2A Mastermind with launch content: five authors — one each from
// product, project management, architecture, engineering, and design —
// and one article apiece, all about agentic AI.
//
// Usage:
//   1. Fill in .env.local (copy from .env.local.example) including
//      SANITY_API_TOKEN with Editor/Write access.
//   2. npm run seed
//
// Safe to re-run: documents use fixed _ids and createOrReplace.

import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !token) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_TOKEN in your environment.\n" +
      "Copy .env.local.example to .env.local, fill in your Sanity project details, then re-run `npm run seed`."
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-06-01",
  token,
  useCdn: false,
});

const key = () => Math.random().toString(36).slice(2, 10);

/** Turn a simple outline into Portable Text blocks. */
function toBlocks(sections) {
  return sections.map((s) => {
    if (s.type === "quote") {
      return block("blockquote", s.text);
    }
    if (s.type === "h2") {
      return block("h2", s.text);
    }
    return block("normal", s.text);
  });
}

function block(style, text) {
  return {
    _type: "block",
    _key: key(),
    style,
    markDefs: [],
    children: [{ _type: "span", _key: key(), text, marks: [] }],
  };
}

const categories = [
  { _id: "category-product", title: "Product" },
  { _id: "category-project-management", title: "Project Management" },
  { _id: "category-architecture", title: "Architecture" },
  { _id: "category-engineering", title: "Engineering" },
  { _id: "category-design", title: "Design" },
].map((c) => ({
  _type: "category",
  ...c,
  slug: { _type: "slug", current: c._id.replace("category-", "") },
}));

const authors = [
  {
    _id: "author-priya",
    name: "Priya Nandakumar",
    role: "AI Product Manager",
    bio: "Ships agentic features at a Series C fintech. Previously led growth product at two marketplaces.",
  },
  {
    _id: "author-marcus",
    name: "Marcus Webb",
    role: "AI Project Manager",
    bio: "Runs delivery for a 40-person applied AI team. Recovering Scrum master.",
  },
  {
    _id: "author-elena",
    name: "Elena Kovac",
    role: "AI Architect",
    bio: "Designs multi-agent systems for enterprise workflow automation. Formerly distributed systems at a cloud provider.",
  },
  {
    _id: "author-daniel",
    name: "Daniel Osei",
    role: "AI Engineer",
    bio: "Builds tool-use infrastructure and eval harnesses. Writes most of his agents in TypeScript out of spite.",
  },
  {
    _id: "author-june",
    name: "June Ashworth",
    role: "Product Designer",
    bio: "Designs interfaces for systems that act on their own. Previously worked on trust & safety UX.",
  },
].map((a) => ({
  _type: "author",
  ...a,
  slug: { _type: "slug", current: a._id.replace("author-", "") },
}));

const posts = [
  {
    _id: "post-shipping-agents",
    title:
      "Shipping Agents: How Product Management Changes When the Feature Can Act on Its Own",
    slug: "shipping-agents-product-management",
    author: "author-priya",
    categories: ["category-product"],
    featured: true,
    excerpt:
      "When a feature can take actions instead of just displaying information, the entire product spec — success metrics, edge cases, and rollout plan — has to be rewritten from scratch.",
    body: toBlocks([
      {
        text: "For most of my career, shipping a feature meant shipping a screen. The user looked at something, made a decision, and clicked a button. My job was to make that decision easier. Agentic features break this model completely, because the product no longer waits for the user to click anything — it decides, and then it acts.",
      },
      {
        text: "The first time this really landed for me was during a review of an agent that could reconcile invoices automatically. The traditional spec would have described a screen: here's the invoice, here's the suggested match, here's a confirm button. But the whole point of the feature was to skip that screen for the cases where confidence was high. Which meant the actual product decision wasn't a UI decision at all — it was a threshold. At what confidence level do we let the agent act without a human in the loop? That number is now the most important product decision in the spec, and it isn't something you can A/B test your way into casually, because getting it wrong doesn't just hurt conversion — it does something wrong to someone's books.",
      },
      { type: "h2", text: "Success metrics need a second axis" },
      {
        text: "A normal feature is judged on adoption and task completion. An agentic feature needs both of those plus a trust axis: how often did the agent act correctly without supervision, how often did a human have to intervene, and — critically — how often did the agent do something a human would not have approved of if asked. That last number is the one that kills agentic features in production, and it's rarely instrumented until after the first incident.",
      },
      {
        text: "I've started asking every team building an agentic feature to define an 'undo cost' before writing a single line of the spec. Some actions are cheap to reverse — a draft email can be deleted. Some are not — a payment that's already settled. The undo cost should directly set the autonomy level: fully autonomous, autonomous with notification, or approval-required. Skipping this step is how you end up bolting a confirmation dialog onto a feature after launch, which defeats the point of building an agent in the first place.",
      },
      { type: "h2", text: "The rollout plan is a trust ramp, not a percentage rollout" },
      {
        text: "Traditional rollout: 5%, 25%, 100%, watch the dashboards. Agentic rollout: start with the agent proposing actions and a human approving every one, measure the approval rate, and only widen autonomy once that rate is stable and high across the segments you care about. The percentage of traffic matters less than the percentage of actions taken without a human overriding them.",
      },
      {
        type: "quote",
        text: "The question isn't whether users like the feature. It's whether they'd be comfortable finding out, after the fact, everything the agent did on their behalf.",
      },
      {
        text: "That's the sentence I now put at the top of every agentic spec I write. If the answer is 'they might not be,' the feature isn't ready to ship — no matter how good the model's accuracy numbers look in the eval.",
      },
    ]),
  },
  {
    _id: "post-sprints-without-certainty",
    title: "Sprints Without Certainty: Managing Roadmaps for Agentic Systems",
    slug: "sprints-without-certainty",
    author: "author-marcus",
    categories: ["category-project-management"],
    featured: false,
    excerpt:
      "Story points assume a task takes roughly the same effort every time. Agentic work doesn't behave that way — and pretending it does is why so many AI roadmaps slip.",
    body: toBlocks([
      {
        text: "Every project management method I'd used before agentic AI shared one assumption: that the effort to complete a task is roughly knowable in advance. Estimate, commit, execute, review. It's not a perfect model, but it's stable enough to plan a quarter around. Agentic work quietly violates that assumption, and it took a few bad sprints for me to understand why.",
      },
      {
        text: "The task 'get the agent to correctly handle refund requests' isn't one task. It's an unknown number of tasks, because you don't find out what the agent gets wrong until you run it against real cases, and every fix you make can change how it behaves on cases you'd already solved. Traditional software regresses occasionally. Agentic systems regress constantly, as a side effect of every prompt change, every tool addition, and sometimes every model version bump from the vendor.",
      },
      { type: "h2", text: "Plan around evals, not tickets" },
      {
        text: "The shift that fixed our planning was treating the eval suite as the unit of progress instead of the ticket. A sprint goal became 'move the refund-handling eval from 78% to 90% passing' rather than 'implement refund handling.' This does two things: it makes partial progress visible instead of binary, and it stops engineers from declaring victory the moment the happy path works, because the eval suite is sitting right there refusing to go green.",
      },
      {
        text: "It also changes what a standup update sounds like. 'Yesterday I added three new tool calls' is not that useful. 'Yesterday the eval pass rate held steady at 84% while I added logging' or 'yesterday I found six new failure cases and fixed two of them' tells the team something real about direction.",
      },
      { type: "h2", text: "Build in a regression budget" },
      {
        text: "Because changes to one part of an agent's behavior can quietly break another, I now hold back roughly 20% of every sprint as a regression buffer — time explicitly reserved for the eval failures that show up after a change ships, rather than for new scope. Teams that don't do this end up perpetually behind, because 'finished' work keeps un-finishing itself.",
      },
      {
        type: "quote",
        text: "The roadmap slide that says 'agent launches in Q3' is usually hiding a much more honest slide that says 'we will know how good this agent can get sometime in Q3.'",
      },
      {
        text: "I've stopped promising launch dates for agentic features and started promising eval milestones with a confidence band around the date. It's a harder conversation with stakeholders up front, and a much easier one every sprint after that.",
      },
    ]),
  },
  {
    _id: "post-orchestrator-pattern",
    title:
      "The Orchestrator Pattern: Coordinating Multi-Agent Systems Without Chaos",
    slug: "the-orchestrator-pattern",
    author: "author-elena",
    categories: ["category-architecture"],
    featured: false,
    excerpt:
      "The moment you have more than one agent, you have a distributed system — and it inherits every hard problem distributed systems have, plus a few new ones.",
    body: toBlocks([
      {
        text: "A single agent is a function with a longer, fuzzier body. Multiple agents cooperating on a task are a distributed system, and distributed systems have a well-earned reputation for being where good intentions go to die. The interesting part is which of the old problems carry over unchanged, and which ones agentic systems make worse.",
      },
      {
        text: "State ownership carries over unchanged: exactly one component should be the source of truth for any given piece of state, or you will eventually have two agents disagreeing about what's true and no clean way to resolve it. What gets worse is that agents don't fail loudly. A traditional service throws an exception when it can't complete a call. An agent, especially a well-tuned one, will often just... proceed anyway, with a plausible-sounding rationalization for why it's fine. That's a new failure mode that classic distributed systems design never had to account for.",
      },
      { type: "h2", text: "Why a central orchestrator usually wins" },
      {
        text: "I've built both fully decentralized agent-to-agent systems, where each agent can hand off to any other, and centrally orchestrated ones, where a single orchestrator agent decomposes the task and dispatches to specialist agents. The decentralized version looks more elegant in a diagram and is dramatically harder to debug in production, because there's no single place to look when something goes wrong — the failure is emergent from an interaction between two agents that each behaved reasonably in isolation.",
      },
      {
        text: "The orchestrator pattern trades some of that elegance for a property that matters enormously once real users are involved: legibility. When something goes wrong, you can look at the orchestrator's decision log and see exactly what it decided to do and why, in one place, in order. That log becomes your incident report, your eval dataset, and your onboarding material for new team members, all at once.",
      },
      { type: "h2", text: "Treat agent handoffs like API contracts" },
      {
        text: "The specialist agents in our system don't get to hand each other loose natural-language context. Every handoff goes through a typed schema — the same discipline you'd apply to a service boundary in any other system. It feels bureaucratic when you're prototyping, and it's the single decision that made our system debuggable once it had real traffic, because a malformed handoff fails a schema check instead of silently confusing the next agent in the chain.",
      },
      {
        type: "quote",
        text: "Multi-agent systems don't need less structure than microservices. They need more, because the components are non-deterministic and won't tell you when they're confused.",
      },
      {
        text: "The teams that get burned hardest are the ones who assume agentic architecture is a shortcut around the discipline that distributed systems require. It isn't. If anything, it raises the bar.",
      },
    ]),
  },
  {
    _id: "post-tool-use-new-api",
    title: "Tool Use Is the New API: Designing Interfaces for Agents, Not Humans",
    slug: "tool-use-is-the-new-api",
    author: "author-daniel",
    categories: ["category-engineering"],
    featured: false,
    excerpt:
      "The tools you expose to an agent aren't your existing API with a wrapper on top. They need their own design discipline — because the caller can't read your documentation.",
    body: toBlocks([
      {
        text: "The first version of our internal tool-use layer was, embarrassingly, a thin wrapper over our REST API. Same endpoints, same parameter names, same error codes we'd been returning to human developers for years. It worked in the demo and fell apart within a week of real agent traffic, for reasons that had nothing to do with the model's intelligence and everything to do with the interface design.",
      },
      {
        text: "A human developer reads the error message '422: validation failed on field \"customer_id\"', checks the docs, and fixes their request. An agent reads that same string, has no persistent memory of the docs it skimmed three turns ago, and has to reconstruct the fix from the error text alone, in-context, with a limited number of tokens to spend doing it. If the error message doesn't contain the fix, the agent often just retries the same broken call, sometimes several times, burning tokens and latency on a problem a human would have solved by glancing at a docs page.",
      },
      { type: "h2", text: "Design tools to fail informatively" },
      {
        text: "We rewrote every tool's error path to include, directly in the response, what was wrong and specifically what a valid call looks like — not a link to documentation, the actual corrected shape. 'customer_id must be a UUID, got \"cust_1029\" — did you mean to pass the account's external_id field instead?' That single change cut retry loops in our logs by more than half, because the agent had everything it needed to self-correct in one turn instead of two or three.",
      },
      { type: "h2", text: "Collapse multi-step workflows into single tools" },
      {
        text: "Our human-facing API is properly decomposed: create a draft, add line items, apply a discount, finalize. Good REST design. Terrible agent design, because it multiplies the number of tool calls in a chain, and every additional call is another chance for the agent to lose the plot between steps. We ended up building a parallel, coarser-grained tool layer specifically for agents — create_finalized_invoice(line_items, discount) as one call — that does in one hop what took the human-facing API four.",
      },
      {
        text: "This felt wrong at first, architecturally, because it duplicates logic. It stopped feeling wrong once I reframed it: the agent-facing tool layer isn't a wrapper around our API, it's a different API, for a caller with different failure modes and a different cost model for each round trip.",
      },
      {
        type: "quote",
        text: "You wouldn't design a public API and assume every consumer had read your internal wiki. Stop assuming your agent has, either — even though you wrote the prompt that's supposed to tell it.",
      },
      {
        text: "The teams shipping reliable agentic products right now aren't the ones with the best prompts. They're the ones who treated tool design as its own discipline, with its own review process, separate from the human-facing API it sits next to.",
      },
    ]),
  },
  {
    _id: "post-designing-trust",
    title: "Designing Trust: UX Patterns for Agents That Act Without Asking",
    slug: "designing-trust-agentic-ux",
    author: "author-june",
    categories: ["category-design"],
    featured: false,
    excerpt:
      "When an interface stops asking permission and starts taking initiative, the design problem shifts from 'how do we get a click' to 'how do we earn the right to act unsupervised.'",
    body: toBlocks([
      {
        text: "Most of the design patterns I'd learned over a decade assume the user is the one taking action, and the interface is there to make that action clear, fast, and hard to get wrong. Agentic interfaces flip the relationship: the system is the one taking action, and the interface has to make that trustworthy, legible, and easy to reverse. Those are almost entirely different skills, and I didn't have a name for the second set until I had to build it under deadline.",
      },
      { type: "h2", text: "Show your work before you're asked to" },
      {
        text: "The instinct when an agent completes a task successfully is to get out of the way — no modal, no summary, just the result. That's the right instinct for the tenth time a user sees a given action. It's the wrong instinct for the first time, because trust in an agent isn't built by the outcome alone, it's built by the user understanding how the outcome was reached. We added a lightweight, dismissible 'here's what I did and why' trace to every autonomous action for its first several occurrences, then let users opt into hiding it once they'd seen enough to trust the pattern.",
      },
      { type: "h2", text: "Undo has to be a first-class surface, not a settings toggle" },
      {
        text: "For agentic actions, undo isn't a nice-to-have recovery path — it's the thing that makes autonomy acceptable in the first place. We stopped treating it as an edge case buried two menus deep and started surfacing it directly in the notification that told the user the agent had acted: the undo button lives in the same breath as the confirmation, not somewhere else. If undo requires effort to find, users won't trust the system enough to let it act unsupervised in the first place, which quietly defeats the entire point of building the agent.",
      },
      {
        text: "We also learned to distinguish 'undo' from 'stop this from happening again.' Those are different user intents that got conflated in our first version — someone reversing one bad decision doesn't necessarily want to turn off autonomy entirely, and someone turning off autonomy doesn't necessarily need every past action reversed. Giving those two intents separate, clearly labeled controls cut confused support tickets substantially.",
      },
      { type: "h2", text: "Calibrate confidence language honestly" },
      {
        text: "It's tempting to have the agent describe every action in the same confident voice, because it reads better in a demo. It's also dishonest, and users notice the mismatch the first time an agent is wrong with the same tone it uses when it's right. We now vary the interface's language with the model's actual confidence signal — softer, more hedged phrasing and a lower autonomy default when confidence is low, more direct phrasing only when confidence is genuinely high. It's a small change in copy that does a lot of quiet work in calibrating how much a user should trust any given action.",
      },
      {
        type: "quote",
        text: "You're not designing a feature the user operates. You're designing the terms of a relationship where the system sometimes acts first and explains later — and every design decision either earns that trust or spends it.",
      },
      {
        text: "That reframe changed how our whole team reviewed agentic designs. The critique in review stopped being 'is this clear' and became 'would I be comfortable if this happened to my own account, with no one watching.'",
      },
    ]),
  },
];

async function run() {
  console.log("Seeding categories...");
  for (const doc of categories) {
    await client.createOrReplace(doc);
  }

  console.log("Seeding authors...");
  for (const doc of authors) {
    await client.createOrReplace(doc);
  }

  console.log("Seeding posts...");
  for (const p of posts) {
    await client.createOrReplace({
      _type: "post",
      _id: p._id,
      title: p.title,
      slug: { _type: "slug", current: p.slug },
      excerpt: p.excerpt,
      body: p.body,
      featured: p.featured,
      publishedAt: new Date().toISOString(),
      author: { _type: "reference", _ref: p.author },
      categories: p.categories.map((c) => ({
        _type: "reference",
        _ref: c,
        _key: key(),
      })),
    });
  }

  console.log(
    `\nDone. Seeded ${categories.length} categories, ${authors.length} authors, ${posts.length} posts.\n` +
      "Add cover images to each post from the Studio (/studio) for the full visual effect — seeding skips images since they need real files uploaded."
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
