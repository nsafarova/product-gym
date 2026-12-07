export type QType = "product" | "metrics" | "behavioral";

export type Question = {
  id: string;
  type: QType;
  level: 1 | 2 | 3;
  prompt: string;
  hint: string;
};

export const TYPE_LABEL: Record<QType, string> = {
  product: "Product sense",
  metrics: "Metrics",
  behavioral: "Behavioral",
};

export const CRITERIA = [
  { key: "structure", label: "Structure", help: "A clear framework and logical order" },
  { key: "user", label: "User focus", help: "Names real users, needs, and pain points" },
  { key: "tradeoffs", label: "Tradeoffs", help: "Weighs options and explains the choice" },
  { key: "metrics", label: "Metrics", help: "Defines how success is measured" },
  { key: "communication", label: "Communication", help: "Concise, clear, and easy to follow" },
] as const;

export type CriterionKey = (typeof CRITERIA)[number]["key"];

export const LEVELS = [
  {
    id: 1,
    title: "PM Basics",
    blurb: "What PMs do and how to answer a first interview question.",
    lesson: [
      {
        heading: "What a PM actually does",
        body: "A product manager decides what to build and why, then works with design and engineering to ship it. You do not need to code or hold an MBA. You need to understand users, set priorities, and communicate clearly.",
      },
      {
        heading: "A simple answer structure",
        body: "Clarify the question, name the user, list their problems, pick one to solve, propose a solution, then say how you would measure success. Saying your structure out loud at the start makes you easier to follow.",
      },
      {
        heading: "What interviewers look for",
        body: "They check for structure, user focus, tradeoffs, metrics, and communication. Those are the five scores you get after each practice answer.",
      },
    ],
  },
  {
    id: 2,
    title: "Product Sense",
    blurb: "Design and improve products starting from the user.",
    lesson: [
      {
        heading: "Start with a user segment",
        body: "Do not design for everyone. Pick one segment, say why, and describe their goal and the moment they feel pain. A narrow user makes the rest of your answer sharper.",
      },
      {
        heading: "Generate options, then choose",
        body: "Offer two or three solutions, compare them on user value and effort, and recommend one. The comparison is where tradeoff points come from.",
      },
      {
        heading: "Close with success",
        body: "End by naming one primary metric and one guardrail metric, so you show you care about the outcome and about side effects.",
      },
    ],
  },
  {
    id: 3,
    title: "Metrics",
    blurb: "Define success and diagnose changes in numbers.",
    lesson: [
      {
        heading: "Pick a north star",
        body: "Choose one metric that reflects the value users get, such as weekly active users who complete the core action. Then add inputs that drive it and guardrails that protect against harm.",
      },
      {
        heading: "Diagnose a drop",
        body: "Check data quality first, then segment by time, platform, geography, and user type. Form hypotheses, rank them by likelihood and impact, and say how you would test each.",
      },
      {
        heading: "Show your judgment",
        body: "State what you would do with the answer. A metric that does not change a decision is not worth tracking.",
      },
    ],
  },
];

