import { COMMUNITY_PLATFORM_ARTICLES } from "./community-platform-articles";
import { CREATOR_PLATFORM_ARTICLES } from "./creator-platform-articles";
import { MORE_PLATFORM_ARTICLES } from "./more-platform-articles";
import { SOCIAL_PLATFORM_ARTICLES } from "./social-platform-articles";

export type PlatformArticle = {
  name: string;
  description: string;
  intro: string;
  steps: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  help: { href: string; text: string };
};

export const PLATFORM_ARTICLES: Record<string, PlatformArticle> = {
  ...SOCIAL_PLATFORM_ARTICLES,
  ...MORE_PLATFORM_ARTICLES,
  ...COMMUNITY_PLATFORM_ARTICLES,
  ...CREATOR_PLATFORM_ARTICLES,
  "github-user": {
    name: "GitHub",
    description: "Check your own GitHub username and review public repositories, profile links, and commit email visibility.",
    intro: "A GitHub profile can point to repositories, old project links, and contribution activity. If you used GitHub for both personal and public work, review what your profile shares and what individual repositories disclose. The public username check gives you a lead and your signed-in settings help you confirm you own the account.",
    steps: [
      { title: "Confirm the profile address", text: "Open GitHub independently and use the username shown in your account settings. This check looks for a public user response associated with the handle you enter. It does not reveal private repositories or establish whether you control them. Compare the returned profile with the public profile linked from your own signed-in account. An organization with a similar name should be reviewed through its own settings and permissions." },
      { title: "Read the profile as a visitor", text: "Open your confirmed profile in a signed-out window. Look at the bio, website link, profile README, pinned repositories, and any contact fields that appear. Open one old pinned repository and check its README separately. A project page may still point at an obsolete contact form or a personal profile even after you update your GitHub biography. Update both when you control both." },
      { title: "Check email and contribution visibility", text: "Your public profile email and the author address recorded in a commit are separate. Review GitHub's email privacy settings and the email configured for future commits on devices you use. Changing an account setting does not rewrite existing commit history. If older commits contain information you want removed, check the scope first and coordinate with maintainers before making changes to a shared repository." },
      { title: "Keep access while cleaning up", text: "Review active sessions, authorized integrations, and recovery methods in your account settings. Revoke access you no longer need and test sign-in after changing a recovery method. Before removing a repository or changing its visibility, check who depends on it, who owns it, and which links you may want to keep. Make one change and revisit the signed-out view before moving to the next." },
      { title: "Review a repository you no longer maintain", text: "Take one public repository from an older project and inspect the description, issues, and contact links while signed out. Decide whether it should remain available as a reference, be archived, or have specific public information updated. If a package, demo, or website still depends on the repository, test that relationship before making a change. Leave a short note for collaborators if the project is shared." },
      { title: "Check public gists, organization links, and package references", text: "Your GitHub profile can point to public material beyond the pinned cards. Open the Gists link for your account and check whether old snippets show a temporary service URL, copied configuration, or contact details you no longer mean to share. Then check public organization listings and release notes for projects that identify you by an older handle. These are independently published pages, so keep a short list of the maintainers or settings you need to reach." },
      { title: "Test change impact on Git and published documentation", text: "If your username will change, choose one repository you administer and record its current remote URL before editing the profile. Check that project documentation and the badges you publish still lead to the intended repository afterward. If a dependency reference, package index, or external tutorial uses the old address, update it in the place that owns the reference. Review GitHub?s current rename guidance before you rely on a redirect." },
    ],
    faqs: [
      { question: "Can I make my GitHub profile private?", answer: "GitHub offers a private profile setting that hides details such as your activity and achievements from other users. It does not change repository visibility, so public repositories stay public until you change them individually." },
      { question: "Why can an old GitHub username lead to a different page?", answer: "A username can be changed or reused over time. A stored profile link may redirect or eventually identify a different account. Confirm the current URL from settings before treating an old link as evidence, and update links you maintain." },
      { question: "Will removing my profile email remove it from old commits?", answer: "Your current profile field and existing commit metadata are separate. Verify the current profile while signed out and review any affected repository through its official controls. Consult GitHub's guidance before changing history that other contributors use." },
    ],
    help: { href: "https://docs.github.com/en/account-and-profile", text: "GitHub account and profile documentation" },
  },
  instagram: {
    name: "Instagram",
    description: "Check your own Instagram handle and review the profile fields, tags, and contact options visible to other people.",
    intro: "A handle you remember using on Instagram may have changed or may now belong to another profile. Start with the username in your own account settings and use the check as a lead. Once you confirm the account, look at which information is still visible outside the audience you selected for your posts.",
    steps: [
      { title: "Use the handle rather than your display name", text: "Copy the username from the profile you administer. An Instagram display name can be similar on many profiles, and an older handle can differ from the one in your settings. The public route can return a profile, a sign-in page, or an unavailable response. If the check is unclear, open the official app directly and compare the address in your settings with a signed-out visit to your own profile." },
      { title: "Look at your bio, links and contact options", text: "A private account still has a profile presence. Review the name, avatar, bio, and links visible outside your approved audience. If you use the account for professional work, check what any category or contact option actually reveals. Decide how you want people to reach you and remove an old address or link if it no longer fits your purpose." },
      { title: "Review audience and tagged content separately", text: "Open the settings for your account's audience, tags, and mentions in the official app. Check one recent post, an older post you care about, and a tagged item. Material published from another account can remain under that account's controls. If something needs correction, use the platform's options to manage tags or ask the original poster to edit it privately." },
      { title: "Protect the account before making a major change", text: "Update obsolete recovery information, review recent sign-in activity, and set up a supported verification method. If you change the username, update the portfolio pages, contact cards, and other links you control. Review the new address while signed out and check that your intentional public contact route still works. Keep a brief note explaining the change for your next review." },
      { title: "Test one recent and one older profile link", text: "Check a current profile link on your own website and an older link you used in a newsletter, portfolio, or other account. Write down which address still works for each. Replace stale links that you control. If you used Instagram for a past project, decide whether the archived project should still send visitors to your current profile, or whether it should link to a stable project page." },
      { title: "Check the accounts you have linked in Accounts Center", text: "Open Accounts Center from the Instagram account you confirmed and review any other profiles that appear with it. Look for shared sign-in and cross-profile sharing settings that you actually use. If you have both a public creator profile and a personal profile, choose deliberately which account can share a post to the other. Check the active profile icon before publishing or editing, especially after switching accounts on the same device." },
      { title: "Review Story Highlights and account suggestions individually", text: "Open a Highlight you saved long ago and look at its cover, title, and stories in order. Removing an outdated link from the bio does not revise a caption that still identifies another profile. Review discovery settings and any contact uploads you no longer want to use through Instagram?s own controls. Reopen one Highlight and the profile header after your changes so you can confirm which surface now shows the updated details." },
    ],
    faqs: [
      { question: "How do I find my own Instagram profile link?", answer: "Open your profile in the app and use the share or copy profile link option. The address is instagram.com followed by your current username, so it changes if you rename the account." },
      { question: "Does a missing check mean my Instagram account is gone?", answer: "An external request may encounter a sign-in prompt or an unavailable profile, and the username may have changed. Check the current handle and account status in the official app or use Instagram's recovery assistance." },
      { question: "Does changing the account audience hide everything that mentions me?", answer: "The setting controls the account and content you publish under Instagram's rules. Posts from other accounts, links shared elsewhere, and public profile basics can remain visible. Compare the signed-out view and address each remaining item where it is controlled." },
    ],
    help: { href: "https://help.instagram.com/", text: "Instagram Help Center" },
  },
  reddit: {
    name: "Reddit",
    description: "Find the public page for your own Reddit username and review older posts, comments, profile details, and account security.",
    intro: "A Reddit profile review is useful if you used a username over a long period or posted in several different communities. The username check evaluates whether Reddit serves a recognizable public profile for the handle. Make your decisions through your own account records and the individual posts or comments you still control.",
    steps: [
      { title: "Verify which Reddit account you are reviewing", text: "Use the username shown in your signed-in profile rather than the display name or part of a community URL. Some people maintain more than one account for different interests. Keep their handle records separate so you do not edit the wrong profile. A recognized user page can identify a possible account, but it offers no proof that the person who entered the handle controls it." },
      { title: "Check the profile and an individual contribution", text: "Open the confirmed public profile while signed out. Review the profile description and any links you intentionally added. Then open one post and one comment you wrote on their own community pages. Content may still be visible in its original community even when the profile's presentation is curated. The separate view makes it easier to decide which material needs attention." },
      { title: "Handle past posts based on what they reveal", text: "Look for information you did not intend to share broadly, such as a link to a current public identity or a detail that no longer belongs in the discussion. If you change or remove content, check the exact page afterward. Quotes, replies, and external copies may be controlled elsewhere. Avoid editing a useful community thread solely because a different account shares a similar username." },
      { title: "Review access and plan for closure", text: "Verify your recovery email and review authorized connections or active sessions through Reddit's own settings. If you intend to delete the account, check whether you want to remove or edit particular posts first and use the provider's current deletion guidance. Record the relevant public links before losing access if you need to confirm their status afterward." },
      { title: "Check your own community links before sharing them", text: "Open a public link you previously shared to a comment or discussion. Identify whether it leads directly to your contribution or to a view that emphasizes the surrounding thread. If that contribution links to an older profile or portfolio, decide whether it is worth updating. For a report, give moderators the relevant thread link without reposting details in an unrelated community." },
      { title: "Check saved drafts, subscriptions, and communities carefully", text: "Use Reddit?s official account settings and your own activity to map which account you use for each purpose. Keep a note of public communities where a comment links to a project or website you still maintain. For a long thread, inspect the individual comment URL and its surrounding replies before editing. The public profile list can help you find the item, while the community page is where the original discussion remains." },
      { title: "Recheck the public result after a profile edit", text: "For example, a profile description may no longer mention a public project after you update it, while a pinned post still links to that project. Confirm which of those links should remain. If a community has quoted older text you wrote, use its moderation process if you need help and avoid providing unrelated account details. Keep your own case note short and record whether you checked the profile or the specific thread." },
    ],
    faqs: [
      { question: "Can I change my Reddit username?", answer: "No. Reddit usernames are permanent. You can set a display name in your profile settings, or create a new account and delete the old one if the username itself identifies you." },
      { question: "Does removing an account also remove all of its posts and comments?", answer: "Account deletion and deleting individual posts or comments are separate actions on Reddit. Check Reddit's current deletion instructions before proceeding. Review any specific public thread you care about after making changes." },
      {
        question: "Why might a Reddit profile return no clear result?",
        answer: "Rate limits, inaccessible profiles, generic error pages, or temporary restrictions can make an external check inconclusive. If you remember using the account, verify the username through your own sign-in or recovery instead of relying on repeated public scans.",
      },
    ],
    help: { href: "https://support.reddithelp.com/", text: "Reddit Help" },
  },
  steam: {
    name: "Steam",
    description: "Check your own Steam community profile and review its public URL, profile visibility, and account recovery protections.",
    intro: "Your Steam sign-in name, displayed profile name, and custom community URL serve different purposes. This check is for the public community address. Use it to verify how your own public profile appears and decide which profile information should remain visible to people who are not signed in.",
    steps: [
      { title: "Find your public community address", text: "Open your own Steam profile from the official client or website. If you set a custom community URL, use its public alias in the tool. Some account URLs use a numeric identifier instead of a vanity name. A missing vanity result can occur even when your account still exists. Never enter your private Steam sign-in name, your password, or an account recovery code." },
      { title: "Review the profile from the outside", text: "Use a signed-out browser to open the address you verified. Check the public display name, biography, artwork, and links that appear. Steam provides privacy settings for separate parts of the profile, such as game details and inventory. Review these separately because you may want to keep a profile visible while limiting particular details to friends or to yourself." },
      { title: "Keep your purchases accessible", text: "Review Steam Guard through the official settings and confirm you can access the recovery information associated with your account. Changing a profile alias does not substitute for securing your sign-in. When replacing a phone or verification method, complete and verify the transition before giving up the old device. Keep purchase records and emergency recovery information where you can find them privately." },
      { title: "Update addresses and retest visibility", text: "If you change a custom URL, update the places where you published it, including work you maintain on other sites or your public community bios. Then visit your new address while signed out and test the settings you intended to change. Consider the effect on friends or collaborators who may have bookmarked the old link. Give them the new link directly if they still need it." },
      { title: "Check the practical effect of each privacy setting", text: "A change to game details can affect what other people see about your owned games or activity even while your profile itself remains easy to find. Verify the exact part you wanted to change. If you trade or play with friends, confirm that your intended collaborators still have the access you want them to have, and share your current public URL only where it is needed." },
      { title: "Check which Steam Community pages still refer to you", text: "Open your own recent Community review or a Workshop item where you appear as the creator. Look at the profile link beside it and compare it with the address you intend to share. If you change the display name for a group of friends, revisit any public bio or item descriptions you can edit. Keep site messages about a failed profile check separate from actual issues you can see in the signed-in client." },
      { title: "Inspect trade and inventory visibility with a specific example", text: "Visit your own profile?s public inventory link and compare the signed-out result with the audience selected in Steam?s privacy page. Review a trading or community link you still have on another site and remove it if you no longer want people to use it. Confirm that the setting did not interfere with sharing you still rely on with friends. Use Steam?s own help pages for questions about account and trade access." },
    ],
    faqs: [
      { question: "Why does my Steam profile show old names?", answer: "Steam can keep a list of recent profile names. When editing your profile you can clear previous aliases, and you can set your profile to friends only or private to limit who sees it." },
      { question: "Can several Steam profiles have the same displayed name?", answer: "Displayed names can be similar or shared. Use the exact URL listed on your own verified profile. If there is no custom alias, open your own official profile link directly before concluding a scan output is relevant." },
      { question: "What should I check before closing a Steam account?", answer: "Review the official deletion guidance, purchases, wallet balance, subscriptions, and data you may need. Try more limited profile privacy controls first if your goal is simply to change what visitors can see. Use Steam Support if you cannot access a confirmed account." },
    ],
    help: { href: "https://help.steampowered.com/en/faqs/view/588C-C67D-0251-C276", text: "Steam Profile Privacy documentation" },
  },
};

export function getPlatformArticle(slug: string): PlatformArticle | undefined {
  return Object.hasOwn(PLATFORM_ARTICLES, slug) ? PLATFORM_ARTICLES[slug] : undefined;
}
