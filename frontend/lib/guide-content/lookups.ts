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
Treat reverse email lookups as a mirror, not a magnifying glass. Use them, and your own records, to see and shrink your own exposure. Do not use them to identify or track other people, and do not trust a result that you cannot verify.

## A 20-minute email exposure check
Set a timer and work through these steps for your main address. In the first five minutes, search the exact address in quotation marks on two search engines and note every page that shows it. In the next five, check a breach notification service and write down each breach and the data it involved. Then spend five minutes in your mailbox searching for welcome and verification emails from the last few years, adding each service to a list. Use the final five minutes to secure your mailbox: confirm two-step verification is on, review recovery details, and remove devices you do not recognise.

At the end you will have three short lists: public pages, breaches, and services. Each one points to a clear next step, such as editing a page, changing a reused password, or closing an account.

## Why lookup results about other people are unreliable
People-search results often merge records for people with similar names, attach old addresses to new owners of an email account, or rely on data bought years ago. An address that once belonged to a colleague may now be used by someone else entirely. That is why a reverse lookup is a poor basis for judging another person, and why acting on it can cause real harm. Use it only to understand and reduce your own exposure.

## Common questions
Can someone find my accounts from my email address? They can find pages where the address is published and breaches that included it. Most services do not reveal who has an account, so a full list is not public.

Does deleting old emails help? Deleting messages in your mailbox does not change what other services hold. Focus on closing accounts and removing the address from public pages.

Should I change my email address? Usually not. Securing the address and reducing where it appears is enough. Changing it makes sense if it is overwhelmed by spam or tied to a name you no longer use.

## Keeping your address out of future lookups
A few habits make a big difference over time. Do not post your main address in public comments, reviews, or forum signatures. When a website asks for an email only to show you content, use an alias. Check privacy settings on social accounts so your email is not visible on your profile or searchable by others. And when you close an account, choose deletion rather than simply abandoning it.`,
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
Turn on breach alerts so you hear about new breaches without searching. Review your password manager's security report every few months. Over time, unique passwords, two-step verification, and fewer old accounts make each new breach much less important.

## How to read a breach listing
A breach listing usually includes the service name, the date of the breach, the date it was added to the notification service, the number of accounts affected, and the types of data involved. The breach date matters most: if you changed your password on that service after the breach date, the leaked password is already out of date for that service, though it may still be in use elsewhere.

Some listings are marked as unverified or as scraped data. Scraped data typically comes from public profiles collected in bulk rather than from a system intrusion. It usually contains less sensitive data, but it still links your email address to other details, so treat it as a reason to review the profile involved.

## A checklist for each breached account
For every breach on your list, work through the same short checklist. Do I still use this service? If not, delete the account. Did I reuse this password anywhere? If so, change it on every account that shares it. Was my phone number or address included? If so, expect more spam calls and texts and be careful with unexpected messages. Were security questions included? If so, change the answers on other accounts that use the same questions, and pick answers that are not real facts about you. Were payment details included? If so, contact your bank.

## Protecting family members
Breach exposure often affects whole households, especially when families share accounts or reuse the same passwords. Help older relatives check their addresses and set up a password manager. For children's accounts, make sure the recovery email belongs to you and that each account uses a unique password. A shared family breach check once a year takes little time and catches problems early.

## What breach services cannot tell you
Breach notification services only know about breaches that were discovered and shared. A clean result does not prove your data has never leaked. That is why unique passwords and two-step verification are worth setting up even if your address has never appeared in a breach list.

## Signs an account from a breach is being misused
Watch for password reset emails you did not request, notices of sign-ins from new devices or countries, messages in your sent folder that you did not write, changes to recovery details, and unexpected orders or subscriptions. Any of these suggests someone may be using leaked details. Change the password immediately, sign out all sessions, turn on two-step verification, and contact the service's support if you cannot regain control.

If you find a breach from a service you do not remember joining, do not ignore it. Someone may have signed up with your address, or you may have created the account years ago and forgotten it. Try the service's password reset to see whether an account exists, then secure or delete it.`,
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
Start with your most important address: secure it with a strong password and two-step verification, check it for breaches, and search for where it appears publicly. Then work through older addresses one at a time.

## What your address format gives away
The structure of an address can reveal more than you might expect. An address in the form firstname.lastname at a large provider tells anyone your full name. An address that includes a birth year narrows down your age. A custom domain may point to your employer, your family name, or a personal website registered with your details. School and work addresses reveal where you study or work.

None of this is a reason to panic, but it is worth thinking about when choosing addresses for different purposes. A neutral address for sign-ups and shopping reveals far less than one built from your name and birth year.

## Setting up aliases step by step
Aliases let you give each service a different address that still arrives in your main inbox. Start by checking what your provider offers. Some support plus addressing, where you add a plus sign and a word after your username, such as a shop's name. Others offer separate alias addresses you can create and delete. Dedicated alias services can generate a new random address for every sign-up.

Begin with new sign-ups, then gradually switch existing low-importance accounts, such as newsletters and shopping sites, to aliases. Keep your main address for banking, health, government, and account recovery. When an alias starts receiving spam, you will know which service leaked or shared it, and you can turn that alias off.

## Reviewing a custom domain
If you use an address on your own domain, check the domain's public registration information. Some registrars publish the owner's name and address unless privacy protection is enabled. Turn on the registrar's privacy option if it is available, and check that your domain's website does not list your personal contact details.

