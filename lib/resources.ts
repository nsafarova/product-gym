// Only links that were opened or returned by a search on 2026-12-07.
export const RESOURCES_CHECKED = "December 7, 2026";

export type Resource = { id: string; title: string; by?: string; url: string; note: string };
export type ResourceGroup = { key: string; title: string; verb: string; items: Resource[] };

export const RESOURCE_GROUPS: ResourceGroup[] = [
  {
    key: "books",
    title: "Books to read",
    verb: "Read",
    items: [
      { id: "b-cracking", title: "Cracking the PM Interview", by: "Gayle Laakmann McDowell and Jackie Bavaro", url: "https://www.goodreads.com/book/show/19243347", note: "The standard interview prep text. Covers estimation, behavioral, case and product questions." },
      { id: "b-decode", title: "Decode and Conquer", by: "Lewis C. Lin", url: "https://www.goodreads.com/book/show/20822143", note: "Frameworks for design and metrics questions, including CIRCLES and AARM." },
      { id: "b-inspired", title: "Inspired", by: "Marty Cagan", url: "https://www.goodreads.com/book/show/35249663-inspired", note: "How strong product teams discover and build products customers love." },
      { id: "b-cdh", title: "Continuous Discovery Habits", by: "Teresa Torres", url: "https://www.goodreads.com/book/show/58046715", note: "A weekly habit for talking to customers and choosing what to build." },
      { id: "b-trap", title: "Escaping the Build Trap", by: "Melissa Perri", url: "https://www.oreilly.com/library/view/escaping-the-build/9781491973783/", note: "Why teams ship features without results, and how to focus on outcomes." },
    ],
  },
  {
    key: "newsletters",
    title: "Newsletters to subscribe to",
    verb: "Subscribed",
    items: [
      { id: "n-lenny", title: "Lenny's Newsletter", by: "Lenny Rachitsky", url: "https://www.lennysnewsletter.com/", note: "Product, growth and career advice for product people." },
      { id: "n-pt", title: "Product Talk", by: "Teresa Torres", url: "https://www.producttalk.org/", note: "Weekly articles on product discovery." },
      { id: "n-svpg", title: "SVPG", by: "Silicon Valley Product Group", url: "https://www.svpg.com/", note: "Articles and videos on the product operating model." },
      { id: "n-perri", title: "Melissa Perri's blog", by: "Melissa Perri", url: "https://melissaperri.com/blog", note: "Writing on product management and strategy." },
      { id: "n-rekhi", title: "Sachin Rekhi", by: "Sachin Rekhi", url: "https://www.sachinrekhi.com/", note: "A Substack for product managers on craft in the age of AI." },
      { id: "n-reforge", title: "Reforge blog", by: "Reforge", url: "https://www.reforge.com/blog/", note: "Articles on product, growth and AI leadership." },
    ],
  },
  {
    key: "podcasts",
    title: "Podcasts to listen to",
    verb: "Listened",
    items: [
      { id: "p-lenny", title: "Lenny's Podcast", by: "Lenny Rachitsky", url: "https://podcasts.apple.com/us/podcast/lennys-podcast-product-career-growth/id1627920305", note: "Interviews with product leaders and growth experts." },
      { id: "p-cagan", title: "Product management theater, with Marty Cagan", by: "Lenny's Podcast", url: "https://www.lennysnewsletter.com/p/product-management-theater-marty", note: "A good episode to start with on what real product work looks like." },
    ],
  },
  {
    key: "videos",
    title: "Videos and talks to watch",
    verb: "Watched",
    items: [
      { id: "v-perri", title: "Escaping the Build Trap, talk", by: "Melissa Perri, Mind the Product", url: "https://mindtheproduct.com/escaping-build-trap-melissa-perri", note: "The core idea of the book in a 44 minute talk." },
      { id: "v-pt", title: "Product Talk on YouTube", by: "Teresa Torres", url: "https://www.youtube.com/@producttalkvideos", note: "Videos on continuous discovery and opportunity solution trees." },
    ],
  },
  {
    key: "practice",
    title: "Practice and mock interview tools",
    verb: "Tried",
    items: [
      { id: "t-aced", title: "Aced question bank (formerly Exponent)", url: "https://www.aced.io/questions?role=pm", note: "About 2,000 product manager questions with answers, across many companies." },
      { id: "t-exp", title: "Exponent PM mock interviews", url: "https://www.tryexponent.com/practice/product-management-mock-interviews", note: "Practice with peers, plus an AI interviewer." },
      { id: "t-pramp", title: "Pramp", url: "https://www.pramp.com/", note: "Free live mock interviews with peers. Now hosted on Aced Practice." },
      { id: "t-pmi", title: "The PM Interview", url: "https://thepminterview.com/", note: "Sample questions sorted by category." },
      { id: "t-igo", title: "IGotAnOffer PM interview guides", url: "https://igotanoffer.com/en/advice/role/product-manager", note: "Company guides covering process and sample questions, including Databricks." },
    ],
  },
  {
    key: "people",
    title: "People to follow on LinkedIn",
    verb: "Followed",
    items: [
      { id: "l-cagan", title: "Marty Cagan", by: "Partner, SVPG", url: "https://www.linkedin.com/in/cagan/", note: "Author of Inspired. Posts about product teams and leadership." },
      { id: "l-lenny", title: "Lenny Rachitsky", by: "Lenny's Newsletter and Podcast", url: "https://www.linkedin.com/in/lennyrachitsky/", note: "Product and growth writing, and podcast guests." },
      { id: "l-torres", title: "Teresa Torres", by: "Product Talk", url: "https://www.linkedin.com/in/teresatorres", note: "Author of Continuous Discovery Habits." },
      { id: "l-cohen", title: "Tomer Cohen", by: "Chief Product Officer, LinkedIn", url: "https://www.linkedin.com/in/tomercohen", note: "Worth following if you are targeting LinkedIn product roles." },
    ],
  },
];
