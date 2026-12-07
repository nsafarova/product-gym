export type Framework = {
  slug: string;
  name: string;
  tagline: string;
  useFor: ("product" | "metrics" | "behavioral" | "strategy" | "execution")[];
  when: string;
  steps: { title: string; detail: string }[];
  example: string;
  pitfalls: string[];
};

export const FRAMEWORKS: Framework[] = [
  {
    slug: "product-sense-flow",
    name: "Product Sense Flow",
    tagline: "A simple order for any design or improve question.",
    useFor: ["product"],
    when: "Any prompt like design X, improve Y, or build a product for Z. This is the default spine. Other frameworks plug into its steps.",
    steps: [
      { title: "Clarify and scope", detail: "Ask two or three short questions: what is the goal, which platform, any constraints. State your assumption if the interviewer does not answer." },
      { title: "Pick a user segment", detail: "List three or four groups, choose one, and give a reason. Pick the group with the clearest pain, the biggest size, or the best fit with the company." },
      { title: "Find the problems", detail: "Walk through the user's journey and name three or four pain points. Choose the one that matters most and say why." },
      { title: "Generate solutions", detail: "Offer three ideas that differ in kind, not three versions of one idea. Include one safe idea and one ambitious idea." },
      { title: "Choose and tradeoff", detail: "Compare ideas on user value and effort. Recommend one and name what you are giving up." },
      { title: "Define success", detail: "Name one primary metric and one guardrail metric, and say how you would test the idea first." },
    ],
    example:
      "Prompt: Design a parking app for a busy city. Clarify: goal is to cut time spent searching, mobile first. Segments: daily commuters, weekend visitors, delivery drivers. Pick daily commuters, because they repeat the trip and feel the pain most. Problems: no sense of availability, price surprises, late arrival. Solutions: live availability map, reserve a spot ahead, a price alert. Choose reservations for the highest value, but start with a live map because it needs fewer partners. Success: percent of trips parked within 5 minutes, guardrail on cancelled reservations.",
    pitfalls: [
      "Designing for everyone instead of one segment.",
      "Jumping to features before naming the problem.",
      "Giving three similar solutions so there is nothing to compare.",
      "Forgetting to end with a metric.",
    ],
  },
  {
    slug: "circles",
    name: "CIRCLES",
    tagline: "A longer checklist for product design questions.",
    useFor: ["product"],
    when: "Useful when you want a memorized checklist for open design prompts. Use it as a guide, not a script, since reciting letters sounds robotic.",
    steps: [
      { title: "Comprehend the situation", detail: "Restate the problem, confirm the goal, and clarify scope." },
      { title: "Identify the customer", detail: "Segment users and pick one." },
      { title: "Report customer needs", detail: "List the needs of that user, ordered by importance." },
      { title: "Cut, through prioritization", detail: "Choose the one or two needs to solve and explain the criteria." },
      { title: "List solutions", detail: "Brainstorm three or more ideas." },
      { title: "Evaluate tradeoffs", detail: "Compare the ideas and recommend one." },
      { title: "Summarize", detail: "Recap your recommendation, the metric, and the next step." },
    ],
    example:
      "Use the letters silently. A candidate answering how to improve a food delivery app for groups clarifies the goal, picks office teams as the user, lists needs (agree on a restaurant, split the bill, one pickup), cuts to agreement and splitting, brainstorms a shared cart, a vote, and a bill split, evaluates, and ends with a one line summary.",
    pitfalls: [
      "Naming each letter aloud, which makes you sound scripted.",
      "Spending most of the time on early steps and rushing the solution.",
      "Skipping the summary, which is where the interviewer remembers your answer.",
    ],
  },
  {
    slug: "metrics-framework",
    name: "Metrics Framework",
    tagline: "North star, inputs, and guardrails.",
    useFor: ["metrics"],
    when: "Any question about defining or choosing success metrics for a product or feature.",
    steps: [
      { title: "State the goal", detail: "Say what the product is trying to achieve for users and for the business." },
      { title: "Choose a north star", detail: "Pick one metric that captures value delivered, such as weekly users who complete the core action." },
      { title: "Add input metrics", detail: "Name two or three levers that move the north star, such as activation, frequency, and quality." },
      { title: "Add guardrails", detail: "Name metrics that must not get worse, such as latency, complaints, or revenue." },
      { title: "Say what you would do", detail: "Explain how the numbers would change a decision, and how you would segment them." },
    ],
    example:
      "Prompt: Measure success for a messaging app. Goal: help people stay connected. North star: weekly active conversations with a reply. Inputs: new users who send a first message, messages per user, reply rate. Guardrails: spam reports, crash rate, battery use. Segment by new versus returning users and by region.",
    pitfalls: [
      "Choosing a vanity metric like downloads as the north star.",
      "Listing ten metrics with no priority.",
      "Forgetting guardrails, so a metric can be gamed.",
    ],
  },
  {
    slug: "metric-drop-diagnosis",
    name: "Metric Drop Diagnosis",
    tagline: "A calm checklist for when a number falls.",
    useFor: ["metrics", "execution"],
    when: "Prompts like daily active users dropped 10%, or revenue fell this week.",
    steps: [
      { title: "Clarify the metric and timing", detail: "Confirm the exact definition, the size and timing of the drop, and whether it is sudden or gradual." },
      { title: "Check data quality", detail: "Rule out logging bugs, a dashboard change, or a tracking outage before anything else." },
      { title: "Look at external factors", detail: "Seasonality, holidays, competitor launches, news, and outages." },
      { title: "Look at internal changes", detail: "Releases, experiments, pricing, marketing campaigns, and policy changes." },
      { title: "Segment the data", detail: "Split by platform, geography, user type, acquisition channel, and funnel step to find where the drop lives." },
      { title: "Form and rank hypotheses", detail: "Rank by likelihood and impact, and say how you would test each one." },
      { title: "Recommend an action", detail: "Say what you would do now and what you would monitor." },
    ],
    example:
      "Daily active users dropped 10% last week. Confirm the metric definition and that the drop is week over week. Check logging first. Then compare iOS versus Android, countries, and new versus returning users. Suppose the drop is only on Android after a release. Hypothesis: a crash on launch. Test by checking crash rate by version, then roll back or hotfix and watch daily actives recover.",
    pitfalls: [
      "Guessing causes before checking whether the data is correct.",
      "Looking at only one cut of the data.",
      "Ending without a recommended action.",
    ],
  },
  {
    slug: "rice",
    name: "RICE Prioritization",
    tagline: "Score ideas by reach, impact, confidence, and effort.",
    useFor: ["product", "execution", "strategy"],
    when: "You must choose between several features or projects and want a defensible, simple way to compare them.",
    steps: [
      { title: "Reach", detail: "How many users will this affect in a set period, such as per quarter." },
      { title: "Impact", detail: "How much it moves the goal for each person reached, on a simple scale such as 0.25, 0.5, 1, 2, 3." },
      { title: "Confidence", detail: "How sure you are about your estimates, as a percentage." },
      { title: "Effort", detail: "Total team effort, for example person months." },
      { title: "Calculate", detail: "Score equals reach times impact times confidence, divided by effort. Use it to rank, then apply judgment." },
    ],
    example:
      "Feature A reaches 10,000 users, impact 1, confidence 80 percent, effort 2 person months: score is 10,000 times 1 times 0.8 divided by 2, which is 4,000. Feature B reaches 2,000 users, impact 3, confidence 50 percent, effort 1: score is 3,000. Choose A, but note that B has a higher impact and low confidence, so you could run a small test.",
    pitfalls: [
      "Treating the score as truth instead of a conversation starter.",
      "Using fake precision on rough estimates.",
      "Ignoring strategy, since a high score can still be the wrong bet.",
    ],
  },
  {
    slug: "star",
    name: "STAR for Behavioral Questions",
    tagline: "Situation, Task, Action, Result.",
    useFor: ["behavioral"],
    when: "Any prompt that starts with tell me about a time. Spend most of your words on the action and the result.",
    steps: [
      { title: "Situation", detail: "One or two sentences of context: where, when, and what was at stake." },
      { title: "Task", detail: "Your specific responsibility or goal in that situation." },
      { title: "Action", detail: "What you personally did, in order. Use I, not we. This should be about half your answer." },
      { title: "Result", detail: "The outcome with a number if you have one, then what you learned or would do differently." },
    ],
    example:
      "Situation: our onboarding flow lost 40 percent of users at step two. Task: I owned the fix as the only product person on the team. Action: I interviewed eight users, found that a required field confused them, designed a shorter step with engineering, and ran an A/B test. Result: completion rose from 60 to 72 percent in a month. I learned to test with real users before debating in meetings.",
    pitfalls: [
      "Saying we throughout, so the interviewer cannot tell what you did.",
      "Spending two minutes on the situation and ten seconds on the result.",
      "Choosing a story with no conflict or learning.",
      "Having no numbers or concrete outcome.",
    ],
  },
  {
    slug: "strategy-framework",
    name: "Product Strategy Framework",
    tagline: "Where to play and how to win.",
    useFor: ["strategy"],
    when: "Prompts about whether to enter a market, how to compete, or what a company should do next.",
    steps: [
      { title: "Understand the company and goal", detail: "State the mission, the current strengths, and what success means here." },
      { title: "Analyze the market", detail: "Size, growth, customer segments, and the main competitors." },
      { title: "Identify opportunities", detail: "List two or three strategic options, such as a new segment, product, or business model." },
      { title: "Assess fit and risk", detail: "For each option check customer need, company advantage, and risks." },
      { title: "Recommend and plan", detail: "Pick one, say why, and outline the first steps and how you would know it is working." },
    ],
    example:
      "Should a ride sharing company launch a food delivery service? Goal: grow usage per user. Market: large, with strong incumbents. Options: launch delivery, partner with an existing delivery app, or stay focused. Advantage: existing drivers and users. Risk: thin margins. Recommend a pilot in two cities using existing drivers, with success measured by orders per driver hour and contribution margin.",
    pitfalls: [
      "Naming a strategy without a clear reason it fits this company.",
      "Ignoring competitors.",
      "Skipping risks and how you would test the idea cheaply.",
    ],
  },
  {
    slug: "jobs-to-be-done",
    name: "Jobs to Be Done",
    tagline: "What job is the user hiring this product to do?",
    useFor: ["product", "strategy"],
    when: "When you need a sharper view of user motivation, or when features seem to compete with unexpected alternatives.",
    steps: [
      { title: "Describe the situation", detail: "When does the user feel the need, and what are they trying to get done?" },
      { title: "State the job", detail: "Write it as: when I am in situation X, I want to do Y, so I can achieve Z." },
      { title: "List the alternatives", detail: "What do they use today, including non obvious options and doing nothing." },
      { title: "Find the gaps", detail: "Where do current options fail in time, cost, effort, or emotion." },
    ],
    example:
      "A milkshake sold in the morning is hired by commuters to make a boring drive more interesting and to stay full until lunch. Competitors are bagels and bananas, not other milkshakes. So make it thicker and slower to drink, not sweeter.",
    pitfalls: [
      "Writing a job that is really just a feature description.",
      "Forgetting that the real competitor can be a spreadsheet or doing nothing.",
    ],
  },
  {
    slug: "pirate-metrics",
    name: "AARRR Funnel",
    tagline: "Acquisition, activation, retention, referral, revenue.",
    useFor: ["metrics", "execution"],
    when: "Helpful for finding where a funnel leaks, or for organizing metrics for a product with a user journey.",
    steps: [
      { title: "Acquisition", detail: "How people find the product. Metric: visits or installs by channel." },
      { title: "Activation", detail: "When a user first gets value. Metric: percent completing the key first action." },
      { title: "Retention", detail: "Whether they come back. Metric: day 7 or week 4 retention." },
      { title: "Referral", detail: "Whether they bring others. Metric: invites sent and accepted." },
      { title: "Revenue", detail: "How the product earns. Metric: conversion to paid, average revenue per user." },
    ],
    example:
      "For a language learning app, activation might be finishing the first lesson, retention a lesson in each of the first three weeks, and revenue the percent upgrading to paid. If retention is weak, work on reminders and streaks before spending on acquisition.",
    pitfalls: [
      "Optimizing acquisition while retention is poor.",
      "Using it as a list of vanity metrics instead of a way to find the weakest stage.",
    ],
  },
  {
    slug: "five-whys",
    name: "Five Whys",
    tagline: "Ask why until you find a cause you can act on.",
    useFor: ["execution", "metrics"],
    when: "Root cause analysis for a bug, a missed launch, or an unexpected result.",
    steps: [
      { title: "State the problem", detail: "Write it as a specific, observable fact." },
      { title: "Ask why", detail: "Answer with evidence, not a guess." },
      { title: "Repeat", detail: "Ask why of each answer until you reach a cause you can fix, usually three to five times." },
      { title: "Fix and prevent", detail: "Address the root cause and add a safeguard so it does not recur." },
    ],
    example:
      "Checkout failures spiked. Why? Payments timed out. Why? A new provider call was slow. Why? It ran on every page load. Why? The release flag was left on. Fix: restrict the call to checkout and add a review step for release flags.",
    pitfalls: [
      "Stopping at a symptom or at blaming a person.",
      "Treating guesses as evidence.",
    ],
  },
  {
    slug: "launch-decision",
    name: "Launch or No Launch Decision",
    tagline: "Make a call with a clear rule.",
    useFor: ["execution", "metrics"],
    when: "Prompts about an experiment with mixed results, or a feature that helps some users and hurts others.",
    steps: [
      { title: "Restate the goal", detail: "What was this change meant to improve?" },
      { title: "Check the result quality", detail: "Sample size, test length, and statistical significance." },
      { title: "Compare primary and guardrail metrics", detail: "Did the main metric improve without hurting guardrails?" },
      { title: "Segment", detail: "Look for groups that benefit and groups that lose." },
      { title: "Decide and set a rule", detail: "Launch, iterate, or stop. State the threshold that would change your mind." },
    ],
    example:
      "A test raises engagement by 4 percent but lowers revenue per user by 2 percent. Check that both results are significant, then look at segments. If the revenue drop sits in a small group of heavy buyers, ship to everyone else and keep testing for that group. Agree in advance that a revenue drop beyond 3 percent means rollback.",
    pitfalls: [
      "Declaring a winner without checking significance.",
      "Ignoring guardrail metrics.",
      "Avoiding a decision.",
    ],
  },
];

export function getFramework(slug: string) {
  return FRAMEWORKS.find((f) => f.slug === slug);
}
