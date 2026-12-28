import type { GuideDraft } from "../guides";

const DATE = "2026-12-28";

export const usernameGuides: GuideDraft[] = [
  {
    slug: "how-to-find-social-media-accounts-by-username",
    title: "How to Find Social Media Accounts by Username Accurately",
    description: "Find the social media accounts you created under a handle, separate real matches from look-alikes, and confirm each one before you change or close it.",
    date: DATE,
    body: `Most people reuse a handle for years. A gaming tag from school turns into a forum name, then a photo account, then a music profile you have not opened since. Searching that username across platforms is a fast way to rebuild the list. Getting an accurate result takes a bit more care than typing a name into a box, because a matching handle is a lead, not a proof. This guide walks through a method that keeps the list accurate and keeps the search focused on accounts that are actually yours.

## Collect the handles you actually used
Start with the records you control rather than with memory alone. Your password manager, saved browser logins, and old welcome emails usually list the exact handle you registered. Search your mailbox for words such as welcome, confirm your account, or verify your email. Write down each variation, including the ones with an underscore, a trailing number, or a different capitalisation. Many services treat a handle as case-insensitive, but some show it differently in the profile address.

Keep display names separate from usernames. A display name is the friendly label people see above a profile and can contain spaces or emoji. The username is the unique part of the profile address. A search is only accurate when it uses the username.

## Run one handle at a time
Enter a single handle in the OSINTScan username search and wait for the results to finish. Each check requests a public profile address on one platform and compares the response with known signals for a real profile and for a missing one. Results arrive as each check completes, so the list grows while you watch. Running one handle at a time makes it easy to see which variation produced which match.

When you have more than one variation, repeat the search for each and keep the results in separate notes. A handle that matches on many platforms is not necessarily the one you used most. Popular words and short names are registered by many different people.

## Read each result as a lead
A possible match means a public page answered the way a real profile usually answers. It does not mean the profile belongs to you, and it does not show anything the platform keeps private. Open each promising result on the official website by typing the address yourself. Look for something only you would recognise: a post you remember, a photo you took, a link to your own site, or the account appearing in your signed-in settings.

An inconclusive or unavailable result is not a no. Platforms change their pages, require sign-in for some views, or limit automated requests. For services that matter to you, check directly in the app or website instead of relying on the scan.

## Rule out look-alikes
Look-alike accounts are the most common source of error. Someone else may have registered your handle years before you, or picked it up after you renamed your account. A profile with your handle but a different language, location, or posting history is probably not yours. Leave it alone. Reporting or contacting an account only because it shares your handle can cause trouble for a stranger.

If you suspect someone is impersonating you, gather what you can see from your own position and use the platform's impersonation report. Each major platform publishes its own process and evidence requirements.

## Turn the list into actions
For each confirmed account, decide whether to keep, tidy, or close it. Keep accounts you use, and review what they show to visitors while you are signed out. Tidy accounts you want to keep but rarely use: remove an old phone number, replace an outdated bio, and turn on two-step verification. Close accounts you no longer need through the platform's own deletion process, after exporting anything you want to keep.

Write down the date of each change. Search results and cached pages can lag behind, so a profile you deleted today may still show up in a search engine for a while.

## Repeat the check occasionally
Accounts appear in surprising places: a sign-in you created to comment once, a shopping site, a fitness app. Running your main handles every few months keeps the list current. If you change your primary username, check both the old and new handle so you know which links still point at you and which now belong to someone else.`,
  },
  {
    slug: "username-osint",
    title: "Username OSINT: How Handle Searches Work and How to Use Them Responsibly",
    description: "How username OSINT tools check public profile addresses, why results need verification, and how to use handle searches for self-audits and authorised research.",
    date: DATE,
    body: `Username OSINT is the practice of checking where a handle appears across public websites. OSINT stands for open-source intelligence: information anyone can reach without special access. A username is a useful starting point because people often reuse the same one, and because most platforms place it in a predictable profile address. Understanding how these searches work makes it easier to read the results correctly and to use them for the right purposes.

## How a handle search works
Most platforms publish profiles at an address that contains the username, such as a path ending in the handle or a subdomain named after it. A username search tool keeps a list of those address patterns. For each platform, it substitutes the handle into the pattern, requests the page, and compares the response with what the platform returns for a real profile and for a missing one.

Good rules check more than one signal. A status code alone is not enough, because many modern sites return the same success code for every address and only show a not-found message after the page loads. Reliable rules look for text that appears only on a real profile and text that appears only on a missing one. OSINTScan uses rules from the open WhatsMyName project, which records both signals for each site.

## Why results can be wrong
Even well-maintained rules go stale. A platform redesigns its profile page, adds a sign-in wall, or starts challenging automated traffic. When that happens, a check can report a profile that does not exist or miss one that does. This is why results are labelled with confidence and why inconclusive results are kept separate from confirmed signals.

A correct technical result can still be the wrong account. Short or common handles are used by thousands of people. Two profiles with the same handle on different platforms say nothing, on their own, about whether one person controls both.

## Use it for the right purpose
Handle searches are well suited to auditing your own footprint, checking where your organisation's brand name is registered, and authorised security research where the scope is agreed in writing. They are not suited to tracking, identifying, or contacting private people who have not agreed to it. Combining handle results with other details to build a profile of a private individual can cause real harm and may break platform rules or the law where you live.

OSINTScan is designed for the first use. It does not store your searches, it does not collect information beyond the public profile response, and its guides focus on reviewing and securing accounts you control.

## Verify before you act
Treat every match as a lead. Open the profile on the official site by typing the address yourself rather than following a link. Look for evidence that ties the account to you: content you remember, a link to a site you run, or the account appearing in your own signed-in settings. Keep unclear results on a separate list rather than acting on them.

If you are researching on behalf of an organisation, record where each finding came from and when you checked it. Public pages change, and a note made at the time is more reliable than a later recollection.

## Reduce what a handle search reveals about you
The same technique anyone else can use on your handle is a good way to see your own exposure. Run your main usernames and note which profiles show personal details such as a location, an employer, or a phone number. Remove what you no longer want to share. Consider using different handles for accounts that you want to keep separate, such as a professional profile and a gaming account.

Finally, close accounts you no longer use. A dormant profile with an old bio and a reused handle is one of the easiest ways for someone to connect parts of your life you would rather keep apart.`,
  },
  {
    slug: "username-search-vs-username-availability",
    title: "Username Search vs. Username Availability: Key Differences",
    description: "A username search looks for existing public profiles; an availability checker tells you whether a handle is free to register. Learn when to use each.",
    date: DATE,
    body: `Two kinds of tools look similar on the surface. You type a handle, and they show a list of platforms with a status next to each one. They answer different questions, though, and mixing them up leads to wrong conclusions. A username search asks whether a public profile already exists at a handle. An availability checker asks whether you could register that handle today.

## What a username search tells you
A username search requests the public profile address for a handle on each platform and looks for signs of a real profile. When the signs are present, it reports a possible match. It is built for reviewing a footprint: finding accounts you created, checking what they show, and deciding what to keep or close.

A match means a public page exists. It does not show private information, and it does not prove who runs the account.

## What an availability checker tells you
An availability checker is built for someone choosing a new name, often for a brand or a project. It tries to tell you whether the handle is free so you can claim it consistently across services. Some of these tools query a platform's registration form, and some infer availability from the profile address.

A handle can be unavailable without any public profile. Platforms reserve words, block handles of suspended or deleted accounts, and hold back names that look like their own brand. A handle can also look free on the profile address while the registration form still rejects it.

## Why the answers can disagree
Say you search the handle brightfield. A username search finds no public profile on a platform. An availability checker for the same platform says the name is taken. Both can be right: the account may be private, deactivated, suspended, or reserved. The reverse also happens. A profile page appears, but the platform would let you register a slightly different capitalisation of the same handle.

Because the two tools measure different things, use the one that matches your question instead of treating either result as final.

## Which one to use
Use a username search when you want to know where your own handle is already in use: during a privacy review, before deleting old accounts, or when you suspect someone is using a handle close to yours. OSINTScan is a username search built for that kind of self-audit.

Use an availability checker when you are about to create accounts under a new name and want them to match. Then confirm on each platform by starting its sign-up process, because only the platform's own form gives a definitive answer.

## A note on privacy
Neither kind of tool needs your password, and neither should ask for one. Be cautious with any service that wants you to sign in to a platform through it in order to check a name. Run checks only on handles you own or are authorised to research, and verify anything important on the official website.`,
  },
  {
    slug: "whatsmyname-alternative-web-tool",
    title: "Best Free WhatsMyName Alternatives for Online Username OSINT",
    description: "Free alternatives to WhatsMyName for username searches, compared by how they run, what they check, and which suits a personal footprint review.",
    date: DATE,
    body: `WhatsMyName is an open project that maintains a list of websites and the rules needed to tell whether a username has a public profile on each one. Its data is published under a Creative Commons licence and is used by several other tools, including OSINTScan. If you are looking for an alternative, it helps to know whether you want a different interface to similar data, or a tool built on a different dataset altogether.

## The WhatsMyName web app
The project runs its own web app, which searches its dataset directly in your browser. It is the most direct way to use the data and is updated alongside the project. It suits researchers who want the full list of sites the project maintains, including categories that a self-audit tool may leave out.

## OSINTScan
OSINTScan uses a reviewed subset of the WhatsMyName data for personal footprint reviews. Rules that depend on sign-up or password-reset forms, that look up archived or deleted content, or that cover adult services are left out. The remaining checks request public profile addresses only. Results stream into the page as each check completes, with confidence labels and export options, and the site's guides explain how to verify, secure, or close what you find. It runs in the browser without an account.

## Sherlock
Sherlock is a long-running open-source command-line tool written in Python. It keeps its own list of sites and checks them from your computer. Because it runs locally, you control the network it uses and can script it into larger workflows. It needs a working Python installation and some comfort with the terminal. Its detection rules differ from WhatsMyName's, so the two tools can return different results for the same handle.

## Maigret
Maigret started as a fork of Sherlock and grew a much larger site list. It can read details from profiles it finds and look for further usernames or links, and it produces reports in several formats. That extra depth makes it popular with investigators, and it also makes it slower and more likely to run into rate limits. For a personal review, its additional profile parsing is more than most people need.

## Blackbird
Blackbird is another open-source command-line tool. It draws on WhatsMyName data and adds its own features, including searches by email address on some platforms. Like Sherlock and Maigret, it runs locally and is aimed at people comfortable with Python tools.

## How to choose
Pick a browser tool when you want a quick, private check of your own handles without installing anything. Pick a command-line tool when you need to automate searches, control the network path, or work with the results in scripts. Whatever you choose, check the project's own documentation for current features and site coverage, since all of these tools change over time.

Remember that every tool in this list reports public signals. None of them proves that an account belongs to a particular person. Verify matches on the official website, and use any of them only on handles you own or are authorised to research.`,
  },
  {
    slug: "best-username-search-tools-osint-comparison",
    title: "Top 7 Free Username Search & OSINT Tools Compared (2026)",
    description: "Seven free username search and availability tools compared by purpose, setup, privacy, and accuracy, with advice on which suits a personal footprint review.",
    date: DATE,
    body: `Free username tools fall into two groups. Search tools look for public profiles that already exist under a handle. Availability tools tell you whether a handle is free to register. Within the search group, some run in a browser and some run on your own computer. This comparison covers seven widely used free options and what each is best at. Features change, so check each project's own documentation before relying on a detail.

## How we compared them
We looked at five questions. What question does the tool answer: existing profiles or availability? Where does it run: browser or local command line? How does it decide that a profile exists? What does it do with your search? And how much setup does it need? We did not rank tools by the number of sites they claim, because a longer list is not more useful if many checks are stale or noisy.

## 1. OSINTScan
A browser-based username search built for personal footprint reviews. It uses a reviewed subset of the open WhatsMyName dataset, keeping checks that request public profile addresses and dropping ones that rely on sign-up forms, archives, or adult services. Results stream in as checks complete, with confidence labels, filters, and CSV or JSON export. No account is needed, and searches are not stored. Best for: checking your own handles and following up with the site's verification and cleanup guides.

## 2. WhatsMyName web app
The official web interface of the WhatsMyName project, searching the project's full dataset. It is maintained alongside the data and suits researchers who want every site the project tracks. Best for: broad coverage straight from the source.

## 3. Sherlock
An open-source Python command-line tool with its own list of sites. It runs from your machine and is easy to script. Best for: technical users who want local control and automation.

## 4. Maigret
A Sherlock fork with a much larger site list, profile parsing that can uncover linked usernames, and report generation. It takes longer to run and can trigger rate limits. Best for: in-depth authorised investigations.

## 5. Blackbird
An open-source command-line tool that uses WhatsMyName data and adds extra search modes, including some email-based checks. Best for: users who already work with Python tools and want an alternative interface.

## 6. Namechk
A web service for checking whether a handle or domain name is available to register. It is built for brand and project naming rather than footprint reviews. Best for: choosing a new name you want to claim everywhere.

## 7. Instant Username Search
Another availability-focused web tool that checks many social and web platforms as you type. Best for: quickly testing candidate names before registering them.

## Which should you use?
For a personal privacy review, a browser search tool is the quickest start: you can run your old handles in a few minutes and verify the results on each platform. For automated or large-scale authorised work, a command-line tool gives you more control. For naming a new project, use an availability checker and then confirm on each platform's sign-up page.

## Accuracy is a shared limitation
Every tool here depends on platforms behaving predictably, and platforms change. Expect some false positives, especially on sites that return a normal page for missing profiles, and some missed accounts on sites that hide profiles behind sign-in. Treat results as leads, confirm them on the official site, and remember that a matching handle never proves that two accounts belong to the same person.`,
  },
  {
    slug: "osint-methodology",
    title: "OSINT Investigation Methodology: Ethics, Verification & Rigor",
    description: "A practical method for open-source research: define a lawful purpose, collect carefully, verify every lead, record sources, and minimise harm.",
    date: DATE,
    tool: { href: "/how-it-works", label: "See how OSINTScan checks public profiles" },
    body: `Open-source intelligence means drawing conclusions from information anyone can reach. The material is public, but the method still matters. A careless search produces wrong conclusions, and a search without a clear purpose can harm people who never agreed to be studied. This guide sets out a simple, repeatable method that works for personal footprint reviews and for authorised professional research.

## Start with a purpose and a scope
Write down the question you are trying to answer and why you are entitled to answer it. Auditing your own accounts is a clear purpose. So is checking where your organisation's brand is registered, or testing an organisation's exposure under a signed agreement. Tracking or identifying a private person without a lawful basis is not.

Then set limits: which identifiers you will search, which sources you will use, and when you will stop. A written scope keeps the work focused and makes it easier to explain later.

## Collect only what you need
Public does not mean harmless. Collect the minimum needed to answer your question. For a footprint review, that is usually the platform name, the profile address, and a note of what is visible. Avoid copying personal details you do not need, and never collect information about other people simply because it appears next to what you are looking for.

Use sources directly where possible. Visit the official website rather than a third-party copy, and note when a source requires sign-in, since that information is not public in the same sense.

## Verify every lead
Most errors in open-source research come from treating a lead as a fact. A matching username, a similar photo, or a shared location are all leads. Look for independent confirmation: a link from one account to another that the owner published, consistent details across sources, or, for your own accounts, the profile appearing in your signed-in settings.

Be especially careful with automated results. Tools can misread pages that have changed, and a correct technical match can still be a different person with the same handle. Record your confidence level next to each finding.

## Record sources as you go
Note the address, the date and time you checked it, and what you saw. Public pages change and disappear. A note made at the time is far more reliable than memory, and it lets someone else check your work. Store notes securely and delete them when the purpose is complete.

## Consider the people involved
Ask what could happen if your findings were shared or misread. Could they expose someone to harassment? Could a wrong match damage an innocent person's reputation? When the answer is yes, slow down, verify further, and limit who sees the results. Never contact or confront someone on the basis of an unverified match.

## Respect platforms and the law
Follow each website's terms of use and avoid techniques that bypass access controls, such as using leaked credentials or exploiting sign-up forms to test whether an account exists. Laws on data collection and privacy differ between countries. If you work professionally, get advice on the rules that apply to you.

## Close the loop
For a personal review, finish by acting on what you found: secure the accounts you keep, close the ones you do not, and remove details you no longer want to share. For professional work, report findings with their confidence levels and sources, and recommend proportionate fixes. A good method ends with less unnecessary exposure, not more collected data.`,
  },
];
