import { parseGuide, type GuideDraft } from "./guides";

const DATE = "2026-12-28";

const drafts = {
  "email-lookup": {
    slug: "email-lookup",
    title: "Email Lookup: How to Check Your Own Email Exposure for Free",
    description: "A free, step-by-step email lookup you can run on your own address: find where it is published, which services use it, and whether it appeared in a breach.",
    date: DATE,
    tool: { href: "/guides/how-reverse-email-lookup-works", label: "How reverse email lookup works" },
    body: `This email lookup is a self-audit for the addresses you own. You can learn more about your own address than any third-party service can, because you can check sources only you can reach and verify every result. This page is a practical checklist you can complete in under an hour with free tools. OSINTScan does not ask for your email address and does not run email searches; everything below happens in your own mailbox, your password manager, and the official websites involved.

## Step 1: List the services that know your address
Open your mailbox and search for phrases that services send when you sign up: welcome, verify your email, confirm your account, and your receipt. Sort by oldest first to find accounts you may have forgotten. Add each service to a simple list with three columns: service name, still used, and next action.

Next, open your password manager or your browser's saved passwords and filter by the address. Saved logins often reveal accounts that never sent a memorable email. Add anything new to the list.

## Step 2: Find where the address is published
Search the web for the exact address in quotation marks. Try your main search engine and one other, since their indexes differ. Note every page that shows the address: old forum posts, contact pages, résumés, documents, mailing-list archives, or code repositories.

For each one, decide whether you control it. If you do, edit or remove the address. If you do not, look for the site's contact or removal process and ask politely. Keep a note of the request and its date.

## Step 3: Check breach exposure
Visit a reputable breach notification service such as Have I Been Pwned and search the address. A breach check never needs your password, so do not enter it anywhere. Record the name and date of each breach and the types of data it involved. If passwords were included, change the password on that service and anywhere you reused it. Sign up for alerts so future breaches reach you directly. The email breach check page explains the follow-up steps in more detail.

## Step 4: Review linked profiles
Some services attach a public profile picture or bio to an address. Sign in to any profile service you remember using, check what it shows, and remove images or details you no longer want linked to the address. Review the public profile of each account on your list while signed out to see what a visitor sees.

## Step 5: Secure the mailbox itself
Your mailbox can reset almost every other account, so protect it first. Use a strong, unique password or a passkey. Turn on two-step verification with an authenticator app or security key. Check the recovery phone number and backup address, and review signed-in devices and connected apps. Remove anything you do not recognise.

## Step 6: Reduce future exposure
Close accounts on your list that you no longer need, using each service's own deletion process. Consider a second address or aliases for shopping and newsletters so your main address stays private. Avoid publishing your main address on public pages; a contact form or a dedicated public address works better.

## What this self-audit cannot show
No public tool can list every account registered with an address, because most services keep that private. Breach data covers only breaches that became known. Treat the audit as a regular habit rather than a one-time answer, and repeat it every few months or when you change address.`,
  },
  "phone-lookup": {
    slug: "phone-lookup",
    title: "Phone Lookup: How to Check What Your Phone Number Reveals",
    description: "A free self-audit for your own phone number: find where it is published, which apps expose it, and how to protect it from takeover and unwanted lookups.",
    date: DATE,
    tool: { href: "/guides/how-reverse-phone-lookup-works", label: "How reverse phone lookup works" },
    body: `This phone lookup is a self-audit for the number you own and use. It answers three questions about your own number: where it appears in public, who can find you by it, and how well it is protected against takeover. It is a checklist you can complete with free tools. OSINTScan does not ask for your phone number and does not run phone searches; you will work in your own app settings, your carrier account, and the public web.

## Step 1: Search for your number in public
Search the web for your number in a few formats: with the international country code, with your national prefix, and with spaces or dashes in different places. Put each version in quotation marks. Note every page that shows it, such as old classified ads, business listings, event pages, documents, or profiles.

Remove or edit the number where you control the page. Where you do not, contact the site owner or use its removal process, and keep a note of each request.

## Step 2: Check people-search and caller-ID listings
People-search sites and caller-ID apps can attach a name, an old address, or relatives' names to a number. Search your number on the major people-search sites that operate in your country and look for an opt-out or removal page on each. In some places, privacy law gives you a right to request deletion. Expect to repeat this, because these sites refresh their records.

## Step 3: Review who can find you by number
Messaging and social apps often let people find your account by phone number. Open the privacy settings in each app you use and check two things: who can see your number on your profile, and who can find you by searching your number. Restrict both to your contacts or to nobody, unless you rely on them for business.

## Step 4: List accounts that rely on the number
Make a list of accounts that use your number for sign-in, recovery, or two-step codes. Banking, email, and social accounts are the most important. This list matters when you change number, because a reassigned number may receive messages meant for you.

Where the account allows it, switch two-step verification from text messages to an authenticator app, security key, or passkey. Keep the phone number only as a backup if you need one.

## Step 5: Lock the number with your carrier
Number takeover, sometimes called SIM swapping, happens when someone convinces a carrier to move your number to their SIM. Ask your carrier about a port-out PIN, number lock, or extra verification for account changes, and set it up. Store the PIN in your password manager.

## Step 6: Handle unexpected calls safely
Caller ID can be faked, so a familiar name on screen is not proof of who is calling. Never read out a one-time code you just received. If a call claims to be from your bank or a service you use, hang up and call back on the number from its official website.

## What a phone lookup cannot reveal
No legitimate public tool can show a phone's live location, call history, or messages. That information is held by the network operator and protected by law. Services that claim to track a phone by number are usually scams. Repeat this self-audit once or twice a year, and whenever you change number or carrier.`,
  },
  "email-breach-check": {
    slug: "email-breach-check",
    title: "Email Breach Check: How to See If Your Email Was in a Data Breach",
    description: "Check whether your email address appeared in a data breach using free, reputable services, then follow a clear plan to secure every affected account.",
    date: DATE,
    tool: { href: "/guides/how-to-check-email-breach-exposure", label: "Read the full breach exposure guide" },
    body: `An email breach check tells you whether your address appeared in a data breach that has become public. It is one of the most useful privacy checks you can make, and it is free. OSINTScan does not run breach searches or ask for your address; this page explains how to use reputable breach services safely and what to do with the results.

## Use a trustworthy breach service
Have I Been Pwned is the best-known free breach notification service. You enter an email address and it lists known breaches that included it, along with the types of data each breach exposed. Many password managers and web browsers offer a similar check for the logins they store. Use the service's own website or built-in feature rather than a link from an email.

A breach check never needs your password. If a site asks for one, close it.

## Check every address you use
Search your current addresses and older ones you can still open. For each result, write down the breach name, the date, and the data types listed. A typical list includes email addresses and usernames, and some breaches also include passwords, names, phone numbers, physical addresses, or dates of birth.

## Read the results calmly
Appearing in a breach is common, especially for addresses that are several years old. The question is what was exposed and whether you reused anything. An email address and username alone mostly lead to spam and phishing. An exposed password matters most if you used it anywhere else. Personal details such as a date of birth can help with impersonation and deserve extra care.

## Fix the accounts that matter, in order
First, secure your email account: a unique password or passkey and two-step verification. It is the key to resetting everything else. Second, change the password on each breached service you still use. Third, change it on every other account where you used the same or a similar password. A password manager makes unique passwords practical.

Turn on two-step verification wherever it is offered, preferring an authenticator app, security key, or passkey to text messages.

## Watch for breach-themed phishing
Criminals use breach news to make phishing convincing. Expect messages mentioning the breached company, urgent password resets, or refunds. Do not click links in unexpected messages. Go to the service directly and check your account there.

If payment details were involved, review statements and talk to your bank or card issuer. If identity details were involved, look into a credit freeze or fraud alert where your country offers one.

## Close what you no longer use
Breach lists often remind you of forgotten accounts. Sign in, export anything you want, and delete the account through its own settings. Fewer accounts means fewer future breaches that involve you.

## Stay informed
Sign up for breach alerts on the service you used, and review your password manager's security report every few months. Then use the OSINTScan username search to find old public profiles under your handles and close the ones you no longer need.`,
  },
} satisfies Record<string, GuideDraft>;

export type SelfAuditPageSlug = keyof typeof drafts;

export function getSelfAuditPage(slug: SelfAuditPageSlug) {
  return parseGuide(drafts[slug]);
}
