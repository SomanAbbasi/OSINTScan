import type { PlatformArticle } from "./platform-articles";

export const SOCIAL_PLATFORM_ARTICLES: Record<string, PlatformArticle> = {
  snapchat: {
    name: "Snapchat",
    description: "Search for your own Snapchat username, verify your public profile link, and review who can see your Stories, find your account, or view your location.",
    intro: "Start a Snapchat username search with the handle shown in your own Snapchat settings. Your Display Name can look familiar on several accounts, while your username identifies your account and appears in your profile link. Use the public check to test that link and then review the separate audiences for your Public Profile, Stories, and Snap Map.",
    steps: [
      {
        title: "Find the username on the account you control",
        text: "Open Snapchat directly and tap the avatar in the upper corner to find your profile. Open the account settings and compare the Username field with the label at the top of the screen. For example, a profile displayed as River Sketches might have a shorter handle recorded in settings. Use the actual handle in the check. If you have had two accounts or switched phones, confirm which account is open before editing its profile.",
      },
      {
        title: "Compare the public address with the app",
        text: "The check evaluates the public Snapchat address for the handle you supply, such as snapchat.com/@yourhandle. A matching page can be a useful lead even if a visitor sees very little on it. Compare that address with a profile link you copy from your own Snapchat account. If the browser opens a general landing page or asks you to continue in the app, finish the verification in Snapchat instead of treating the response as proof that the account disappeared.",
      },
      {
        title: "Inspect your Public Profile as a separate surface",
        text: "If your profile screen offers My Public Profile, review its photo, bio, background, saved Stories, and any older public links you still use. Think about the purpose of each item. A public link to your current art page may be intentional, while a saved Story containing a school logo or a location caption may serve no purpose now. Reopen the profile after removing or updating an item and check that it is the item you meant to change.",
      },
      {
        title: "Review Stories, contact settings, and discovery",
        text: "In Snapchat settings, inspect who can contact you, who can see your Story, and whether your account can appear in Find Friends. If you publish publicly, review the audience selector before your next post and look at saved public material separately. A narrower audience for your next Story does not remove an older item on your Public Profile. Make a note of the audience you intend to use for family posts and another for work you publish openly.",
      },
      {
        title: "Check Snap Map and verification methods",
        text: "Open Snap Map and review who can see your location. If you use Ghost Mode or a limited audience, verify the selected setting explicitly. Look separately at photos or Stories you have already published with recognizable landmarks or location text. Before changing your username, confirm that your account recovery methods still work, review your verification settings, and save any public links you need to update. Use the Snapchat help page for the current rename limits.",
      },
      {
        title: "Plan your follow-up after a username change",
        text: "If you change your Snapchat username, update a bio, portfolio, link hub, or printed contact card that listed the old address. Test the new link outside the app and confirm it points to the profile you just edited. Save the current address in your account inventory so you can recognize it later. When an old link shows a blank page or an unrelated profile, leave that page alone and replace references you control.",
      },
    ],
    faqs: [
      { question: "Can I change my Snapchat username?", answer: "Snapchat allows a username change on a limited schedule, currently about once a year. Your display name can be changed more often. After a change, your old username is not reassigned to you automatically." },
      {
        question: "Can I use my Snapchat Display Name in the username search?",
        answer: "Use the exact username from Snapchat settings or the part after @ in your public profile link. Display Names can be shared by several accounts and may contain formatting absent from the handle. Your signed-in settings provide the right identifier for your own self-audit.",
      },
      {
        question: "What if my Snapchat profile match is missing or inconclusive?",
        answer: "Check whether you changed the handle and whether you are viewing a public profile address. A browser landing page can reveal little about the account. Open Snapchat through its official app and compare the handle and profile link there before adding the account to your audit notes.",
      },
    ],
    help: {
      href: "https://help.snapchat.com/hc/en-us/articles/7012343074580-How-do-I-change-my-privacy-settings-on-Snapchat",
      text: "Snapchat privacy settings",
    },
  },
  tiktok: {
    name: "TikTok",
    description: "Search for your own TikTok username, verify your profile link, and audit video audiences, reusable content, and profile visibility.",
    intro: "A TikTok self-audit starts with the @username listed in your account settings and in your public profile address. Compare that address with your own sign-in information before acting on a result. Once you confirm the account, review the profile that a visitor can see and the permission settings attached to individual videos.",
    steps: [
      {
        title: "Distinguish the link handle from your nickname",
        text: "Open the TikTok profile you administer and compare the Username and Name fields in Edit profile. You may have chosen a readable nickname for your videos and a different handle for the address. Put the handle from the address into the search, without the leading @. If you signed in using another identity provider, verify that TikTok opened the intended account before changing settings or comparing a saved link.",
      },
      {
        title: "Check how TikTok presents your profile outside the app",
        text: "OSINTScan checks a public TikTok embed response for the profile address. That response can differ from the profile view you get after signing in. Compare a lead with the link copied from your own account. Then open your public link in a signed-out browser. A site prompt, a regional message, or an unsupported embed can make a check inconclusive even when the account still appears in TikTok.",
      },
      {
        title: "Audit the profile details a visitor can still see",
        text: "Look at your name, username, profile picture, and bio from the perspective of someone who does not follow you. If you use the same photo on an unrelated profile, consider whether you meant for visitors to connect the two. Review any link in your bio separately. An old shop or public page can expose fields unrelated to TikTok itself. Replace a link that no longer fits the account or leads to a property you no longer maintain.",
      },
      {
        title: "Check privacy at the account and video levels",
        text: "Review the public or private account setting first. Then open an older video, a current video, and a pinned item and read each available audience choice. Make an intentional decision for each group of posts. For videos that depend on context, a public caption or background detail may disclose more than you meant to share. Adjust the audience or edit material you control, and confirm the result from a signed-out view.",
      },
      {
        title: "Review how other people can interact with your videos",
        text: "Inspect the controls TikTok offers for comments, downloads, Duet, and Stitch. A creator who wants a specific collaboration may accept broader permissions on a few clips while using more limited settings elsewhere. Check the controls attached to each video you care about. Copies that someone already saved or published elsewhere may still need separate follow-up through the platform hosting them.",
      },
      {
        title: "Close the loop after a rename or security change",
        text: "If you update your handle, check any external bio, storefront, or creator page that links to TikTok. The text on the link and its actual destination can change independently. Compare the new address while signed out. While you are in the account, review trusted devices and available verification settings, then test your usual sign-in flow before abandoning a recovery method or replacing a device.",
      },
    ],
    faqs: [
      { question: "Can I change my TikTok username?", answer: "Yes, TikTok lets you change your username, with a waiting period between changes. Your profile link changes too, so update links you have shared elsewhere." },
      {
        question: "Does a private TikTok account remove its username from public view?",
        answer: "TikTok says some profile basics, including the username, remain visible on a private account. Content and interaction permissions are separate. Verify your own profile while signed out and use the official settings to see which items have a narrower audience.",
      },
      {
        question: "Why can a known TikTok profile be missing from my username results?",
        answer: "An unavailable embed, a changed username, or a temporary service restriction can leave the public check inconclusive. Confirm the handle and share link in your own TikTok account. If those differ from your saved address, replace any outdated link you control.",
      },
    ],
    help: {
      href: "https://support.tiktok.com/en/account-and-privacy/account-privacy-settings/choosing-between-a-private-or-public-account",
      text: "TikTok public and private account settings",
    },
  },
  x: {
    name: "X (Twitter)",
    description: "Look up your own X or Twitter username manually, confirm your current profile address, and review post visibility, connected apps, and account access.",
    intro: "You can verify an X (formerly Twitter) username by comparing the handle in your own account settings with the address of your public profile. OSINTScan provides the manual steps on this page. Review the whole profile, including your pinned post and outside links, before changing a username you still use for work or personal publishing.",
    steps: [
      {
        title: "Read the handle from your signed-in X account",
        text: "Open X directly and find the handle in your profile or account information settings. The handle follows the @ symbol and differs from the display name at the top of your profile. Compare it with the username in your saved sign-in record. A team can choose the same display name as another team, and a similar spelling can look persuasive without identifying the same account.",
      },
      {
        title: "Check the public profile address you actually share",
        text: "Copy the current address from your profile and open it in a signed-out browser. You may have older references that were saved with a twitter.com address. Record the address your account now shows and verify the destination of any old links before you replace them. X can display a sign-in gate, a limited view, or an unavailable message, so the signed-in copy of your account information is the better ownership check.",
      },
      {
        title: "Separate protected posts from profile details",
        text: "Review your post audience settings and then inspect the information around the posts. A bio, header image, pinned item, website link, or recognizable handle may reveal a connection you no longer intend. Review the signed-out view after any change. If you want particular posts to remain shareable, decide that before changing the audience for the whole account and consider whether an old pinned link still serves its purpose.",
      },
      {
        title: "Inspect discoverability separately from the public bio",
        text: "Under Privacy and safety, check the discoverability and contacts controls for the account you are reviewing. If you have imported contacts in the past, see what remains in the account's contact settings. Choose the discovery options that fit this account's purpose. A personal account and the public account for a project can use different settings, so recheck the active handle before saving changes.",
      },
      {
        title: "Audit sessions and connected applications",
        text: "Open the account's apps and sessions controls. Review unfamiliar sessions and grants you no longer use, especially integrations that can publish or modify content. If a scheduler is still important, verify what it can do before removing its access. When a grant looks unfamiliar, use X's own account-security screens and record the action privately. Avoid moving recovery secrets or session details into your username check notes.",
      },
      {
        title: "Update dependent links after changing the handle",
        text: "List the places you intentionally shared the account, such as a link hub, press bio, repository profile, or conference page. Replace direct links you own and ask maintainers to correct important external references. Test one old link and one new link to observe where each actually leads. For a shared account, coordinate changes with the people who publish there and confirm that they can still reach the account afterward.",
      },
    ],
    faqs: [
      { question: "How do I limit who can see my posts on X?", answer: "Turn on the protect your posts option in privacy and safety settings. Only approved followers will see new posts, and existing followers keep access unless you remove them." },
      {
        question: "Does OSINTScan automatically check an X or Twitter username?",
        answer: "X is a manual review on this page. Use your own X account settings and current public profile address together. The OSINTScan username search can check the other supported public sources when you want to audit a handle you have used elsewhere.",
      },
      {
        question: "Can protecting my X posts fix old links to my profile?",
        answer: "Post audience settings and profile links solve different problems. Check what the signed-out view displays after changing the audience, then update outdated links you control. For a reference published by someone else, contact the source if the change matters.",
      },
    ],
    help: { href: "https://help.x.com/en/managing-your-account/change-x-handle", text: "X username and profile guidance" },
  },
  "youtube-channel": {
    name: "YouTube",
    description: "Search for your own YouTube handle, verify your channel address, and review what your public profile, playlists, and videos show.",
    intro: "Your YouTube handle identifies a channel and is separate from the channel name people see under a video. If you've had more than one channel or kept a link from years ago, verify which channel you are editing before changing visibility, renaming it, or taking down its content.",
    steps: [
      {
        title: "Find the handle on the correct channel",
        text: "Go to YouTube directly, switch to the channel you want to inspect, and find its handle on the channel page or in YouTube Studio. For the username check, enter the part after @. A personal channel and a channel you use for a business can both be reachable after one sign-in, so compare a known upload, listed channel name, or channel ID before you change anything.",
      },
      {
        title: "Reconcile current and legacy channel links",
        text: "You may have several valid-looking links for the same channel. A handle address starts with @, a channel ID identifies a specific channel, and older public links can use previous channel formats. Compare where each link lands before replacing it. If a footnote in an old project links to a historical address, record the current channel link and update references you can edit yourself.",
      },
      {
        title: "Review what a visitor can see on the channel",
        text: "Open your channel while signed out. Inspect the header, description, links, featured items, and recent videos. Think about which links connect this channel to your other accounts and whether each connection is still intentional. An old business address or personal link can remain in a video description even after you change the channel description, so review a recent upload and an older upload separately.",
      },
      {
        title: "Choose a visibility setting for each item",
        text: "Use YouTube Studio to review videos and playlists individually. A public item can surface through a channel or search, while an unlisted item can be reached by people with its link. A private video has a more limited sharing model. Match each setting to your actual intent. If you remove an item from the channel layout, confirm its own visibility and test whether a link you previously shared still opens.",
      },
      {
        title: "Review public activity outside your channel page",
        text: "Your handle can appear beside comments or in video descriptions other people published. Open a comment you wrote from your own history and see how your profile card appears in context. Also check subscriptions visibility if you want to control what your channel publicly associates with. Use YouTube's settings and tools for your own activity, and direct any requests about third-party content to the appropriate source.",
      },
      {
        title: "Coordinate changes to shared or professional channels",
        text: "Check permissions in YouTube Studio before renaming, hiding, or deleting a channel shared with collaborators. Plan how you will update a website embed, a sponsor page, or a printed reference that still points at a former handle. Once the change is made, test the signed-out address and one representative video. Keep an account recovery method current so you can manage permissions later.",
      },
    ],
    faqs: [
      { question: "What is a YouTube handle?", answer: "A handle is the unique @ name that forms your channel address at youtube.com followed by @ and the handle. It is separate from the channel name and can be changed within limits set by YouTube." },
      {
        question: "Why can two links lead to the same YouTube channel?",
        answer: "YouTube supports a handle address and a channel ID address, and older personalized links may still resolve to the same channel. Compare the destination while signed out and confirm the channel in Studio before deciding which link to share.",
      },
      {
        question: "Does an unlisted YouTube video stay private?",
        answer: "People who have the link can generally view and reshare an unlisted video. Check the video's specific privacy setting in Studio if it is intended only for a defined audience. A username match says nothing about the visibility of a particular video.",
      },
    ],
    help: { href: "https://support.google.com/youtube/answer/11585688?hl=en", text: "YouTube handles and channel links" },
  },
  facebook: {
    name: "Facebook",
    description: "Search for your own Facebook username, confirm the public profile URL, and review post audiences, tagged items, and account visibility.",
    intro: "The username in a Facebook profile link can differ from the full name displayed above the timeline. Start with the address from the account you control and confirm the public view before acting on a search result. Review settings for your personal profile separately from any Page or group you help manage.",
    steps: [
      {
        title: "Find the address of the profile you mean to review",
        text: "Open your own profile through the official Facebook site or app and find its public link using the profile menu or your browser address bar. Check whether the address contains an identifiable username or a numeric profile ID. A name shown in a public post may refer to several accounts. Use the handle from your own records, and verify a profile with a numeric address directly from your account.",
      },
      {
        title: "Check what the signed-out view displays",
        text: "Open the profile link in a signed-out browser or use the public view available within Facebook. Write down the profile fields a visitor can actually see. Focus on current workplace information, profile pictures, and any link that points to another account. An older cached link or a browser sign-in prompt can make a public username check inconclusive, so make the verification inside the account when necessary.",
      },
      {
        title: "Review your post audience and tagged items",
        text: "Check the audience on a new post before publishing, then examine one older post and one item another person tagged you in. Each post can have a different audience. Review the profile and tagging controls available to you, especially whether items appear on your profile. A tag removal or a change to your own profile may leave the original post visible to its audience on the publisher's page.",
      },
      {
        title: "Inspect contact, links, and discovery controls",
        text: "Use Facebook's Privacy Checkup or its privacy settings to review public contact fields, the visibility of your profile information, and relevant discovery options. If you rely on a profile for professional networking, keep a current contact path and remove information you no longer want there. Open one link from your bio and check what its destination displays independently of your Facebook privacy settings.",
      },
      {
        title: "Confirm that a Page or group has another manager",
        text: "Check your access roles before removing an old account or changing how you sign in. If your profile is the only one that can administer a Page or group you want to keep running, arrange the handover first. Ask the replacement manager to verify their access through Facebook. Save any records you still need and keep the personal profile change independent of the transfer.",
      },
      {
        title: "Verify sign-in and confirm your new public view",
        text: "Review the devices signed into your account and the available verification settings through the official account-security screens. Check that a recovery method is reachable today. After you update the profile or modify an audience, revisit the same public link and check the exact fields you changed. Update external references you control, especially a business directory or profile that still points at an earlier address.",
      },
    ],
    faqs: [
      { question: "Can I limit who sees my old Facebook posts?", answer: "Facebook offers a setting to limit past posts, which changes older public or friends-of-friends posts to friends only. You can still change individual posts afterwards." },
      {
        question: "Can I search for my Facebook profile using my full name?",
        answer: "Use the username from the profile link rather than a display name. Display names are not unique. If your profile address uses a numeric ID, use the link obtained from your own account settings and verify it through Facebook directly.",
      },
      {
        question: "Does limiting future Facebook posts also hide older posts and tags?",
        answer: "Check the audience of older posts and the relevant tagging controls separately. Facebook can apply different audiences to previous posts, new posts, and content published by other accounts. Verify the specific public item you want to change after adjusting its settings.",
      },
    ],
    help: { href: "https://about.fb.com/news/2020/01/privacy-checkup/", text: "Facebook Privacy Checkup" },
  },
};
