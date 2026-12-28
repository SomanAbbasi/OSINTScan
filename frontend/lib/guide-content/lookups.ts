import type { GuideDraft } from "../guides";

const DATE = "2026-12-28";

export const lookupGuides: GuideDraft[] = [
  {
    slug: "how-reverse-email-lookup-works",
    title: "How Reverse Email Lookup Works (and What It Can't Tell You)",
    description: "What a reverse email lookup actually checks, why its results are limited, and how to review your own email address exposure safely.",
    date: DATE,
    tool: { href: "/email-lookup", label: "Check your own email exposure" },
    body: `A reverse email lookup starts from an email address and tries to find what is connected to it: public profiles, a profile picture, mentions on web pages, or appearances in known data breaches. The phrase covers a wide range of services, from simple search-engine queries to commercial data brokers. Knowing how these services work helps you judge their results and, more usefully, reduce what your own address reveals.

## The main sources behind a lookup
Most lookups combine a few kinds of public signal. Search engines index pages where an address has been published, such as a contact page, a forum signature, or a document. Public profile services can link a profile picture or a short bio to an address. Breach notification services keep lists of addresses that appeared in known data breaches. Some commercial people-search sites add records bought from data brokers, which is where most of the privacy concern lies.

Some tools also probe sign-up or password-reset forms to see whether a site recognises an address. That technique interacts with the site in a way its owner did not intend, can trigger security alerts for the account holder, and is not something OSINTScan does.

## Why results are incomplete
An email address is not public in the way a profile page is. Most services never display the address of an account holder, so a lookup usually cannot list every account registered with it. Absence of results means little. Breach data only covers breaches that were discovered and shared. People-search records are often outdated, merged from several people, or simply wrong.

Because of this, a reverse email lookup is a weak basis for conclusions about another person. It is much more useful as a way to check your own exposure, where you can verify every result against your own records.

## Check your own address instead
You already have better information about your own address than any lookup service. Search your mailbox for welcome and verification messages to list the services you signed up for. Check your password manager for saved logins. Use a reputable breach notification service, such as Have I Been Pwned, to see whether the address appeared in a known breach, and sign up for alerts.

Then search the web for the address in quotation marks. Note any page that shows it publicly and decide whether you can remove it: update a profile, edit an old post, or ask a site owner to take it down.

## Reduce what your address connects to
Use separate addresses for separate purposes, such as one for banking and important accounts and another for shopping and newsletters. Many email providers support aliases or plus addressing, which let you see which service shared your address. Avoid publishing your main address on public pages; use a contact form or a dedicated address instead.

Review profile picture services linked to your address and remove images you no longer want attached to it. When you close an old account, check whether the service also offers to delete your data, not just deactivate the profile.

## When a people-search site lists you
If a people-search or data broker site shows your email with other personal details, look for its opt-out or removal page. Many publish one, and privacy laws in some places give you a right to request deletion. Expect to repeat the process, since brokers buy and refresh records regularly.

## The safe takeaway
Treat reverse email lookups as a mirror, not a magnifying glass. Use them, and your own records, to see and shrink your own exposure. Do not use them to identify or track other people, and do not trust a result that you cannot verify.`,
  },
  {
    slug: "how-to-check-email-breach-exposure",
    title: "How to Check Email Breach Exposure & Protect Your Accounts",
    description: "Find out whether your email address appeared in a data breach, understand what was exposed, and take the right steps to secure affected accounts.",
    date: DATE,
    tool: { href: "/email-breach-check", label: "Read the email breach check guide" },
    body: `A data breach happens when information held by a company is accessed or published without permission. If you have used the same email address for years, it has very likely appeared in at least one. That alone is not a crisis. What matters is what else was exposed alongside it and whether you reused a password. This guide shows how to check your exposure and what to do about it.

## Check with a reputable breach service
Breach notification services collect data from breaches that have become public and let you search by email address. Have I Been Pwned is the best-known free option and also offers alerts for future breaches. Many password managers and browsers include a similar report for the logins they store. Use the service's own website or app, and be wary of any site that asks for your password to run a check. A breach check never needs it.

Search each address you use, including old ones you still have access to. Note the name of each breach, its date, and the types of data listed.

## Understand what was exposed
Breach listings usually describe the kinds of data involved: email addresses, names, passwords, phone numbers, addresses, dates of birth, or payment details. The risk depends on the combination. An email address and a username alone mostly lead to more spam and phishing. A password, even a hashed one, is more serious if you used it anywhere else. Personal details such as a date of birth can help someone answer security questions or impersonate you.

## Secure the accounts that matter
Start with your email account itself, because it can reset the password of almost everything else. Give it a strong, unique password or a passkey, and turn on two-step verification. Then change the password on the breached service, if you still use it, and on every other service where you used the same or a similar password.

A password manager makes this practical. It generates a unique password for each site and remembers it for you. Once your important accounts use unique passwords, a breach at one service no longer exposes the others.

## Watch for follow-up phishing
Breached addresses attract targeted phishing. Expect messages that mention the breached company, a recent order, or an urgent security problem. Do not follow links in unexpected messages. Open the service directly by typing its address or using its app, and check your account there.

If payment details were exposed, review your statements and contact your bank or card issuer about monitoring or a replacement card. If identity details were exposed, check whether your country offers a credit freeze or fraud alert.

## Close accounts you no longer need
Every dormant account is a possible future breach. When a breach list reminds you of a service you no longer use, sign in, export anything you want to keep, and delete the account through the service's own settings. Then remove its saved login from your password manager so your list stays accurate.

## Make it routine
Turn on breach alerts so you hear about new breaches without searching. Review your password manager's security report every few months. Over time, unique passwords, two-step verification, and fewer old accounts make each new breach much less important.`,
  },
  {
    slug: "email-osint",
    title: "Email OSINT Explained: What an Email Address Reveals and How to Limit It",
    description: "How open-source research uses email addresses, what an address can reveal on the public web, and practical steps to limit your own exposure.",
    date: DATE,
    tool: { href: "/email-lookup", label: "Check your own email exposure" },
    body: `In open-source research, an email address is a strong identifier. People keep the same address for years and use it to sign up for many services. Researchers use addresses to connect public pages, profiles, and breach records. The same techniques show you how exposed your own address is and where to start tidying it up.

## What an address can reveal publicly
The address itself carries information. The part after the at sign shows the provider or, for a custom domain, the organisation or person who owns it. The part before it often contains a name, a birth year, or a handle used elsewhere. A quick web search for the exact address may surface pages where it was published: contact pages, old forum posts, documents, or code repositories.

Some services link a public profile picture or bio to an address. Breach notification services can show that an address appeared in a known breach. Commercial people-search sites may combine all of this with records from data brokers.

## What it does not reveal
Most services never show the address of their users, so there is no reliable public list of every account linked to an address. Email content, contacts, and passwords are private. Techniques that probe sign-up or password-reset forms to test whether an address is registered interact with services in ways their owners did not intend and can alert or worry the account holder. Responsible research avoids them, and OSINTScan does not use them.

## Use these techniques on yourself
Searching your own address is the most useful application. Put it in quotation marks in a search engine and look through the results. Check a breach notification service and sign up for alerts. Review the profile services linked to your address. Then search your mailbox for sign-up messages to list the services you created accounts with.

If your address appears somewhere you did not expect, find out how it got there. An old forum signature, a public calendar invite, or a shared document are common sources, and most can be edited or removed.

## Limit your exposure
Use different addresses for different parts of your life. Keep one private address for banking, health, and account recovery, and use another, or aliases, for shopping, newsletters, and sign-ups. Many providers support aliases or plus addressing so you can see who shared your address.

Avoid publishing your main address on the web. Use a contact form or a separate public address. Remove your address from old profiles and documents you control. When you leave a service, delete the account rather than simply abandoning it.

## Ethics for researchers
If you research email addresses professionally, work within an agreed scope, collect only what you need, and verify every connection before relying on it. A shared address pattern or a similar username is a lead, not proof. Never contact people based on unverified findings, and follow the law and platform rules where you work.

## Next steps
Start with your most important address: secure it with a strong password and two-step verification, check it for breaches, and search for where it appears publicly. Then work through older addresses one at a time.`,
  },
  {
    slug: "how-reverse-phone-lookup-works",
    title: "How Reverse Phone Lookup Works: Carrier, Line Type and Privacy Limits",
    description: "What a reverse phone lookup can and cannot tell you, from number format and line type to directory records, and how to protect your own number.",
    date: DATE,
    tool: { href: "/phone-lookup", label: "Check what your own number reveals" },
    body: `A reverse phone lookup starts from a number and tries to describe it. At its simplest, it reads the number's structure to estimate the country, region, and type of line. More ambitious services add directory listings, caller-ID databases, and records from data brokers. Understanding each layer helps you judge results and protect your own number.

## What the number itself tells you
Phone numbers follow an international numbering plan. The country code identifies the country or region, and in many countries the next digits indicate an area or a type of service, such as mobile, landline, toll-free, or premium rate. Formatting a number in the standard international form makes this easier to read.

These clues are useful but rough. Number portability lets people keep their number when they change carrier, and in many countries when they move. A number that started as a landline in one city may now be a mobile line elsewhere, so carrier and location estimates can be out of date.

## Directories and caller-ID databases
Some lookups check public directories, business listings, and caller-ID databases. Business numbers are often published on purpose and are easy to find. Personal numbers are listed less often, and the records that exist may be old. Caller-ID apps build databases partly from their users' contact lists, which means a number can be labelled with a name its owner never published.

## Data brokers and people-search sites
Commercial people-search sites combine phone numbers with records they buy from data brokers, such as old addresses and relatives' names. Their results are often wrong or merged from different people, and their practices raise real privacy concerns. Many of them provide an opt-out process, and some privacy laws give you a right to request deletion.

## What a lookup cannot do
A reverse lookup cannot see a phone's live location, its call history, or its messages. That information is held by the network operator and protected by law. Be very wary of any service that claims otherwise or asks for payment to track a phone; such offers are usually scams or illegal.

## Check what your own number reveals
Search your number in a few common formats, with and without the country code, and in quotation marks. Note pages that show it: old listings, profiles, documents, or classified ads. Check whether your number appears on people-search sites and use their opt-out pages. Review which of your online accounts show your number publicly or let others find you by it, and change those settings.

## Protect the number itself
Your number is often used for account recovery and two-step codes, which makes it valuable to attackers. Ask your mobile carrier about a port-out PIN or number lock, which makes it harder for someone to move your number to a new SIM. Where possible, use an authenticator app or passkey instead of text-message codes for important accounts.

Treat unexpected calls and texts with care. Caller ID can be faked, so a familiar name on the screen is not proof of who is calling. Call organisations back using the number on their official website.`,
  },
  {
    slug: "phone-osint",
    title: "Phone OSINT Explained: What a Phone Number Reveals and How to Protect It",
    description: "How open-source research treats phone numbers, the limits of public phone data, and the steps that keep your own number from becoming a weak point.",
    date: DATE,
    tool: { href: "/phone-lookup", label: "Check what your own number reveals" },
    body: `A phone number connects many parts of a person's life. It is used to sign in, recover accounts, receive deliveries, and appear in messaging apps. Open-source researchers treat it as a strong identifier for that reason. Knowing what a number reveals in public, and what it does not, helps you protect your own.

## What researchers look at
The number's structure gives the country and often the type of line. Web searches can find pages where it was published, such as business listings, classified ads, or old profiles. Messaging and social apps sometimes let people find an account by number, depending on the account's settings. Caller-ID apps and people-search sites may attach names or other details gathered from contact lists and data brokers.

## The limits of public phone data
Most of this information is incomplete or out of date. Numbers move between carriers and are reassigned to new people after they are given up. A name attached to a number in a caller-ID app may belong to a previous owner or be a nickname from someone's contacts. Live location, call records, and messages are not public at all; they are held by the operator and protected by law.

Responsible research treats a phone result as a lead to verify, not a fact. It also avoids techniques that interact with services in ways they were not built for, such as testing sign-up forms to see whether a number is registered.

## Audit your own number
Search your number in several formats and note any public page that shows it. Check the privacy settings of messaging and social apps you use, especially settings that control who can find you by your number and who can see it on your profile. Look for your number on people-search sites and use their opt-out pages where available.

Then review your accounts that use your number for recovery or two-step codes. Make a list so you know what to update if you change number.

## Reduce your exposure
Avoid publishing your personal number on public profiles, listings, and documents. Use a separate number for selling items or business listings where possible. In app settings, limit who can find you by number and who can see it.

When you give up a number, update it on your accounts first. A reassigned number may receive codes or messages meant for you, and its new owner may be able to use it to reset your accounts.

## Protect against takeover
Ask your carrier about a port-out PIN or number lock. Use an authenticator app, security key, or passkey for important accounts instead of text-message codes. Be cautious with calls and texts that ask for a code you just received; legitimate companies do not ask you to read out one-time codes.

## A healthy routine
Review your number's public exposure once or twice a year, and whenever you change carrier or number. Small steps, such as hiding your number in app settings and adding a carrier PIN, make it far harder for anyone to misuse it.`,
  },
];
