export type Guide = {
  slug: string;
  type: "product" | "metrics" | "behavioral" | "strategy" | "execution";
  title: string;
  intro: string;
  whyAsked: string;
  looksLike: string[];
  approach: { title: string; detail: string }[];
  frameworks: string[]; // framework slugs
  timing: string;
  strongExample: { prompt: string; answer: string; why: string[] };
  mistakes: string[];
  checklist: string[];
};

export const PROCESS = {
  title: "How PM interviews work",
  intro:
    "Most APM and PM loops follow the same shape. Knowing the shape lets you spend your prep time where it counts.",
  stages: [
    { name: "Recruiter screen", length: "20 to 30 min", what: "Your story, why PM, why this company, logistics. Have a 60 second pitch ready." },
    { name: "Hiring manager or phone screen", length: "30 to 45 min", what: "One product or behavioral question plus questions about your background and projects." },
    { name: "Onsite or virtual loop", length: "3 to 5 rounds, 45 min each", what: "A mix of product sense, analytical or metrics, execution, strategy, and behavioral. Each round is scored separately." },
    { name: "Team match and offer", length: "varies", what: "Some companies match you to a team after the loop. Be ready to ask smart questions about the team." },
  ],
  rounds: [
    { type: "Product sense", signal: "Do you understand users and create good products?", share: "Most common round" },
    { type: "Metrics and analytics", signal: "Can you define success and diagnose changes with data?", share: "Common at every company" },
    { type: "Execution", signal: "Can you prioritize, make tradeoffs, and ship?", share: "Common at Meta, Amazon, Microsoft" },
    { type: "Strategy", signal: "Can you think about markets, competition, and where to play?", share: "More common for senior roles, still appears for APM" },
    { type: "Behavioral", signal: "Leadership, teamwork, conflict, ownership, learning.", share: "Present in every loop" },
  ],
  whatInterviewersScore: [
    "Structure: can they follow your thinking?",
    "User focus: do you start from a real person and a real problem?",
    "Judgment: do you make a choice and explain the tradeoff?",
    "Data sense: do you know how you would measure it?",
    "Communication: are you clear, concise, and collaborative?",
  ],
  tips: [
    "Treat it as a conversation. Pause after each step and check in.",
    "Write your structure on the board or say it aloud first, so the interviewer knows the plan.",
    "It is fine to take 30 seconds to think. Say so.",
    "Always end with a recommendation. Interviewers remember endings.",
    "Practice out loud. Typing and speaking use different skills.",
  ],
  plan: [
    { week: "Week 1", focus: "Learn the process, frameworks, and answer guides. Do 3 product questions." },
    { week: "Week 2", focus: "Metrics and execution. Do 2 questions per type and review feedback." },
    { week: "Week 3", focus: "Behavioral story bank and strategy. Run your first full mock." },
    { week: "Week 4", focus: "Two full mocks, fix your weakest criterion, and rehearse company specific prep." },
  ],
};

