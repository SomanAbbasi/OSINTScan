import type { GuideDraft } from "../guides";

const DATE = "2026-12-28";

export const everydayGuides: GuideDraft[] = [
  {
    slug: "download-your-data-from-major-platforms",
    title: "How to Download Your Data from Major Platforms and What to Look For",
    description: "Request your data from the services you use, understand what is in the download, spot surprises worth fixing, and store or delete the archive safely.",
    date: DATE,
    tool: { href: "/guides/delete-old-accounts", label: "Delete old accounts safely" },
    faqs: [
      { question: "Is it safe to download my data?", answer: "The download is safe to request, but the archive itself is sensitive. Store it somewhere private and encrypted, and delete it when you no longer need it." },
      { question: "How long does a data download take?", answer: "Anything from a few minutes to several days, depending on the service and how much data you have. You usually receive an email or notification when it is ready." },
      { question: "Can I ask a service what data it holds about me even without a download tool?", answer: "In many places, data protection law gives you a right of access. Contact the service's privacy team and ask for a copy of your personal data." },
    ],
    body: `Most large services let you download a copy of the data they hold about you. Doing so is one of the most revealing privacy exercises you can try. You will see your own posts and messages, but also things you may not expect: years of location history, every search you made, advertising interests, contacts you uploaded once, and sign-in records. This guide explains how to request your data, what to look for, and what to do with what you find.

## Why download your data
There are three good reasons. First, it shows you what the service knows, which helps you decide which settings to change. Second, it gives you a backup before you delete an account. Third, it can reveal surprises, such as an old phone number still attached to the account or a third-party app that received data years ago.

## Where to find the download option
Look in privacy, account, or settings menus for options named download your data, download your information, export, request your data, or privacy dashboard. Large email, social, music, shopping, and cloud services all offer one. Some services let you choose categories, date ranges, and formats; machine-readable formats such as JSON are useful for searching, while HTML is easier to browse.

Request one service at a time, starting with those you use most. Downloads can be large, so make sure you have space and a reliable connection.

## What to look for in the archive
Open the archive and look through these categories.

Profile and contact details. Check the email addresses, phone numbers, and addresses on file. Old details you no longer use are worth removing from the account.

Location history. Some services store detailed location history from your phone. If you see a timeline of places you have been, decide whether you want that recorded and adjust location settings.

Search and viewing history. Search queries, watched videos, and listened tracks can be very personal. Most services let you pause or automatically delete this history.

Advertising information. Many archives include the interests or categories used to target ads to you and the advertisers who uploaded your contact details. Review and remove interests, and check ad settings.

Contacts. If you once synced your phone contacts, the service may still hold them. Remove uploaded contacts if you no longer want the service to have them; they include other people's information.

Off-platform activity. Some services record activity from other websites and apps that share data with them. Review and clear it where the option exists, and turn off future sharing.

Connected apps and sign-ins. Look for third-party apps that received your data and a record of sign-ins. Remove apps you do not recognise, and check sign-ins for devices you do not know.

Messages. Message history may include conversations with people you no longer talk to. Decide whether to keep them in the service.

## Turn findings into actions
Make a short list of changes for each service: details to remove, histories to clear or auto-delete, settings to change, and apps to disconnect. Do them in the service's settings, then make a note of what you changed. If you plan to delete the account, keep the archive as your backup and then follow the service's deletion process.

## Store the archive safely
Your archive may be the most complete record of your digital life that exists. Treat it like a passport. Keep it on an encrypted drive or in encrypted storage, not in a shared downloads folder. Do not email it or upload it to random tools. If you only needed it to review settings, delete it when you finish, and empty the trash.

## Request data where there is no button
If a service has no download tool, check its privacy policy for a contact address. In the European Union, the United Kingdom, and some other places, you have a legal right to access your personal data. Send a short request identifying your account and asking for a copy of your data. Services usually have a set period to respond.

## A realistic plan
Week one: request downloads from your email provider and your two most-used social or messaging services. Review them and make changes. Week two: do the same for shopping, music, and video services. Week three: handle cloud storage and any services you plan to close. Then repeat once a year for the services you use most.

## A worked example
Alex downloads their data from a large email and phone account provider. The archive includes eight years of location history, voice recordings from a smart speaker, and an old phone number on the account. Alex turns off location history and sets activity to auto-delete after three months, deletes the voice recordings, removes the old number, and disconnects four apps that still had access. Then Alex deletes the archive from their computer. The exercise takes about an hour and permanently reduces what the account collects.

## What a download cannot show
A download shows what the service decided to include. It may not show data held by partners, inferences the service made, or data held by other companies about you. For those, use privacy requests where you have the right, and review data broker opt-outs separately.

## Tips for reading large archives
Archives can contain thousands of files. Start with any index or summary page the service includes. Search the archive for your old phone numbers, previous addresses, and old email addresses, since these show where outdated details are still stored. Look for files with names such as location, search, ads, contacts, devices, and apps; these usually hold the most revealing data.

If the archive is in a machine-readable format, a spreadsheet program can open many files and make them easier to sort by date. Keep the work on your own computer rather than uploading files to online viewers.

## Comparing services
Doing this for several services shows how differently they collect data. One may hold years of location history while another holds only basic profile details. That comparison is useful when deciding which services to keep, which settings to change first, and which accounts to close. Many people find that a single setting change, such as turning off location history or enabling auto-delete for activity, does more for their privacy than any other step.

## Making settings changes stick
After reviewing an archive, change settings so the same data does not build up again. Turn on auto-delete for activity history where it exists, choose the shortest period that still suits you, and turn off categories you do not need, such as voice recordings or off-platform activity. Then set a reminder to download again in a year and compare: the second archive should be noticeably smaller.`,
  },
  {
    slug: "secure-accounts-after-phone-lost-or-stolen",
    title: "How to Secure Your Accounts After Your Phone Is Lost or Stolen",
    description: "What to do in the first hour after losing your phone: locate or lock it, protect your number, sign out remotely, and recover two-step verification without getting locked out.",
    date: DATE,
    tool: { href: "/guides/account-recovery-checklist", label: "Prepare your account recovery options" },
    faqs: [
      { question: "Should I erase my phone remotely straight away?", answer: "If you believe it is stolen and will not be recovered, yes. If it may just be lost, lock it and show a message first, because erasing may stop you from locating it." },
      { question: "Can someone use my phone number if they have my SIM?", answer: "They may be able to receive calls and text messages, including some verification codes. Ask your carrier to suspend the SIM and issue a replacement." },
      { question: "What if my authenticator app was only on the lost phone?", answer: "Use backup codes or another sign-in method for each account. If you have none, follow each service's account recovery process, which can take longer." },
    ],
    body: `Your phone is probably the key to most of your accounts. It holds signed-in apps, receives verification codes, stores passkeys and authenticator codes, and may have saved passwords. Losing it is stressful, but acting in the right order limits the damage and avoids locking yourself out. Read this guide before it happens, so you know what to do and can prepare the backups that make recovery easy.

## First 15 minutes: locate and lock
Use your phone maker's find-my-device service from another device or a computer. Sign in with your account and try to locate the phone. If it is nearby, play a sound.

If you cannot recover it immediately, mark it as lost. This locks the screen, can display a message with a contact number, and on many devices suspends payment cards stored on the phone. If you are confident it was stolen and will not be recovered, erase it remotely. Erasing protects your data but may stop you locating it afterwards.

## Next: protect your phone number
Contact your mobile carrier, report the phone lost or stolen, and ask them to suspend the SIM. This prevents someone from receiving your calls and text messages, including verification codes. Ask for a replacement SIM or eSIM. While you are speaking to them, ask about adding a port-out PIN or account lock if you do not have one already.

## Secure your email and main accounts
From another device, sign in to your main email account and change the password. Open the list of signed-in devices and sign out the lost phone. Do the same for your phone platform account, password manager, and banking apps. Many services let you sign out of all sessions at once; use it if you are unsure which session is the phone.

If you used a passkey stored on the phone, it may also be available on your other devices through sync. If not, sign in with another method and remove the lost device from the list of trusted devices or passkeys.

## Recover two-step verification
If your authenticator app was on the lost phone, you will need backup codes or another method to sign in. Use saved backup codes for each important account, then set up the authenticator again on your new phone. If the app backed up to a cloud account, restore it on the new device.

If you have no backup codes or second method, use each service's account recovery process. It may involve waiting periods or identity checks. Start with email, because recovering email helps recover everything else.

## Notify banks and payment services
Call your bank if banking apps or cards were on the phone. Most banks can freeze cards, cancel tokens stored in mobile wallets, and watch for unusual activity. Remove the lost device from your mobile wallet through your phone platform account.

## Report the theft
If the phone was stolen, report it to the police and keep the reference number. Your carrier and insurer may need it. Note the phone's identifier, which is often shown in your phone platform account or on the original box.

## Watch for follow-up scams
Thieves sometimes send messages pretending to be from your phone maker, saying the phone has been found and asking you to sign in. These are phishing attempts designed to unlock the phone. Do not follow links in such messages. Check status only through the official find-my-device service.

## Set up the replacement phone carefully
On the new phone, sign in to your phone platform account and restore from backup. Reinstall your authenticator and password manager and confirm they work. Set a strong screen lock and enable biometric unlock. Check that find-my-device is turned on. Review which accounts still list the old phone as a trusted device and remove it.

## Prepare now so recovery is easy
Most of the difficulty after losing a phone comes from missing backups. Take these steps now. Save backup codes for your important accounts in your password manager and a printed copy at home. Add a second two-step method, such as a security key or passkeys synced to another device. Make sure find-my-device is enabled. Write down your carrier's customer service number. Use a strong screen lock, not a simple pattern. Turn on automatic backup for photos and contacts.

## A first-hour checklist
Locate the phone and play a sound. Mark it as lost or erase it. Call your carrier to suspend the SIM. Change your email password and sign out the phone. Do the same for your password manager, phone platform account, and banking. Use backup codes to keep access to important accounts. Call your bank. Report theft to the police. Ignore messages claiming the phone was found.

## After the dust settles
Within a week, review recent activity on your main accounts for anything unusual, check bank statements, and replace any passwords that were saved unprotected on the phone. Update your preparation list so the next time, if there is one, takes minutes instead of days.

## If you are travelling
Losing a phone abroad adds complications. Your carrier may be harder to reach, and banks may block access from unfamiliar locations. Before travelling, save your carrier's international support number, your bank's emergency number, and printed backup codes for your email account. Carry a second way to sign in, such as a security key kept separately from the phone. If the phone is lost, use a trusted computer, such as one at your accommodation, and sign out of every account when you finish.

## Work phones and shared devices
If the lost phone had work email or apps, tell your employer's IT team immediately; many organisations can wipe work data remotely. If the phone was shared with family members, change passwords for shared accounts, such as streaming or shopping, and check whether family location sharing or parental controls need to be moved to another device.

## Recording what you did
Keep a short note of every step you took and when: the time you reported the phone, the carrier reference, the passwords you changed, and the accounts you recovered. If something unusual happens later, such as a purchase you did not make or a recovery email you did not request, the note helps you and the service work out whether it relates to the lost phone. It also makes insurance claims and police reports easier to complete.

If the phone turns up later, do not simply carry on using it. Check it for unfamiliar apps or profiles, change its screen lock, and confirm with your carrier that the SIM was not swapped while it was missing. Then decide whether to restore it from a backup to be safe.`,
  },
  {
    slug: "review-online-footprint-before-job-search",
    title: "How to Review Your Online Footprint Before a Job Search",
    description: "Check what employers can find about you, make professional profiles accurate and consistent, tidy personal accounts, and keep private accounts private.",
    date: DATE,
    tool: { href: "/digital-footprint-check", label: "Start a digital footprint check" },
    faqs: [
      { question: "Should I delete my social media before applying for jobs?", answer: "Usually not. Tightening privacy settings and removing a few posts is enough for most people. A complete absence of profiles can be just as confusing to recruiters as an untidy one." },
      { question: "Can employers see my private accounts?", answer: "They should not be able to see content you have restricted, but your name, photo, and bio may still be visible. Check the signed-out view of each account." },
      { question: "What if search results show someone else with my name?", answer: "Make your professional profiles clear and consistent, with a recognisable photo and current role, so recruiters can tell you apart. You can also mention a professional profile link on your CV." },
    ],
    body: `Before an interview, many recruiters and hiring managers search for candidates online. They are usually looking for reassurance: that you are who your CV says, that your professional profiles match, and that nothing obvious would worry them. A short review of your own footprint lets you see what they see, fix inaccuracies, and keep private parts of your life private.

## Search yourself the way a recruiter would
Open a private browser window and search your full name, then your name with your city, your current or last employer, your profession, and your school. Check the first two pages of results and the image results. Then search the email address and phone number on your CV.

Note what you find: professional profiles, old social accounts, news mentions, forum posts, photos, and anything that belongs to someone else with your name.

## Run your usernames
Recruiters rarely search usernames, but anyone who finds one profile can. Run the handles you use through a username search to see which profiles they connect. If a handle links your professional profile to a gaming or personal account you would rather keep separate, consider renaming one side.

## Make professional profiles accurate and consistent
Your professional network profile, portfolio, and developer accounts should match your CV: the same job titles, dates, and employer names. Use a clear, current photo and a short summary of what you do. Remove outdated roles if they are not relevant, but avoid gaps that contradict your CV.

Check developer and portfolio sites for old or unfinished projects that do not show your current level. Archive or make private what does not help, and pin or feature your best work.

## Tidy personal accounts
Personal accounts do not need to disappear, but they should not undermine your application. On each, set the default post audience to friends or followers, limit past posts where the platform allows, and review your public profile photo, cover image, and bio. Remove posts with offensive jokes, heated arguments, complaints about employers, or confidential work details.

Consider tagged photos too. Require approval for tags and remove tags from photos you would not want a hiring manager to see.

## Check what you said about past employers
Search your social accounts and forums for mentions of past employers. Even a fair complaint can look bad out of context, and posts may breach confidentiality agreements. Delete posts that share internal information, client names, or criticism of colleagues.

## Review contact details
Make sure the email address on your CV is professional and secure, with two-step verification. Remove your personal phone number from public profiles if you do not want calls from strangers, and keep it only on your CV and in direct communication with employers.

## Deal with name confusion
If someone with your name has a very different online presence, make your own profiles easy to recognise. Use a consistent photo, include your city and profession, and link your professional profile from your CV or email signature. Consider using a middle initial consistently if it helps distinguish you.

## Think about what is not online
Some employers use background checks with your consent, which may include public records. That is separate from online searching, and you will usually be told about it. If you have concerns, you can ask the employer what checks they carry out.

## Protect your privacy during the search
Job searches bring new risks. Be cautious of recruiters who ask for personal details such as your date of birth, ID numbers, or bank details before an offer. Check that job postings come from real company domains. Avoid posting your full CV publicly with your address and phone number; share it directly instead.

## A pre-application checklist
Search your name, email, and phone in a private window. Run your usernames. Align professional profiles with your CV. Archive weak projects and feature strong ones. Tighten personal account privacy and limit past posts. Remove posts about employers or confidential work. Require tag approval. Secure your job-search email. Make your profiles easy to tell apart from namesakes.

## After you land the job
Keep your professional profile current, but consider hiding your activity while you are new. Review your settings again in a few months, especially if your new role is public-facing. Your footprint is easier to maintain than to fix in a hurry.

## Profession-specific checks
Different fields bring different expectations. If you work in software, recruiters may look at your developer profiles, so make sure public repositories show tidy, recent work, and remove secrets or employer code you should not have published. If you are in a creative field, your portfolio is your CV; remove outdated or unlicensed work and make sure credits are accurate. If you work with children, healthcare, finance, or government, expect more thorough checks, and pay extra attention to anything that could raise questions about judgement or confidentiality. If you are in a public-facing role, review older accounts under nicknames as well as your real name.

## Writing a short professional summary
Many recruiters skim profiles quickly. A two- or three-sentence summary at the top of your professional profile, saying what you do, what you are looking for, and where you are based, helps them confirm they have the right person. Keep it consistent with your CV and avoid personal details beyond your city or region.

## Keeping a job search confidential
If you are searching while employed, hide activity updates on professional networks, avoid public posts about leaving, and check whether your profile shows that you are open to work to everyone or only to recruiters. Use a personal email address and device for applications, not your work ones.

## Handling something you cannot remove
Sometimes a result you would prefer hidden stays online, such as a news article or a post on a site that will not respond. Do not panic. Make sure your professional profiles rank alongside it and give an accurate, current picture of you. If it is likely to come up, prepare a brief, honest explanation in case an interviewer asks. Employers generally care more about how you handle a question than about an old result. If the content is inaccurate or harmful, use the site's correction process or the search engine's removal options for personal information.

Finally, ask a friend to search for you as if they were a recruiter and tell you what stands out. A fresh pair of eyes often spots something you have stopped noticing, such as an old profile photo or a bio that still names your previous employer. Fix what they find, and you are ready to apply.`,
  },
  {
    slug: "remove-location-data-from-photos",
    title: "How to Remove Location Data from Photos Before You Share Them",
    description: "Understand photo metadata, check whether your photos contain GPS coordinates, strip location before sharing, and avoid revealing where you live through the picture itself.",
    date: DATE,
    tool: { href: "/guides/lock-down-public-social-media-profiles", label: "Lock down your public profiles" },
    faqs: [
      { question: "Do social media apps remove photo location data?", answer: "Many large platforms strip embedded metadata from photos they publish, but not all services do, and the original file may still be stored. Do not rely on it; remove location yourself before sharing." },
      { question: "Can I turn off location for photos completely?", answer: "Yes. In your phone's camera or privacy settings, turn off location access for the camera app. New photos will not contain GPS coordinates." },
      { question: "Is removing metadata enough to protect my location?", answer: "No. The picture itself can show landmarks, street signs, house numbers, and views. Review the content as well as the metadata." },
    ],
    body: `Photos taken on a phone often contain hidden information called metadata. Alongside the date, time, and camera model, it can include the exact GPS coordinates where the photo was taken. Share an original photo of your living room, and you may share your home's location to within a few metres. This guide explains how to check, remove, and prevent location data, and how to avoid giving away your location through the picture itself.

## What photo metadata contains
Most photos store EXIF metadata. Common fields include the date and time, camera or phone model, lens and exposure settings, image orientation, and, if location was enabled, latitude, longitude, and sometimes altitude and direction. Edited photos may also include the editing software used. None of this is visible in the picture, but anyone with the file can read it.

## When it matters
Location metadata matters most when you share original files: sending photos by email, uploading to file-sharing services, posting to forums or marketplaces, sharing in some messaging apps, or uploading to websites that keep the original. It matters most for photos taken at home, at your children's school, at work, or anywhere you visit regularly.

Many large social platforms remove location metadata from published images. Others do not, and some keep the original file privately. Rather than relying on each service, remove location yourself when it matters.

## Check a photo for location data
On a phone, open the photo in your gallery and look for an info or details option. If it shows a map or place name, the photo contains location data. On a computer, open the file's properties or info panel and look for GPS or location fields. Image viewers and photo managers often display this too.

## Remove location from existing photos
Phone galleries often let you remove location from a photo or adjust it before sharing. Look in the info panel for an option to remove or edit location. Some share sheets include an option to include or exclude location; turn it off before sending.

On a computer, the file properties dialog in many operating systems can remove some properties, including location. Photo management software can strip metadata when exporting. When exporting, look for options such as remove location information or remove metadata.

Be cautious with online tools that strip metadata. You would be uploading the original photo, location included, to a third party. Prefer built-in tools on your own device.

## Prevent location being added in future
Turn off location access for your camera app in your phone's privacy settings. New photos will not contain GPS coordinates. If you like location for your own photo library, keep it on but make a habit of removing location before sharing, using the share-sheet option.

## Review what the picture shows
Metadata is only part of the story. A photo can reveal your location through what it shows. Look for house numbers, street signs, car number plates, school logos and uniforms, distinctive views from a window, mail and packages with your address, and landmarks. Crop or blur them, or choose a different photo.

Reflections in windows, mirrors, and sunglasses can show more than you expect, as can screens in the background. Take a moment to scan the whole image before posting.

## Think about timing
Posting a photo while you are somewhere tells people where you are right now. Posting holiday photos while away tells people your home may be empty. Consider posting after you have left a place, and keep real-time location sharing to people you trust.

## Children's photos
Be especially careful with photos of children. Remove location, avoid showing school names or uniforms, and limit the audience to people you know. Ask other parents before posting photos of their children.

## Selling items online
Marketplace photos are often taken at home. Remove location from the files, avoid showing the outside of your home or your street, and photograph items against a plain background. Arrange to meet in a public place rather than sharing your address early.

## A quick checklist
Turn off location access for the camera app, or remember to strip it when sharing. Check the info panel of a photo before sending an original file. Use built-in tools to remove location. Crop or blur house numbers, street signs, number plates, and school logos. Check reflections and screens. Post after you leave a place. Limit the audience of photos showing children.

## What to do about photos already shared
Review photos you have posted on forums, marketplaces, blogs, or file-sharing sites. Replace originals with versions that have location removed, or delete them. For photos on social platforms, remove those that show your home or routines through their content. A short review of your most recent public photos covers most of the risk.

## Video, screenshots, and other files
Videos recorded on phones can carry location metadata in the same way as photos. Apply the same checks before sharing original video files. Screenshots usually do not include GPS coordinates, but they can show addresses, maps, and notifications on screen, so review them before posting.

Documents can contain metadata too. Word processors and PDF tools may store the author's name, organisation, and editing history. Check document properties before sharing files publicly, and use the export or inspect document options to remove personal information.

## Building a simple routine
The easiest approach is a single habit. Before sharing any original photo or video outside a trusted chat, open its details, remove location, and look at the picture for anything that reveals where it was taken. For social media posts, focus on the content check, since many platforms handle the metadata. A few seconds per photo is enough once the routine becomes automatic.

## Checking other people's photos of you
Photos friends take of you, or of your home, can also carry location data and reveal where you live. If someone plans to post a photo taken at your house, ask them to remove the location and avoid showing the street or house number. For shared albums, check whether the service displays a map of where photos were taken and turn that option off for albums others can see.

If you run a blog or website, check its image settings as well. Some publishing tools keep the original file, including metadata, even when they display a resized copy. Look for an option to strip metadata on upload, or remove it from photos before you add them.

For photos you keep only for yourself, location data can be genuinely useful, helping you find pictures from a trip or remember where something happened. There is no need to remove it from your private library. The point is to decide, each time you share, whether the people receiving the file should know exactly where it was taken.`,
  },
  {
    slug: "family-digital-footprint-review-with-teens",
    title: "A Family Digital Footprint Review: Helping Teens Check Their Own Accounts",
    description: "A practical, respectful way for parents and teens to review accounts together: find old profiles, tighten privacy, secure sign-in, and agree on habits that last.",
    date: DATE,
    tool: { href: "/guides/gaming-account-privacy", label: "Review gaming account privacy" },
    faqs: [
      { question: "Should parents run searches on their teen's usernames without telling them?", answer: "It works better as a shared activity. Explain why you want to review accounts together and let your teen run the searches. Trust makes it more likely they will come to you if something goes wrong." },
      { question: "At what age should teens manage their own privacy settings?", answer: "It depends on the teen and the platform's rules. Many platforms have minimum ages and teen-specific defaults. Start with shared reviews and gradually hand over responsibility as they show good habits." },
      { question: "What if we find something worrying during the review?", answer: "Stay calm and focus on fixing it together. Save evidence if it involves harassment or threats, use the platform's reporting tools, and contact the school or police if someone's safety is at risk." },
    ],
    body: `Teenagers often have more online accounts than their parents realise, and some were created years earlier with different usernames and looser settings. A family digital footprint review is a way to find those accounts, make them safer, and build habits together. It works best as a collaboration rather than a check-up: the goal is for teens to understand their own footprint and manage it confidently.

## Set the tone first
Explain why you want to do this. Frame it around safety and control: knowing what strangers can see, protecting accounts from takeover, and keeping private things private. Make it clear that the aim is not to read messages or punish past posts. Agree that your teen will run the searches and make the changes, with you helping.

Do your own accounts at the same time. Showing your own old profiles and fixing them alongside your teen makes the exercise fairer and more convincing.

## Make a list of accounts
Together, list every account you can think of: social apps, games, chat apps, video platforms, school tools, music services, and shopping accounts. Ask about accounts created for a single game, a school project, or a group chat. Check the email inbox your teen uses for welcome messages, and look at app stores for installed and previously installed apps.

Then run your teen's usernames, including old ones from younger years, through a username search. It can surface forgotten profiles on game and community sites.

## Look at each profile as a stranger would
Open each profile in a private browser window while signed out. Look at the name, photo, bio, location, school, friends or followers lists, and recent posts. Ask your teen what they think a stranger could work out: their school, their town, when they are at practice, who their friends are.

Talk about combinations. A school sports kit in one photo, a street in another, and a schedule in a bio together reveal more than any one post.

## Tighten privacy settings
For each account, work through the settings together. Set the account to private or friends-only where available. Limit who can message, comment, and send friend requests. Turn off location sharing and location on posts. Hide friends lists. Require approval for tags. Turn off options that let people find the account by phone number or email. Many platforms have teen-specific defaults and family controls; review those too.

For games and chat apps, limit messages and voice chat to friends, and review who can invite your teen to groups or servers.

## Secure sign-in
Make sure each important account has a unique password, ideally stored in a family-friendly password manager. Turn on two-step verification. Check that the recovery email and phone number are ones your teen, or you, can access. Talk about scams: free in-game currency, fake giveaways, and messages from friends' hacked accounts asking for codes or links.

## Clean up old content
Encourage your teen to look through old posts and photos and remove anything they would not want a future school, employer, or new friend to see. Focus on posts that reveal location, school, or personal information about others. Remind them that screenshots may exist, so removal reduces exposure rather than erasing it completely.

## Close accounts they no longer use
Old accounts with loose settings are a common source of problems. Close accounts your teen no longer uses through each platform's deletion process, after saving anything they want to keep. For games with purchases, check balances and remove saved payment methods first.

## Agree on habits
Finish with a short, realistic agreement rather than strict rules. For example: keep accounts private by default; do not share location publicly; tell a parent if someone online makes you uncomfortable; never share passwords or verification codes; check settings when an app updates; and repeat the review every six months.

Let your teen suggest some of the habits. They are more likely to follow rules they helped write.

## When something goes wrong
If your teen experiences harassment, threats, or pressure to share images, the priority is their safety and wellbeing. Reassure them they are not in trouble. Save evidence, use the platform's reporting tools, block the account, and contact the school or police where appropriate. Many organisations provide specialist support for young people facing online harm.

## A family review checklist
Explain the purpose and do your own accounts too. List accounts and run old usernames. View each profile signed out. Set accounts to private and limit messages. Turn off location. Hide friends lists and require tag approval. Secure passwords and two-step verification. Remove revealing old posts. Close unused accounts. Agree on habits and a date for the next review.

## Hand over responsibility gradually
As your teen shows good habits, let them run the reviews on their own and check in less often. The aim is that, by the time they leave home, managing their digital footprint is as routine as locking the front door.

## Conversation starters that work
Teens often respond better to questions than lectures. Try asking: If someone from a different school found this profile, what could they work out about you? Which of your accounts would you be annoyed to lose, and how would you get it back? Has anyone you do not know ever messaged you, and what did you do? Which app do you think collects the most information about you?

Listen to the answers. Teens often know more about platform features than parents do, and the review can be a chance for them to teach you, too.

## Adjusting for different ages
For younger teens, keep accounts private, manage recovery details yourself, and use the family controls platforms provide. For older teens, focus on understanding: why privacy settings matter, how scams work, and what to do when something goes wrong, while gradually letting them manage settings. For teens about to leave home, cover the accounts they will take with them, such as email, banking, and phone, and make sure the recovery options belong to them.

## Making the review a regular event
Pick a natural time to repeat the review, such as the start of each school term or after a birthday. Keep a short shared list of accounts, with the date of the last review, so you can see at a glance which accounts are new. Each review after the first takes much less time, and it becomes a normal part of looking after accounts rather than a special event. Over time, your teen will start doing parts of it on their own.

Keep the tone positive throughout. Praise good settings you find, not just problems, and thank your teen for showing you how an app works. A review that feels like teamwork is one they will be willing to repeat.`,
  },
];