## A quick self-audit checklist
Search your main address in quotation marks. Check a breach notification service and turn on alerts. Review profile services linked to your address. List services from sign-up emails in your mailbox. Remove your address from public pages you control. Set up aliases for new sign-ups. Secure the mailbox with two-step verification. Repeat every six months.

## Old addresses deserve attention too
An address you stopped using years ago can still be the recovery address for old accounts, and it may appear in breaches you never heard about. Sign in to it if you can, check its breach history, and update any accounts that still use it. If the provider allows, set up forwarding to your current address for a while to catch messages from forgotten services. Then decide whether to keep it secured or close it after moving everything over. Never leave an old address with a weak or reused password.

Finally, remember that email security and email privacy support each other. A well-protected mailbox with two-step verification is harder to take over, and an address that appears in fewer places is harder to target. Working on both together gives the best result.`,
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

Treat unexpected calls and texts with care. Caller ID can be faked, so a familiar name on the screen is not proof of who is calling. Call organisations back using the number on their official website.

## Why lookups often get numbers wrong
Phone data changes constantly. When people give up a number, carriers reassign it after a period, so a lookup can show the previous owner's name. Number portability means the original carrier and region may no longer apply. Caller-ID labels are often crowd-sourced from contact lists, so a number may be labelled with a nickname, a business name, or a guess. People-search records may be years out of date.

For your own number, this means a lookup might show someone else's details, or yours might appear under a number you no longer have. Both are worth checking and correcting where you can.

## A checklist for your own number
Search your number in several formats. Note any page that shows it and remove it where you can. Check major people-search sites and submit opt-outs. Look at how your number appears in caller-ID apps you use; some let you correct or remove your listing. Review privacy settings in messaging and social apps so that people cannot find you by your number. Ask your carrier about a port-out PIN. Switch important accounts from text-message codes to an authenticator app or passkey. Repeat the check once or twice a year.

## Spam calls and number lookups
If you receive many spam calls, it may be because your number appeared in a breach or was sold by a data broker. Opting out of people-search sites and removing your number from public pages can help over time. Your carrier may offer spam filtering, and many phones include a setting to silence unknown callers. Do not call back unknown numbers that leave vague messages, since some scams charge premium rates.

## If you get a new number
A new number may still be linked to its previous owner. You may receive messages or calls meant for them. Do not respond to account verification codes or password reset messages for accounts that are not yours. If you keep receiving them, contact the service involved. Update your own accounts to the new number, and remove your old number from accounts before it is reassigned to someone else.

## Business and personal numbers
If you run a business, a published number is useful and expected. Keep it separate from your personal number, so that customers, directories, and lookup services connect your business to the business line rather than to you. Many carriers and apps offer second numbers on the same phone. Use the business number for listings, marketplaces, and sign-ups related to the business, and keep your personal number for friends, family, and important accounts.

After a few rounds of opt-outs and setting changes, search your number again. You should see fewer listings and fewer public pages. Keep a note of what you removed and when, so that you can spot any listing that returns and deal with it quickly. Most people see a clear improvement within a few months.`,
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
Review your number's public exposure once or twice a year, and whenever you change carrier or number. Small steps, such as hiding your number in app settings and adding a carrier PIN, make it far harder for anyone to misuse it.

## Messaging app settings to check
Messaging apps are where phone numbers are most often exposed. In each app you use, check who can see your number on your profile, who can find you by your number, who can see your profile photo and status, who can add you to groups, and whether your last seen or online status is shown. Many apps default to sharing these with everyone who has your number. Restricting them to your contacts is a sensible baseline.

Also review contact syncing. Apps that upload your contacts may store other people's numbers and use them to suggest connections. Turn off syncing for apps that do not need it and delete previously uploaded contacts where the app allows.

## When you change your number
Changing numbers is a good moment to clean up. Before you switch, list every account that uses your old number for sign-in, recovery, or two-step codes, and update each one. Move important accounts to an authenticator app or passkey so they no longer depend on a number at all. Tell close contacts your new number directly rather than posting it. After the switch, keep the old number active for a short time if you can, to catch any codes or messages for accounts you missed.

## Common myths
A phone number lookup can show where someone is right now. False: live location is held by network operators and protected by law. Hiding caller ID makes you anonymous. Not entirely: carriers still know who placed the call. A private number cannot be found online. Not always: numbers leak through breaches, contact syncing, and data brokers even if you never published them. A text from a familiar number is always genuine. False: sender information can be spoofed, so verify unexpected requests through another channel.

## A phone privacy checklist
Search your number in several formats. Opt out of people-search listings. Restrict number visibility and discoverability in messaging and social apps. Turn off unnecessary contact syncing. Add a carrier port-out PIN. Switch important accounts away from text-message codes. Keep a list of accounts that use your number. Review it whenever you change number or carrier.

## What to do about unwanted contact
If someone who found your number online contacts you repeatedly, block the number in your phone and in each messaging app, and report spam through the app or your carrier. Keep a record of messages if the contact is threatening or persistent, since you may need it for a report to the platform or the police. Changing your number is a last resort, but if you do, follow the steps above so the new number stays private.

Taken together, these steps mean your number is shared only with people and services you choose, cannot easily be moved to someone else's SIM, and is no longer the single key to your most important accounts. That is a realistic, achievable goal for most people. Revisit it whenever you change phones.`,
  },
];