export const QUESTIONS: Question[] = [
  // Level 1, basics (behavioral and light product sense)
  { id: "b1", type: "behavioral", level: 1, prompt: "Tell me about a time you led a project without formal authority.", hint: "Use situation, task, action, result. Be specific about your role." },
  { id: "b2", type: "behavioral", level: 1, prompt: "Describe a time you disagreed with a teammate. How did you resolve it?", hint: "Show respect for the other view and how you reached a decision." },
  { id: "b3", type: "behavioral", level: 1, prompt: "Tell me about a product you built or worked on that you are proud of.", hint: "Explain the user problem, your contribution, and the outcome." },
  { id: "b4", type: "behavioral", level: 1, prompt: "Describe a time you failed. What did you learn?", hint: "Own the mistake and show what changed afterward." },
  { id: "b5", type: "behavioral", level: 1, prompt: "Why do you want to be a product manager?", hint: "Connect your past experience to what PMs actually do." },
  { id: "b6", type: "behavioral", level: 1, prompt: "Tell me about a time you used data to make a decision.", hint: "Name the data, the decision, and what happened." },
  { id: "b7", type: "behavioral", level: 1, prompt: "Describe a time you had to influence stakeholders who disagreed with you.", hint: "Show how you understood their goals and built alignment." },
  { id: "p1", type: "product", level: 1, prompt: "What is your favorite product and how would you improve it?", hint: "Pick a user, name a real pain point, propose one improvement." },
  { id: "p2", type: "product", level: 1, prompt: "Pick an app you use daily. Who is it for and what problem does it solve?", hint: "Be precise about the user and the job they hire the product for." },
  { id: "m1", type: "metrics", level: 1, prompt: "How would you measure the success of a messaging app?", hint: "Pick one primary metric, a few inputs, and a guardrail." },

  // Level 2, product sense
  { id: "p3", type: "product", level: 2, prompt: "Design a product to help people find parking in a busy city.", hint: "Segment users first, then pick one and design for them." },
  { id: "p4", type: "product", level: 2, prompt: "How would you improve Google Maps for people who commute by public transit?", hint: "Describe the commuter journey and where it breaks down." },
  { id: "p5", type: "product", level: 2, prompt: "Design a fitness app for busy parents.", hint: "Think about time, energy, and what motivates this group." },
  { id: "p6", type: "product", level: 2, prompt: "Design an alarm clock for deep sleepers.", hint: "Define what a deep sleeper needs and what existing alarms miss." },
  { id: "p7", type: "product", level: 2, prompt: "How would you improve the experience of ordering food delivery for a group?", hint: "Look at coordination pain: choosing, splitting, paying." },
  { id: "p8", type: "product", level: 2, prompt: "Design a product to help college students manage their money.", hint: "Pick a specific student segment and a specific moment of need." },
  { id: "p9", type: "product", level: 2, prompt: "How would you improve LinkedIn for new graduates?", hint: "Focus on the job seeker journey and the biggest drop off." },
  { id: "p10", type: "product", level: 2, prompt: "Design a feature that helps people learn a new language with a short daily habit.", hint: "Tie the design to retention and a clear learning outcome." },
  { id: "p11", type: "product", level: 2, prompt: "You are a PM for a video streaming service. How would you help users decide what to watch?", hint: "Explore why choice overload happens and test small solutions." },
  { id: "p12", type: "product", level: 2, prompt: "Design a smart water bottle. Who is it for and why would they buy it?", hint: "Justify the user need before the features." },

  // Level 3, metrics
  { id: "m2", type: "metrics", level: 3, prompt: "Daily active users on a social app dropped 10% this week. How would you investigate?", hint: "Check data first, then segment, hypothesize, and prioritize." },
  { id: "m3", type: "metrics", level: 3, prompt: "How would you define success for a new ride sharing feature for airport trips?", hint: "Name a north star, inputs, and guardrails such as safety." },
  { id: "m4", type: "metrics", level: 3, prompt: "Your team wants to add a paid tier. What metrics would you track?", hint: "Cover conversion, retention, revenue, and harm to free users." },
  { id: "m5", type: "metrics", level: 3, prompt: "How would you measure the health of an online marketplace?", hint: "Balance supply and demand, liquidity, and trust." },
  { id: "m6", type: "metrics", level: 3, prompt: "An A/B test shows higher engagement but lower revenue. What do you do?", hint: "Look for the tradeoff, segment the result, and make a call." },
  { id: "m7", type: "metrics", level: 3, prompt: "How would you measure whether a new onboarding flow is working?", hint: "Define activation, track drop off, and set a time window." },
  { id: "m8", type: "metrics", level: 3, prompt: "Pick a metric to evaluate a customer support chatbot. Why that one?", hint: "Pair a quality metric with a cost or satisfaction guardrail." },
  { id: "m9", type: "metrics", level: 3, prompt: "Notification opt outs doubled after a release. How do you respond?", hint: "Diagnose the cause, weigh engagement against trust, propose a fix." },
  { id: "m10", type: "metrics", level: 3, prompt: "How would you decide whether to launch a feature that helps some users but slows the app for others?", hint: "Quantify the benefit and the cost, segment users, and set a launch rule." },
  { id: "m11", type: "metrics", level: 3, prompt: "What would you track to know if a new search feature is actually helping people find what they need?", hint: "Think success rate, effort to find, and signs of failure like repeat searches." },
];

export function questionsForLevel(level: number) {
  return QUESTIONS.filter((q) => q.level === level);
}

export function getQuestion(id: string) {
  return QUESTIONS.find((q) => q.id === id);
}
