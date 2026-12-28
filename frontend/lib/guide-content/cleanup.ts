import type { GuideDraft } from "../guides";

const DATE = "2026-12-28";

export const cleanupGuides: GuideDraft[] = [
  {
    slug: "find-and-remove-old-forum-accounts",
    title: "How to Find and Remove Old Forum Accounts",
    description: "Track down forum and community accounts you created years ago, decide what to keep, remove personal details, and close accounts or request deletion when there is no button.",
    date: DATE,
    tool: { href: "/username-search", label: "Search your old forum usernames" },
    faqs: [
      { question: "What if the forum no longer has a delete option?", answer: "Edit your profile to remove personal details, then contact the forum administrators through the contact page or a private message and ask them to close the account. In some regions, data protection law gives you a right to request deletion." },
      { question: "Will deleting my account remove my old posts?", answer: "It depends on the forum. Many keep posts and show them under a guest or deleted-user label so threads still make sense. Edit or delete individual posts first if they contain personal information." },
      { question: "Is it safe to reset the password on a forum I have not used in years?", answer: "Yes, as long as you use the forum's own reset link and a new, unique password. If the reset email goes to an address you no longer control, contact the administrators instead." },
    ],
    body: `Forums are where many people first put their thoughts online: a hobby board, a gaming clan site, a parenting community, a tech support forum. These accounts are easy to forget and surprisingly durable. Old forums often keep every post for years, show your signature and profile details, and are indexed by search engines. Some still run outdated software that is a breach waiting to happen. This guide shows how to find them, decide what to do, and close them cleanly.

## Why old forum accounts matter
Forum posts tend to be more personal than social media posts. People ask for help with health problems, describe family situations, share their town, or post photos of their car or house. Over years, those details add up to a detailed picture. Forum profiles can also list a birthday, location, email address, website, and messaging handles.

Old forums are also a security risk. Many were breached at some point, and the password you used there may be one you reused elsewhere. Even if the forum is gone, its data may have been copied into breach collections.

## Build a list of forums you used
Start with your email. Search your inbox and archives for words such as forum, registration, welcome to, activate your account, and new reply. Forum software usually sends notifications for replies and private messages, so those emails are a good trail. Search for the names of hobbies and interests you had at different times, too.

Next, check your password manager and browser's saved passwords for forum domains. Then run the usernames you used in that era through a username search. Many forums share a small number of software platforms, and a search can surface profile pages on boards you had forgotten.

Finally, search your old usernames in quotation marks on a search engine together with words like forum, profile, or member. Write each result into a simple list: forum name, profile link, username, email used, and whether you can still sign in.

## Decide what to do with each account
For each forum, choose one of three outcomes. Keep: you still use it, so secure it and review what it shows. Tidy: you want the history to stay, perhaps because your posts helped others, but you want personal details removed. Close: you no longer want any connection to it.

When deciding, think about what the posts reveal rather than how long ago they were written. A ten-year-old post that names your street is more urgent than a recent one about a video game.

## Regain access safely
If you cannot remember the password, use the forum's own password reset link. Open the forum by typing its address rather than following a link in an old email. Choose a new, unique password and save it in your password manager.

If the reset email goes to an address you no longer control, do not try to guess answers or work around it. Look for a contact page, an administrator's profile, or a support thread and explain the situation. Many small forums are run by volunteers who are happy to help a former member.

## Remove personal details first
Before closing an account, or instead of closing it, edit your profile. Remove your real name, birthday, location, email address, website, messaging handles, and photo. Replace your signature with nothing. Change the avatar to a neutral image.

Then review your posts. Most forums have a search option to find all posts by a member. Look for posts that mention your full name, family members, workplace, school, address, or health. Edit or delete them where the forum allows. Some forums only allow editing for a limited time after posting; in that case, ask the moderators to remove or edit specific posts and include links.

Private messages are stored on the forum too. Delete conversations that contain personal details, although the other person may keep their copy.

## Close the account
Look for a delete account, close account, or deactivate option in your profile or account settings. Forum software varies, and many forums do not offer self-service deletion at all. If there is no option, send a short, polite message to the administrators asking them to close your account and remove your personal information. Include your username and the email address on the account.

If you live somewhere with data protection rights, such as the European Union or the United Kingdom, you can mention that you are making a request for erasure. Keep a copy of your message and the date you sent it.

Expect that some forums will keep your posts under an anonymised or deleted-user name so threads still make sense. If a specific post is a problem, ask for that post to be removed as well.

## Deal with forums that no longer exist
Sometimes a forum has shut down but its pages are still in search results or web archives. Search results usually disappear once the site is gone; you can report outdated results to the search engine to speed this up. For archived copies, check the archive service's removal process.

If the forum was breached, check your old email address with a breach notification service and change any password you reused.

## Protect the accounts you keep
For forums you still use, set a unique password, enable two-factor authentication if the forum supports it, and check which email address receives notifications. Review what your profile shows and keep it minimal. Consider a separate username for communities that you want to keep apart from your professional identity.

## A checklist you can follow
Search your email and saved passwords for forums. Run old usernames through a username search. List each forum with its status. For each one, regain access through the forum's own reset link. Remove profile details and signature. Edit or delete revealing posts and private messages. Close the account or ask administrators to do it. Record what you requested and when. Recheck search results in a month.

An evening spent on this list usually covers the forums that matter most, and the remaining ones can be handled a few at a time.

## Common situations and how to handle them
You remember the forum but not the username. Search your email archive for the forum's name; registration and notification emails usually include your username. If you find nothing, search the forum's member list or use its password reset with each email address you used at the time.

The forum is run by a company that has since been bought. Look for the current owner's privacy contact. Larger communities often moved to new software, and old accounts may have been migrated with them, so check whether you have an account on the new platform.

Your posts were quoted by others. Quotes are copies inside other people's posts, so deleting your original does not remove them. Ask moderators to edit quotes that repeat personal details.

The forum shows your posts in search engines after deletion. Search engines update when they next visit the page. Use the search engine's outdated content tool once the forum has removed the post.`,
  },
  {
    slug: "audit-sign-in-with-google-apple-facebook-accounts",
    title: "How to Audit Accounts You Created with Sign in with Google, Apple or Facebook",
    description: "Find every account linked to your Google, Apple, or Facebook login, remove access you no longer need, and switch important accounts to their own sign-in before closing anything.",
    date: DATE,
    tool: { href: "/guides/review-connected-apps", label: "Review connected apps and permissions" },
    faqs: [
      { question: "If I remove an app's access in my Google account, is my account on that app deleted?", answer: "No. Removing access stops the app from using your Google sign-in and data. Your account on the app still exists until you delete it through the app itself." },
      { question: "What is Hide My Email?", answer: "Apple's Sign in with Apple can give an app a random relay address instead of your real email. Messages are forwarded to you, and you can stop forwarding for an app at any time." },
      { question: "Should I stop using social logins altogether?", answer: "Not necessarily. They can be convenient and secure if the provider account is well protected. The risk is concentration: losing the provider account can lock you out of everything linked to it, so keep that account especially secure and add separate sign-in methods to important services." },
    ],
    body: `Sign in with Google, Sign in with Apple, and Continue with Facebook make it easy to create accounts. That convenience has a cost: dozens of services can end up tied to one login, some with permission to read your profile, contacts, or other data. If you ever lose access to the main account, or decide to close it, every linked service can be affected. A periodic audit keeps this under control.

## How social sign-in works
When you use a social login, the provider confirms your identity to the other service and shares some information, such as your name, email address, and profile photo. Some apps also ask for extra permissions, such as access to your contacts, calendar, friends list, or files. The service then creates its own account for you, linked to the provider.

Two things follow. First, the service now holds whatever the provider shared, even if you later remove the connection. Second, your account on that service may have no password of its own; it relies entirely on the provider to let you in.

## Find what is connected
Each provider has a page listing the apps and sites connected to your account.

In your Google account, look under security for third-party apps and services, or connections. The list shows apps that use Sign in with Google and apps that have access to your Google data, with the date access was granted and what each can see.

On an Apple device or in your Apple account, look for Sign in with Apple in your account security or password settings. It lists apps that use your Apple ID to sign in and whether each received your real email address or a hidden relay address.

In Facebook, look under settings for apps and websites. It shows active, expired, and removed connections and the information each app can access.

Do the same for any other provider you use for sign-in, such as Microsoft, X, GitHub, or LinkedIn.

## Make a list and sort it
Copy each connection into a list with three columns: service, still used, and important. Important means you would be in trouble without it, such as a bank, a work tool, cloud storage, or a service with paid subscriptions.

You will typically find three groups: services you use regularly, services you used once and forgot, and services you no longer recognise. The second and third groups are usually the largest.

## Remove access you no longer need
For services you no longer use, remove the connection from the provider's page. This stops the service from using your login and accessing your data in future. It does not delete the account the service created, so if the service holds personal information you care about, delete the account there first. Sign in through the provider one last time, find the account deletion option, and then remove the connection.

For services you do not recognise, remove the connection. If you are worried that an unfamiliar app was connected without your knowledge, change the provider account's password and review its recent security activity.

## Reduce permissions for services you keep
Look at what each remaining service can access. A photo editor that can read your entire cloud drive, or a game that can see your contacts, probably has more than it needs. Remove the connection and reconnect with fewer permissions if the provider allows it, or check the service's own settings to limit what it uses.

## Add an independent sign-in to important services
For important services, social sign-in is a single point of failure. If your Google or Facebook account is locked, suspended, or taken over, you may lose access to everything linked to it. Check whether each important service lets you add a password, a passkey, or another sign-in method in its own account settings. Add one, store it in your password manager, and test it in a private window.

This step is essential before you close or stop using a provider account. Otherwise, you may lock yourself out of services you still need.

## Use relay email addresses where offered
Sign in with Apple can hide your real email from an app by giving it a unique relay address. Some email providers offer similar aliases. Relay addresses make it harder for services to link your accounts together and let you stop messages from a single service without changing your main address. Review which apps have your real address and consider switching where the option exists.

## Keep the provider account strong
Because so much depends on it, the provider account deserves your strongest protection: a unique password or passkey, two-step verification with an authenticator app or security key, and up-to-date recovery options. Review signed-in devices regularly and remove ones you no longer use.

## Real-world example
Imagine you find 42 connections in your Google account. Twenty are games and quizzes you tried once; you remove them. Eight are shopping sites; you sign in to the three you still use, add a password to each, and remove the rest after deleting the accounts. Six are productivity tools; two have access to your Drive, and you reduce them to the minimum. The remaining eight are services you rely on, including a bank-linked budgeting app; you add passkeys to them. The whole exercise takes about an hour and removes most of the risk.

## Repeat every six months
Set a reminder to review connections twice a year. New connections accumulate quickly, especially if you try new apps. A regular check keeps the list short and makes unusual connections easier to spot.

## Warning signs to look out for
Some connections deserve extra attention. An app you do not remember connecting, especially one with access to your email, files, or contacts. An app with a name close to a well-known service, which can be a sign of a phishing app. Connections granted around the time you received a suspicious email or entered your password on an unfamiliar site. And apps that still have access years after you stopped using them.

For any of these, remove access, change your provider password, review recent security activity, and check whether the app sent messages or created files on your behalf.

## Before you close a provider account
If you plan to delete a Google, Facebook, or other account, work through every service linked to it first. Add an independent sign-in or change the email address on each service you want to keep. Download data you need. Then delete the linked accounts you no longer want, remove the remaining connections, and only then close the provider account. Skipping this order is the most common way people lose access to services they still need.`,
  },
  {
    slug: "username-hygiene-gaming-developer-personal",
    title: "Username Hygiene: Keeping Gaming, Developer and Personal Handles Separate",
    description: "Decide when to reuse a username and when to keep identities apart, choose safer handles, retire old ones without leaving loose ends, and avoid common mistakes.",
    date: DATE,
    tool: { href: "/guides/audit-username-reuse", label: "Audit where you reuse a username" },
    faqs: [
      { question: "Is it bad to use the same username everywhere?", answer: "Not always. A consistent handle helps people find your professional or public work. The risk comes when the same handle links parts of your life you would rather keep separate, such as a gaming account and a work profile." },
      { question: "Should my username include my real name?", answer: "Only for accounts that you want associated with your real identity, such as a professional profile. For hobbies, gaming, and anonymous communities, a handle that does not include your name or birth year is safer." },
      { question: "What should I do with a username I no longer want?", answer: "Rename or close the accounts that use it, starting with those that show personal details. On platforms where the old name could be taken by someone else, update links that point to it." },
    ],
    body: `A username is the thread that connects your accounts. Use the same one everywhere, and anyone who finds one profile can find the rest in minutes. Use completely different names everywhere, and you lose the benefits of a recognisable identity. Good username hygiene means choosing deliberately: which accounts should be linked, which should stay separate, and how to change course when a handle no longer fits.

## Why usernames connect your accounts
Most platforms put the username in the profile address, so a handle typed into a username search returns every public profile that uses it. Each profile on its own may reveal little, but together they can show your job, hobbies, location, friends, and photos. A gaming tag that also appears on a coding site and a photo account can link your play schedule to your employer and your face.

This is the same technique you can use to audit yourself. Running your own handles through a username search shows exactly how connected your accounts are.

## Decide which identities you need
Most people have three or four natural groups of accounts. A professional identity covers work profiles, developer platforms, portfolios, and anything you would put on a CV. A personal identity covers friends and family accounts, where you may use your real name but want privacy settings tight. A hobby or gaming identity covers games, streaming, forums, and communities. Some people also need a private or sensitive identity for health communities, support groups, or topics they do not want associated with their name.

Write down which group each of your accounts belongs to. Then decide which groups should share a username and which should not. Professional accounts often benefit from one consistent handle. Gaming and sensitive accounts usually benefit from handles that cannot be linked to it.

## Choose safer handles
A safer handle avoids details that identify you. Leave out your full name, birth year, graduation year, town, school, employer, and pet names, which often double as security answers. Avoid combinations that are unique to you, such as your initials plus the year you were born.

For professional identities, a clean version of your name is usually fine, because you want to be found. Keep that handle away from gaming and sensitive accounts.

For other identities, pick something memorable but neutral. Check that it is available on the platforms you plan to use in that group, so you can keep it consistent within the group.

## Keep separate identities truly separate
Separate handles only help if nothing else links them. Use different email addresses or aliases for each identity, since some services reveal or leak the email behind an account. Avoid using the same profile photo across identities; reverse image search makes photos easy to match. Do not link accounts from one identity to another in bios or link pages. Be careful with cross-posting tools and social logins that connect accounts behind the scenes.

Writing style, time zone, and shared friends can also link accounts. For most people, avoiding obvious connections is enough; if you need stronger separation for safety reasons, consider getting advice from a support organisation.

## Gaming platforms
Gaming handles are often chosen young and kept for years. Review each one: does it include your name, age, or town? On platforms where usernames are permanent or costly to change, the display name is your main tool; set it to something neutral. On console networks, check whether your real name is shown to friends or friends of friends. Keep gaming accounts off professional profiles unless gaming is part of your work.

## Developer platforms
Developer accounts are often public portfolios, so a recognisable handle can help. The risk is what else they reveal: commit email addresses, employer names in bios, and links to personal social accounts. Use a dedicated commit email address or the platform's private address, and keep personal and gaming handles out of your developer profile.

## Retire old handles cleanly
When you decide to stop using a handle, list every account that uses it. For each one, rename it, close it, or tidy it so it shows nothing personal. On platforms where an old username can be claimed by someone else after you rename, update links that point to it so friends and colleagues are not sent to a stranger's account.

Keep a record of retired handles in your password manager notes. If a breach notice or a strange message mentions an old handle, you will know which account it relates to.

## A quick username hygiene checklist
List your accounts and group them by identity. Run each handle through a username search and note what it connects. Remove identifying details from handles and display names. Separate email addresses or aliases by identity. Use different profile photos for identities you want kept apart. Remove cross-links between identities from bios and link pages. Retire handles you no longer want, updating links as you go. Repeat the search once or twice a year.

## A short example
Sam uses one handle across a coding site, a game launcher, a streaming site, and a photo account that shows their face. A search of the handle links all four, revealing that the person streaming late at night works for a particular company. Sam keeps the handle for the coding site and photo account, which are professional, and renames the gaming and streaming accounts to a new neutral handle with a separate email alias. A second search shows the two groups no longer connect.

## Mistakes that link identities anyway
Even with separate usernames, a few common habits reconnect your accounts. Using the same recovery email on every account means a breach of one can reveal the others. Linking accounts for convenience, such as connecting a streaming account to a professional network, creates a public link. Posting the same photo, artwork, or distinctive phrase in both places makes accounts easy to match. Following the same small group of friends from both identities can connect them through mutual connections. And signing in to both identities with the same social login can expose the connection to the services involved.

Review each identity for these links once you have chosen your handles. You do not need to be perfect; the goal is to stop casual searches from joining everything together.

## When a username is part of your public work
If you are a streamer, developer, artist, or writer, a consistent handle may be part of your brand. In that case, treat that handle as a public identity. Keep personal details off it, use a business email address, and maintain a separate personal handle for friends and family accounts.`,
  },
  {
    slug: "what-to-do-when-your-password-is-leaked",
    title: "What to Do When Your Password Has Been Leaked",
    description: "A step-by-step response plan for a leaked or reused password: which accounts to fix first, how to check for misuse, and how to stop one leak from becoming many.",
    date: DATE,
    tool: { href: "/email-breach-check", label: "Check your email for known breaches" },
    faqs: [
      { question: "My password manager says a password was found in a breach. Is my account hacked?", answer: "Not necessarily. It means that password appeared in breach data, possibly from a different site. Change it everywhere you used it and check the account's recent activity to be sure." },
      { question: "Do I need to change passwords that were not leaked?", answer: "Change any password that was the same as, or very similar to, the leaked one. Unique passwords on other accounts do not need to change because of this leak." },
      { question: "Is a hashed password safe if it leaks?", answer: "Hashing makes passwords harder to recover, but weak or common passwords can still be cracked. Treat any leaked password, hashed or not, as compromised." },
    ],
    body: `Finding out that one of your passwords has leaked is stressful, but the fix is usually straightforward if you act methodically. The real danger is not the single leaked account; it is every other account where you used the same or a similar password. This guide gives you an order of operations that closes the gap quickly and leaves you better protected than before.

## How you might find out
You might receive a breach notification email from a service, an alert from a breach notification service you signed up for, a warning in your password manager or browser, or a security email about a sign-in you did not make. Treat each of these seriously, but check that any email is genuine before clicking links. Open the service directly by typing its address.

## Step 1: Secure your email account first
Your email account can reset the password for almost everything else, so protect it before anything else, even if it was not the account that leaked. Change its password to a long, unique one, or set up a passkey. Turn on two-step verification with an authenticator app or security key. Review recent sign-ins and signed-in devices, sign out of sessions you do not recognise, and check that forwarding rules and recovery details have not been changed.

## Step 2: Change the leaked password
Sign in to the affected service and change the password. If you cannot sign in, use the service's password reset. Choose a password you have never used anywhere else; a password manager can generate one. If the service offers two-step verification, turn it on now.

## Step 3: Find everywhere you reused it
Think about where else you used the same password or a variation of it, such as the same word with a different number. Your password manager can help: many have a report that lists reused and weak passwords. Your browser's saved passwords can also be filtered and checked.

Make a list in order of importance: financial accounts, shopping sites with saved cards, social media, work accounts, cloud storage, then everything else. Change the password on each, using a unique one every time.

## Step 4: Check for signs of misuse
For each important account, look at recent activity: sign-ins from unfamiliar devices or locations, changed settings, new connected apps, messages you did not send, purchases, or changed delivery addresses. Many services show this in a security or activity section.

If you find something wrong, change the password again, sign out all other sessions, remove unfamiliar apps or devices, and contact the service's support. For financial accounts, contact your bank or card issuer straight away.

## Step 5: Turn on two-step verification widely
Two-step verification stops most attacks that use a leaked password, because the attacker also needs your second factor. Prioritise email, financial, social, and cloud accounts. Use an authenticator app, security key, or passkey where possible, and save backup codes somewhere safe.

## Step 6: Watch for follow-up phishing
Attackers often use breach data to make phishing emails more convincing, mentioning the breached service, a real order, or your old password. Be suspicious of urgent messages asking you to sign in, confirm details, or pay. A message that quotes your old password is a common extortion scam; do not reply or pay, and change that password if you still use it anywhere.

## Step 7: Close accounts you no longer need
A leak often reminds you of accounts you forgot. If you no longer use the breached service, delete the account after changing the password, so that it cannot be part of the next breach. Do the same for other dormant accounts you find on your reuse list.

## Make the next leak a non-event
The best defence is to make every password unique, so a leak affects only one account. A password manager makes this practical: it generates and remembers strong passwords and can warn you about reused or breached ones. Move your accounts into it gradually, starting with the important ones. Where services support passkeys, use them; passkeys cannot be leaked in the same way because there is no shared secret stored by the service.

## A response checklist
Secure your email. Change the leaked password. List and change every reused or similar password, most important first. Check each important account for misuse. Turn on two-step verification. Ignore and report phishing that mentions the leak. Close accounts you no longer use. Move to a password manager and passkeys.

## When to get extra help
If money was taken, contact your bank immediately. If someone has taken over your email or social accounts and you cannot recover them, use each service's account recovery process and document what happened. If you receive threats or extortion demands, report them to the police. For work accounts, tell your employer's IT or security team right away, because a leaked work password can affect colleagues too.

## How long this takes
Securing email and the leaked account takes a few minutes. Changing reused passwords on important accounts usually takes under an hour. Moving everything into a password manager can be done over a few weeks, a handful of accounts at a time. The first hour does most of the work; the rest makes sure you never have to do it in a hurry again.

## Understanding what kind of leak it was
Not every leak is the same. A plaintext leak means passwords were stored or exposed without protection, so anyone with the data can read yours. A hashed leak means passwords were scrambled, but common or short passwords can often still be recovered. A credential stuffing alert means attackers tried your email and password combination on a service, often because it leaked elsewhere. A phishing incident means you typed your password into a fake page, in which case the attacker may already have used it.

The response is the same for all of them, but the urgency differs. Phishing and plaintext leaks call for immediate action on every account that shares the password. For older hashed leaks, work through the list over the next day or two.

## If you used the password at work
Tell your employer's IT or security team straight away, even if the leak happened on a personal account. Shared or similar passwords between home and work are a common route into company systems. The security team can check for misuse, reset access, and advise on next steps. Reporting quickly is never the wrong choice.

## Choosing new passwords that last
When you change a leaked password, avoid small variations of the old one, such as adding a number or changing a capital letter. Attackers try those variations first. Let a password manager generate a long random password, or use a passphrase of four or more unrelated words for the few passwords you need to type from memory, such as your password manager's own master password. Never reuse the new password anywhere else.`,
  },
  {
    slug: "lock-down-public-social-media-profiles",
    title: "How to Lock Down Your Public Social Media Profiles in One Afternoon",
    description: "A focused afternoon plan for reviewing what strangers can see on your social profiles, tightening privacy settings, and removing the details that matter most.",
    date: DATE,
    tool: { href: "/username-search", label: "Find the profiles that use your username" },
    faqs: [
      { question: "Is a private account enough?", answer: "A private account hides posts from non-followers, but your name, photo, bio, and sometimes follower lists can still be public. Review the signed-out view to see what remains." },
      { question: "How do I see my profile the way strangers do?", answer: "Open your profile link in a private browser window while signed out. Some platforms also offer a view-as option in privacy settings." },
      { question: "What are the most important details to remove?", answer: "Home address, phone number, personal email, workplace combined with location, children's names and schools, and anything that answers common security questions." },
    ],
    body: `You do not need to delete your social media to make it safer. Most of the risk comes from a handful of details: where you live, where you work, who your family are, and when you are away. An afternoon of focused work, done in the right order, removes most of that exposure across your main profiles.

## Before you start
Set aside two to three hours. Make a list of the social accounts you actively use; a username search of your main handles will remind you of ones you forgot. Have your password manager ready, since you may need to sign in to old accounts. Work on one platform at a time and finish it before moving on.

## Hour one: see what strangers see
For each profile, open your profile link in a private window while signed out. Write down what is visible: name, photo, bio, location, workplace, school, links, follower and following lists, recent posts, tagged photos, and contact buttons. Then sign in and use any view-as or privacy checkup tool the platform offers.

Look for combinations, not just individual items. A first name and a town are fairly harmless on their own. Add a workplace, a photo of your street, and a post about your holiday dates, and a stranger knows where you live and when the house is empty.

## Hour two: change the settings
Work through privacy settings on each platform in this order.

Audience for posts. Set the default audience for future posts to friends, followers, or a custom list rather than everyone. Use tools that limit the audience of past posts where available.

Profile details. Remove or hide your phone number, personal email, birthday, home town, current city, and relationship details, or limit them to close friends. Keep your workplace only on professional networks.

Discoverability. Turn off options that let people find you by phone number or email address, and limit whether search engines can link to your profile where that option exists.

Tagging. Require approval before tags appear on your profile, and review existing tagged photos.

Messaging. Limit who can message you or send friend and follow requests, and filter message requests from strangers.

Friends and followers lists. Hide these where possible; they reveal family and colleagues.

Location. Turn off location on posts and remove location history where the platform keeps one.

## Hour three: clean up the most revealing content
You do not need to review every post today. Focus on the content most likely to cause harm. Search your posts for your street, town, children's names and school, workplace, and words like holiday or away. Delete or archive posts that show your home's exterior, your front door, your car's number plate, or documents. Remove photos of children or limit them to close family.

Check your bio and links. A link page or personal website can connect accounts you would rather keep separate. Remove links that you no longer want public.

## Secure the accounts themselves
Privacy settings matter little if someone can take over the account. On each platform, turn on two-step verification with an authenticator app or passkey, check recovery email and phone details, review active sessions, and remove connected apps you no longer use.

## Platform notes
Each platform names its settings differently, and they change regularly. Look for sections called privacy, audience, visibility, or safety. Our platform pages walk through the details for Instagram, TikTok, Snapchat, Facebook, X, and others. Professional networks deserve a separate review: keep work history, but hide connections, contact details, and activity you do not want shared.

## Do not forget the accounts you no longer use
Old accounts often have the loosest settings, because they were created before privacy options existed. For each inactive account, either tighten its settings in the same way or delete it after downloading anything you want to keep.

## Check your work
When you finish a platform, repeat the signed-out view and compare it with your notes from hour one. Ask a friend who is not connected to you to look you up, too. Note anything that is still visible and decide whether it matters.

## Keep it up
Platforms add new features and occasionally reset settings. Put a reminder in your calendar to repeat the signed-out check every six months, and review privacy settings whenever an app announces a major update. Each review after the first one takes only a few minutes per platform.

## A one-page checklist
List active accounts. View each profile signed out. Set default post audience to friends or followers. Limit past posts. Hide phone, email, birthday, and location. Turn off find-me-by-phone and email. Require tag approval. Limit messages from strangers. Hide friends lists. Turn off post location. Remove revealing posts and photos. Turn on two-step verification. Remove old connected apps. Recheck the signed-out view.

## Special cases
If you are a public figure, run a business account, or create content professionally, you may want some content public. In that case, separate the public account from a personal one. Keep the public account focused on your work and remove family, home, and routine details from it. Use a private personal account for friends and family.

If you are leaving an abusive relationship or dealing with a stalker, go further. Review every account for mutual friends who could pass on information, change passwords and recovery details the other person may know, check for unfamiliar devices and connected apps, and consider temporarily deactivating accounts. A local support organisation can help you plan, and many platforms have safety resources for this situation.

If you have children, apply the same review to any account where you post about them. Limit audiences to close family, avoid naming schools, and ask relatives to follow the same approach when they share photos.

## Measuring the result
Compare your notes from the first hour with a final signed-out view of each profile. A good result is that a stranger can see your name and perhaps a profile photo, but not your town, workplace, family, schedule, or recent posts. If anything else remains, decide whether you are comfortable with it or add it to your next review.

## Keeping friends and family on board
Privacy depends partly on other people. Friends may tag you, share photos of your home, or mention your plans in public comments. Let close friends and family know you have tightened your profiles and ask them to check before tagging you or posting photos that show your home or children. Most people are happy to help once they know. For group chats and shared albums, agree on who can add new members and whether content can be shared outside the group.`,
  },
];
