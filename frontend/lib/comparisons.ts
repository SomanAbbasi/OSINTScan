export type Comparison = {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** First publication of the URL. */
  published: string;
  intro: string;
  columns: [string, string, string];
  rows: { dimension: string; values: [string, string, string] }[];
  sections: { heading: string; body: string[] }[];
  limitations: string[];
};

export const COMPARISON_DATE = "2026-12-28";

export const COMPARISONS: Comparison[] = [
  {
    slug: "sherlock-vs-maigret",
    title: "Sherlock vs. Maigret: How the Two Username Search Tools Compare",
    description: "Sherlock and Maigret compared: how each checks usernames, setup, depth of results, speed, and when a browser tool such as OSINTScan is a better fit.",
    date: COMPARISON_DATE,
    published: "2026-09-20",
    intro: "Sherlock and Maigret are two of the best-known open-source username search tools. Both run from the command line and check whether a handle has a public profile across many websites. They share a history, since Maigret began as a fork of Sherlock, but they have grown in different directions. This comparison is based on each project's public documentation and on how their detection approaches work; check each project for current features before relying on a detail.",
    columns: ["Sherlock", "Maigret", "OSINTScan"],
    rows: [
      { dimension: "How it runs", values: ["Python command-line tool on your computer", "Python command-line tool on your computer", "Web browser, no installation"] },
      { dimension: "Site list", values: ["Its own maintained list", "A much larger list derived from and extending Sherlock's", "Reviewed subset of the open WhatsMyName dataset"] },
      { dimension: "Depth", values: ["Reports where a profile appears to exist", "Can parse found profiles for extra details and linked usernames", "Reports public profile signals with confidence labels"] },
      { dimension: "Speed and rate limits", values: ["Fairly quick for its list size", "Slower because of the larger list and extra parsing", "Results stream in as each check completes"] },
      { dimension: "Output", values: ["Terminal output and files", "Several report formats", "In-page results with CSV, JSON, and PDF export"] },
      { dimension: "Best for", values: ["Scripting and local control", "In-depth authorised investigations", "Reviewing your own handles quickly"] },
    ],
    sections: [
      {
        heading: "How Sherlock checks a username",
        body: [
          "Sherlock keeps a list of websites and, for each, a rule describing how to tell a real profile from a missing one. Depending on the site, that rule may rely on the HTTP status code, on an error message that appears for missing profiles, or on where the site redirects. Because the tool runs locally, you choose the network it uses and can build it into scripts.",
          "Rules based only on a status code are vulnerable to sites that return the same success response for every address and show a not-found message later. Those sites can produce false positives until the rule is updated.",
        ],
      },
      {
        heading: "What Maigret adds",
        body: [
          "Maigret extends the idea with a much larger site list and profile parsing. When it finds a profile, it can read details from the page and look for further usernames or links, then search for those too. It can produce reports in several formats.",
          "That extra depth is useful for professional investigations with a clear, authorised scope. It also means longer runs and more requests, which makes rate limits and blocks more likely. For a personal footprint review, the additional parsing is usually more than you need.",
        ],
      },
      {
        heading: "Where a browser tool fits",
        body: [
          "Both tools need a working Python environment and some comfort with the terminal. If your goal is to check your own handles and act on the results, a browser tool removes that setup. OSINTScan uses reviewed rules from the WhatsMyName project, which record both a signal for a real profile and a signal for a missing one, and leaves out checks that rely on sign-up forms, archives, or adult services.",
          "Whichever tool you choose, results are leads. Confirm each match on the official website and remember that a shared handle does not prove two accounts belong to the same person.",
        ],
      },
    ],
    limitations: [
      "Command-line tools can use custom proxies or network settings, which a public web tool does not offer.",
      "No unauthenticated tool can verify profiles hidden behind sign-in or interactive challenges; those need a manual check.",
      "Site lists change frequently in all three projects, so coverage for a particular platform can differ from what is described here.",
    ],
  },
  {
    slug: "whatsmyname-vs-sherlock",
    title: "WhatsMyName vs. Sherlock: Detection Rules and False Positives Compared",
    description: "How WhatsMyName's two-sided detection rules differ from Sherlock's, why that affects false positives, and what it means for your username search results.",
    date: COMPARISON_DATE,
    published: "2026-09-20",
    intro: "WhatsMyName and Sherlock both maintain lists of websites and rules for detecting whether a username has a public profile. The way those rules are written affects how often each produces false positives. This comparison explains the difference in plain terms and what it means when you read results.",
    columns: ["WhatsMyName", "Sherlock", "OSINTScan"],
    rows: [
      { dimension: "What it is", values: ["Open dataset of sites and detection rules, plus a web app", "Open-source command-line tool with its own rules", "Browser tool using reviewed WhatsMyName rules"] },
      { dimension: "Rule structure", values: ["Expected response and text for a real profile, and for a missing one", "One detection method per site: status code, error message, or redirect", "WhatsMyName's two-sided rules"] },
      { dimension: "False-positive resistance", values: ["Higher, because both signals must agree", "Varies by rule; status-only rules are most exposed", "Higher, with inconclusive results reported separately"] },
      { dimension: "Licence", values: ["Creative Commons BY-SA data", "Open-source licence", "Uses WhatsMyName data under its licence"] },
    ],
    sections: [
      {
        heading: "Why the shape of a rule matters",
        body: [
          "The most common source of false positives is a page that looks successful but is not a real profile. Many modern sites return a normal response for any address and only show a not-found message once the page loads. A rule that only checks for a successful response will report a profile that does not exist.",
          "WhatsMyName rules record both sides: what a real profile returns, including text that only appears on one, and what a missing profile returns. A result counts as a match only when the response fits the first description and not the second. That makes it harder for a generic page or a challenge screen to be mistaken for a profile.",
        ],
      },
      {
        heading: "Where Sherlock's approach is strong",
        body: [
          "Sherlock's per-site methods are simple and fast, and for many sites they work well. Its command-line design makes it easy to script, and its large community helps keep rules current. Where a site's behaviour is predictable, a single well-chosen signal is enough.",
        ],
      },
      {
        heading: "How OSINTScan uses the WhatsMyName rules",
        body: [
          "OSINTScan uses a reviewed subset of the WhatsMyName dataset. Rules that depend on sign-up or password-reset forms, archived or deleted content, or adult services are left out, so each remaining check requests a public profile address only. When a response does not clearly fit either side of a rule, the result is reported as inconclusive rather than as a match.",
        ],
      },
    ],
    limitations: [
      "Any rule can go out of date when a site changes its pages; all of these projects depend on ongoing maintenance.",
      "A correct technical match shows that a public profile exists, not who controls it.",
    ],
  },
  {
    slug: "username-osint-tools",
    title: "Username OSINT Tools Compared: Web Scanners vs. CLI Utilities",
    description: "Browser username scanners, command-line OSINT tools, and handle availability checkers compared by purpose, setup, privacy, and accuracy.",
    date: COMPARISON_DATE,
    published: "2026-09-22",
    intro: "Username tools fall into three broad groups: browser scanners, command-line utilities, and availability checkers. They overlap, but each is designed for a different job. Picking the right group matters more than picking a particular tool within it.",
    columns: ["Browser scanners", "Command-line tools", "Availability checkers"],
    rows: [
      { dimension: "Main question", values: ["Where does this handle already have a public profile?", "Same, with automation and deeper analysis", "Can I register this handle?"] },
      { dimension: "Examples", values: ["OSINTScan, WhatsMyName web app", "Sherlock, Maigret, Blackbird", "Namechk, Instant Username Search"] },
      { dimension: "Setup", values: ["None; open a web page", "Python environment and terminal", "None; open a web page"] },
      { dimension: "Control", values: ["Limited to the tool's options", "Full control over network, scripting, and output", "Limited to the tool's options"] },
      { dimension: "Best for", values: ["Personal footprint reviews", "Authorised professional research", "Naming a new brand or project"] },
    ],
    sections: [
      {
        heading: "Choosing by the question you are asking",
        body: [
          "If you want to know where your own handle is already in use so you can review or close old accounts, a browser scanner gets you there fastest. If you need to run many searches, combine results with other data, or control how requests are made, a command-line tool is the better fit. If you are choosing a new name, an availability checker answers a different question entirely, and you should confirm on each platform's sign-up page.",
        ],
      },
      {
        heading: "Privacy considerations",
        body: [
          "Check what a web tool does with your search. OSINTScan does not log or store search inputs. Command-line tools run on your own machine, so your search stays local, but the sites you check still see the requests. Be cautious with any service that asks you to sign in to another platform through it or asks for a password.",
        ],
      },
      {
        heading: "Accuracy across all three",
        body: [
          "Every tool depends on platforms behaving predictably. Expect some false positives and some missed profiles, especially on sites that hide profiles behind sign-in. Treat results as leads, verify them on the official website, and never treat a shared handle as proof of identity.",
        ],
      },
    ],
    limitations: [
      "Public tools cannot see private profiles, deleted accounts, or information held inside a service.",
      "Tool features and site coverage change often; check each project's documentation for current details.",
    ],
  },
];

export function getComparisonBySlug(slug: string) {
  return COMPARISONS.find((comparison) => comparison.slug === slug);
}