export const GUIDES: Guide[] = [
  {
    slug: "product-sense",
    type: "product",
    title: "Product Sense Answers",
    whyAsked: "Product sense is the closest thing to the real job. They want to see whether you start from a person with a real problem, make a choice between options, and explain what you gave up.",
    intro: "Show that you can find a real user problem and shape a thoughtful solution. This is the round most people fear and the one where structure helps most.",
    looksLike: [
      "Design a product for X.",
      "How would you improve Google Maps?",
      "You are the PM for Instagram Stories. What would you build next?",
      "Design an alarm clock for the blind.",
    ],
    approach: [
      { title: "Clarify (1 min)", detail: "Ask about goal, platform, and users. Two or three questions at most." },
      { title: "Segment and choose a user (2 min)", detail: "List a few groups, pick one, and justify the choice." },
      { title: "Pain points (2 min)", detail: "Walk the user's journey and pick the most important problem." },
      { title: "Solutions (3 min)", detail: "Give three different ideas, compare, and pick one." },
      { title: "Define it and measure it (2 min)", detail: "Sketch the core experience, name a success metric and a risk." },
    ],
    frameworks: ["product-sense-flow", "circles", "jobs-to-be-done", "rice"],
    timing: "About 10 minutes of your own talking in a 30 to 45 minute round. Expect follow ups.",
    strongExample: {
      prompt: "How would you improve Google Maps for people who walk in a new city?",
      answer:
        "Quick clarifying questions: is the goal more engagement, or a better experience for walkers? I will assume the goal is helping walkers feel confident and keep using Maps on trips. Three user groups: tourists on short trips, new residents, and business travelers between meetings. I will focus on tourists, because they are in an unfamiliar place, have the most uncertainty, and rely on Maps most. Their journey has four parts: planning, finding the route, walking it, and discovering things nearby. The biggest pain is walking: the blue dot is hard to read between tall buildings, and people stop often to check direction. I would consider three solutions. One, a live view mode with arrows on the camera feed. Two, audio guidance that describes landmarks, such as turn left at the red bakery. Three, a safety aware route that avoids empty streets at night. I would pick landmark guidance first, because it solves the most frequent problem, works with the phone in a pocket, and needs only data Maps already has. The trade off is that landmark quality varies by city, so I would launch in a few dense cities. Success: fewer reroutes per trip and a higher completion rate for walking trips. Guardrail: do not raise the number of crashes or app battery complaints.",
      why: [
        "It names a goal before starting.",
        "It picks one user and gives a reason.",
        "The problem comes from the journey, not from a guess.",
        "The three solutions are different in kind.",
        "It ends with a decision, a tradeoff, and a metric.",
      ],
    },
    mistakes: [
      "Designing for everyone.",
      "Listing features with no user problem behind them.",
      "Giving only one solution.",
      "Never saying which one you would build and why.",
      "Talking for ten minutes without checking in.",
    ],
    checklist: ["Goal clarified", "One user chosen with a reason", "One main problem named", "Three different solutions", "A recommendation with a tradeoff", "A metric and a guardrail"],
  },
  {
    slug: "metrics",
    type: "metrics",
    title: "Metrics and Analytics Answers",
    whyAsked: "Every PM is judged on numbers. They want to see that you can say what success means, pick a metric that is hard to fake, and stay calm when a number moves for no obvious reason.",
    intro: "Show that you can define success and debug a number. Interviewers look for clear thinking about what a metric means and what it can hide.",
    looksLike: [
      "How would you measure the success of Netflix Profiles?",
      "Daily active users dropped 8%. What do you do?",
      "Which metrics would you track for a ride sharing driver app?",
      "An experiment improves clicks but lowers revenue. Do you ship?",
    ],
    approach: [
      { title: "Understand the product and goal", detail: "Say what the product does for users and the business." },
      { title: "Choose a north star", detail: "One metric that reflects value delivered." },
      { title: "Add inputs and guardrails", detail: "Two or three levers and a couple of metrics that must not get worse." },
      { title: "For drops: check data, then external, then internal causes", detail: "Rule out data errors first, then segment to find where the change lives." },
      { title: "Decide what you would do", detail: "Tie the numbers to an action." },
    ],
    frameworks: ["metrics-framework", "metric-drop-diagnosis", "pirate-metrics", "launch-decision"],
    timing: "Spend about two minutes framing, then go deep on one or two metrics. Do the math out loud if asked.",
    strongExample: {
      prompt: "Daily active users of a food delivery app dropped 8% week over week. What do you do?",
      answer:
        "First I confirm the definition of daily active user and whether the drop is real: I check logging and dashboards for a recent change. Then I look at timing: sudden, which suggests a release or outage, or gradual, which suggests a trend or competitor. Next I segment: platform, country, new versus returning users, and acquisition channel. Suppose the drop is concentrated in returning users on Android. That points to a release problem, so I check crash rates and app store reviews for the latest version. I would also check external causes like holidays or a competitor promotion. If crashes explain it, I would push a fix and watch daily actives recover. If not, I would look at the order funnel for friction, such as a new checkout step. I would report the cause, the fix, and how I would prevent a repeat, with an alert on crash rate by version.",
      why: [
        "It checks data quality first.",
        "It segments before guessing.",
        "Hypotheses are ranked and testable.",
        "It ends with an action and a prevention step.",
      ],
    },
    mistakes: [
      "Listing many metrics with no priority.",
      "Using vanity metrics like total downloads.",
      "Skipping guardrails.",
      "Guessing causes before segmenting.",
      "Not saying what you would do with the answer.",
    ],
    checklist: ["Goal stated", "One north star", "Inputs and guardrails", "Segmentation plan for drops", "Clear recommendation"],
  },
  {
    slug: "behavioral",
    type: "behavioral",
    title: "Behavioral Answers",
    whyAsked: "Past behavior is the best predictor they have. They listen for what you personally did, how you worked with others, and what you changed after it went wrong.",
    intro: "Show who you are through real stories. Interviewers are checking ownership, collaboration, learning, and how you handle pressure.",
    looksLike: [
      "Tell me about a time you disagreed with a teammate.",
      "Describe a project that failed.",
      "Tell me about a time you influenced without authority.",
      "Why product management?",
    ],
    approach: [
      { title: "Pick a story from your bank", detail: "Choose one with real stakes, a clear role for you, and a result." },
      { title: "Set the scene quickly", detail: "Two sentences of situation and task." },
      { title: "Spend time on the action", detail: "Say what you did and why, in order, using I." },
      { title: "Land the result", detail: "Give a number or a concrete outcome." },
      { title: "Reflect", detail: "Say what you learned or what you would change." },
    ],
    frameworks: ["star"],
    timing: "Two minutes per story. Longer answers lose the room.",
    strongExample: {
      prompt: "Tell me about a time you disagreed with a teammate.",
      answer:
        "On a course project, our team was building a mobile app and the lead developer wanted to build a full chat feature first. I believed we should ship a simple booking flow, because our interviews showed that was the main user need. My task was to make the case without turning it into a fight. I asked him to walk me through his reasoning and learned he was worried about retention. I then shared the interview data and proposed a compromise: launch booking first and add a lightweight chat after two weeks, with a clear check on whether users asked for it. He agreed. We shipped booking on time, and in testing 9 of 10 users completed it. Chat came later and was smaller than planned. I learned to start by understanding the worry behind a position before arguing with the position.",
      why: [
        "The conflict is specific and low drama.",
        "The action shows listening, data, and compromise.",
        "The result is concrete.",
        "It ends with a lesson.",
      ],
    },
    mistakes: [
      "Using we throughout.",
      "Blaming the other person.",
      "A story with no result.",
      "Choosing a story where nothing was at stake.",
      "Memorizing so tightly that you sound scripted.",
    ],
    checklist: ["Story fits the question", "I statements", "A real conflict or challenge", "A measurable result", "A lesson learned"],
  },
  {
    slug: "strategy",
    type: "strategy",
    title: "Strategy Answers",
    whyAsked: "Strategy questions test whether you can zoom out. They want a clear view of the market, an honest read of the company's strengths, and a recommendation you will commit to.",
    intro: "Show that you can think about markets, competitors, and company advantage, and still land on a clear recommendation.",
    looksLike: [
      "Should Spotify launch a podcast studio?",
      "How would you compete with TikTok?",
      "Should Uber enter the grocery delivery market?",
      "What should Netflix do about password sharing?",
    ],
    approach: [
      { title: "Clarify the company and the goal", detail: "Mission, strengths, and what success means." },
      { title: "Understand the market", detail: "Size, growth, customers, and competitors." },
      { title: "Generate options", detail: "Two or three paths, including doing nothing." },
      { title: "Evaluate", detail: "Customer need, company advantage, cost, and risk." },
      { title: "Recommend and plan", detail: "Pick one, name the first steps, and say how you would test it." },
    ],
    frameworks: ["strategy-framework", "jobs-to-be-done", "rice"],
    timing: "Spend about a third of your time on options and evaluation. The recommendation matters most.",
    strongExample: {
      prompt: "Should a ride sharing company launch a grocery delivery service?",
      answer:
        "The company's goal is to grow revenue per user and driver earnings. The grocery delivery market is large and growing, but incumbents are strong and margins are thin. I see three options: launch our own grocery service, partner with an existing grocery app, or keep focusing on rides. Our advantages are a large driver network, many users, and strong logistics. Our gaps are inventory, store relationships, and cold chain handling. Launching our own is high risk. Partnering uses our driver network with less capital. I would recommend a partnership pilot in two cities, where drivers pick up orders from partner stores during slow ride hours. I would measure orders per driver hour, driver earnings uplift, and customer repeat rate, with a guardrail on ride wait times. If the pilot shows positive contribution margin within six months, I would expand and consider deeper integration.",
      why: [
        "It ties the idea to company strengths.",
        "It weighs more than one option.",
        "It recommends a low risk first step.",
        "It defines success and a guardrail.",
      ],
    },
    mistakes: [
      "Recommending something that ignores company strengths.",
      "Skipping competitors.",
      "Offering a plan with no test.",
      "Staying neutral and never choosing.",
    ],
    checklist: ["Goal and company advantage", "Market and competitors", "At least two options", "A recommendation", "Risks and first step"],
  },
  {
    slug: "execution",
    type: "execution",
    title: "Execution Answers",
    whyAsked: "PMs rarely have enough time or people. They want to see how you prioritize, say no, handle a launch risk, and keep a team moving when things slip.",
    intro: "Show that you can prioritize, make tradeoffs with limited time and people, and get things shipped.",
    looksLike: [
      "You have three features and one engineering team. How do you decide?",
      "A launch is two weeks away and a key feature is behind. What do you do?",
      "How would you decide whether to ship an experiment with mixed results?",
      "Tell me how you would handle a critical bug the day before launch.",
    ],
    approach: [
      { title: "Clarify goal and constraints", detail: "Deadline, team size, risk, and who is affected." },
      { title: "List the options", detail: "Include cutting scope, delaying, adding help, and shipping as is." },
      { title: "Compare with a simple method", detail: "Impact, effort, risk, or RICE." },
      { title: "Decide and communicate", detail: "Say who you would tell, how, and what you would ask of them." },
      { title: "Follow up", detail: "Define what you will monitor and when you will revisit." },
    ],
    frameworks: ["rice", "launch-decision", "five-whys", "metric-drop-diagnosis"],
    timing: "Be brisk. Interviewers want a decision and a plan, not a long analysis.",
    strongExample: {
      prompt: "A key feature is two weeks behind and launch is in two weeks. What do you do?",
      answer:
        "I first confirm why it is late: scope grew, a dependency slipped, or estimates were off. Then I list options: delay the launch, cut the feature to a smaller version, add help, or ship without it. I check what the launch is for. If a marketing date or partner is fixed, I protect the date and cut scope. I would ask the team for the smallest version that still delivers the main user value, and I would move the rest to a follow up release. I would tell leadership and partners now, with the new plan and the risk, rather than waiting. I would add a daily check in until launch and set a go or no go review three days before. After launch, I would run a short retro on how we estimated.",
      why: [
        "It diagnoses before deciding.",
        "It considers several options.",
        "It protects the goal, not the plan.",
        "It covers communication and follow up.",
      ],
    },
    mistakes: [
      "Saying the team should work harder.",
      "Hiding bad news until late.",
      "Choosing without naming the tradeoff.",
      "Ignoring stakeholders.",
    ],
    checklist: ["Cause understood", "Several options", "Clear decision and tradeoff", "Stakeholder communication", "Monitoring and follow up"],
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}

export const CHEATSHEET = [
  { type: "Product sense", spine: "Clarify, user, problem, three solutions, pick, metric.", opener: "Let me confirm the goal and a few constraints before I start." },
  { type: "Metrics", spine: "Goal, north star, inputs, guardrails, action.", opener: "I will start with what success means for users and the business." },
  { type: "Metric drop", spine: "Define, data check, external, internal, segment, hypotheses, action.", opener: "First I want to confirm the drop is real." },
  { type: "Behavioral", spine: "Situation, task, action (I), result, lesson.", opener: "A good example is when..." },
  { type: "Strategy", spine: "Goal, market, options, fit and risk, recommend, test.", opener: "Let me start with the company's goal and strengths." },
  { type: "Execution", spine: "Clarify, options, compare, decide, communicate, follow up.", opener: "I would first understand why this happened." },
];
