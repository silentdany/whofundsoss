import { slugEquivalents } from "@/lib/slug-aliases";
/**
 * SEO spam denylist (versioned, explicit, no heuristic).
 *
 * Company pages listed here are rendered `noindex,follow` and left out of
 * sitemap.xml. They never get a rank and are not counted in ranked totals
 * (scripts/data/apply-denylist.py). Their row and company page stay, with the
 * published figures, so the call can be checked.
 *
 * Scope: gambling / casino / betting, sellers of followers, likes, views,
 * reviews or traffic, link spam, piracy guides, adult, and commercial
 * sponsors with no open-source link. Add or remove a slug
 * with a one-line reason; review in PR.
 *
 * Reviewed and NOT listed: cryptonewsz (crypto news), cryptomoonpress (crypto news), crypto-tracker (crypto tool), seolead (unclear business), buycheaprdp (RDP hosting), hashtags-for-likes (hashtag tool), open-apk-file (file utility), upgrow (growth agency), redreply (Reddit marketing SaaS; not clearly spam), sxl-cn (Strikingly / sxl.cn, OC backer of babel, vuejs, webpack; kept in the ranking 2026-10-12).
 *
 * Public copy: `/denylist` · `/denylist.json` · `/denylist.md` (v2026-12-21.1).
 * v2026-12-21.1 · as of 2026-12-21
 */
export type SpamCategory =
  | "gambling"
  | "fake-engagement"
  | "fake-reviews"
  | "fake-traffic"
  | "link-spam"
  | "piracy"
  | "adult"
  | "commercial-unrelated";

export const SPAM_DENYLIST_VERSION = "2026-12-21.1";

/** Who flagged it: "qa" = QA sitemap review, "dev" = Dev pass, "data" = Data triage. */
export type SpamSource = "qa" | "dev" | "data";

export const SPAM_DENYLIST: Readonly<Record<string, { category: SpamCategory; source: SpamSource; reason: string }>> = {
  // gambling
  "1win": { category: "gambling", source: "dev", reason: "online casino / sportsbook" },
  "777": { category: "gambling", source: "dev", reason: "Ukrainian online casino" },
  "allfreechips": { category: "gambling", source: "data", reason: "casino bonus / gambling affiliate site (Dany decision 2026-11-09)" },
  "au-internet-pokies": { category: "gambling", source: "dev", reason: "online pokies" },
  "automatenspieler": { category: "gambling", source: "dev", reason: "German slot machine site" },
  "aviator": { category: "gambling", source: "data", reason: "1Win casino / sports betting (techyguy.in)" },
  "banzaibet": { category: "gambling", source: "qa", reason: "online casino" },
  "baocasino": { category: "gambling", source: "data", reason: "online casino (baocasino.com + OC)" },
  "bdg-game": { category: "gambling", source: "dev", reason: "colour prediction gambling app" },
  "betbry": { category: "gambling", source: "dev", reason: "online betting" },
  "betking": { category: "gambling", source: "dev", reason: "Ukrainian online casino" },
  "bonusfinder-canada": { category: "gambling", source: "dev", reason: "casino bonus site" },
  "bonusoid": { category: "gambling", source: "dev", reason: "casino bonus site" },
  "bonustwist": { category: "gambling", source: "dev", reason: "casino bonus site" },
  "book-of-ra-german": { category: "gambling", source: "dev", reason: "German slot machine site" },
  "bsc-news": { category: "gambling", source: "data", reason: "Thai gambling affiliate (name พนัน)" },
  "daman-game": { category: "gambling", source: "dev", reason: "colour prediction gambling app" },
  "daman-game-login": { category: "gambling", source: "dev", reason: "colour prediction gambling app" },
  "fortune-games": { category: "gambling", source: "dev", reason: "sweepstakes casino" },
  "fortune-tiger": { category: "gambling", source: "dev", reason: "slot gambling game" },
  "fruityking-nz": { category: "gambling", source: "dev", reason: "online casino" },
  "fun88": { category: "gambling", source: "dev", reason: "online casino / sportsbook" },
  "funrize-social-casino": { category: "gambling", source: "data", reason: "social casino (funrize.com)" },
  "hollandsegokken-nl": { category: "gambling", source: "dev", reason: "Dutch online gambling" },
  "https-chicken-roadd-com": { category: "gambling", source: "dev", reason: "crash gambling game" },
  "ilmaiset-pitkavetovihjeet": { category: "gambling", source: "dev", reason: "betting tips / betting bonuses" },
  "kajino-com": { category: "gambling", source: "dev", reason: "online casino" },
  "kasinohai-com": { category: "gambling", source: "qa", reason: "Finnish online casino listing" },
  "kasinosivut": { category: "gambling", source: "qa", reason: "Finnish online casino listing" },
  "kasino-utan-svensk-licens": { category: "gambling", source: "data", reason: "Swedish casino affiliate guide (kasino-utan-svensk-licens.com); same OC account as excluded nettcasinobonus-com" },
  "kasinot-fi": { category: "gambling", source: "qa", reason: "Finnish online casino listing" },
  "kasynohex": { category: "gambling", source: "dev", reason: "Polish online casino listing" },
  "netpositive": { category: "gambling", source: "dev", reason: "Polish bookmaker ranking" },
  "nettikasinolista-com": { category: "gambling", source: "qa", reason: "Finnish online casino listing" },
  "nettikasinot": { category: "gambling", source: "qa", reason: "Finnish online casino listing" },
  "nettikasinot-media": { category: "gambling", source: "qa", reason: "Finnish online casino listing" },
  "nettikasinot-org": { category: "gambling", source: "qa", reason: "Finnish online casino listing" },
  "coinsmania": { category: "gambling", source: "data", reason: "social casino (coinsmania.com); name uses a Cyrillic С homoglyph" },
  "ok-win": { category: "gambling", source: "dev", reason: "colour prediction gambling app" },
  "parhaatnettikasinot-com": { category: "gambling", source: "qa", reason: "Finnish online casino listing" },
  "parimatch": { category: "gambling", source: "dev", reason: "sportsbook / casino" },
  "payid-pokies": { category: "gambling", source: "dev", reason: "online pokies" },
  "pelisivut": { category: "gambling", source: "dev", reason: "Finnish online casino listing" },
  "plinko-game": { category: "gambling", source: "dev", reason: "plinko gambling game" },
  "plkasynaonline": { category: "gambling", source: "dev", reason: "Polish online casino listing" },
  "riversweeps-internet-cafe-sweepstakes-software": { category: "gambling", source: "dev", reason: "sweepstakes slot software" },
  "slotoking": { category: "gambling", source: "qa", reason: "Ukrainian online casino" },
  "spelpaus-co": { category: "gambling", source: "dev", reason: "casinos without Swedish self-exclusion" },
  "spin-paradise": { category: "gambling", source: "data", reason: "casino affiliate / parked lander" },
  "tiranga-game": { category: "gambling", source: "dev", reason: "colour prediction gambling app" },
  "topkasynoonline-pl": { category: "gambling", source: "dev", reason: "Polish online casino listing" },
  "uudetkasinot-com": { category: "gambling", source: "qa", reason: "Finnish online casino listing" },
  "vedonlyontibonukset-com": { category: "gambling", source: "dev", reason: "betting bonuses" },
  "vegas": { category: "gambling", source: "dev", reason: "Ukrainian online casino" },
  "voetbalgokken": { category: "gambling", source: "dev", reason: "Dutch sports betting" },
  "w-in-ua": { category: "gambling", source: "data", reason: "Ukrainian online casino listing (w.in.ua)" },
  // fake-engagement
  "blastup": { category: "fake-engagement", source: "dev", reason: "sells followers / likes" },
  "bulkoid": { category: "fake-engagement", source: "dev", reason: "sells followers / likes" },
  "bulkviews": { category: "fake-engagement", source: "dev", reason: "sells YouTube views" },
  "buy-facebook-followers": { category: "fake-engagement", source: "qa", reason: "sells Facebook followers" },
  "buy-fans": { category: "fake-engagement", source: "qa", reason: "sells followers / likes" },
  "buy-twitter-followers": { category: "fake-engagement", source: "qa", reason: "sells X followers" },
  "buy-twitter-followers-visit-twesocial": { category: "fake-engagement", source: "qa", reason: "sells X followers" },
  "buy-x-twitter-followers-from-bulkoid": { category: "fake-engagement", source: "qa", reason: "sells X followers" },
  "buy-youtube-subscribers": { category: "fake-engagement", source: "qa", reason: "sells YouTube subscribers" },
  "buy-youtube-subscribers-media-mister": { category: "fake-engagement", source: "qa", reason: "sells YouTube subscribers" },
  "buzzvoice-com": { category: "fake-engagement", source: "dev", reason: "sells followers / likes" },
  "crescitaly": { category: "fake-engagement", source: "dev", reason: "SMM panel" },
  "echofollowers": { category: "fake-engagement", source: "data", reason: "sells TikTok and Instagram followers / likes / views (echofollowers.com)" },
  "fameviso-buy-real-followers-and-likes": { category: "fake-engagement", source: "qa", reason: "sells followers / likes" },
  "fameviso-buy-real-followers-likes-views": { category: "fake-engagement", source: "qa", reason: "sells followers / likes" },
  "fameviso-monthly-auto-likes-automated-instagram-engagement": { category: "fake-engagement", source: "qa", reason: "sells automated likes" },
  "fameoria": { category: "fake-engagement", source: "data", reason: "sells Instagram and TikTok followers / likes / views (Dany decision 2026-11-09)" },
  "famoid": { category: "fake-engagement", source: "dev", reason: "sells followers / likes" },
  "hypenza": { category: "fake-engagement", source: "data", reason: "sells followers / likes / views on Instagram, TikTok, YouTube, X and Facebook (hypenza.com)" },
  "instaboost": { category: "fake-engagement", source: "data", reason: "sells Instagram and TikTok followers / likes / views (instaboost.me)" },
  "instant-famous": { category: "fake-engagement", source: "dev", reason: "sells followers / likes" },
  "media-mister": { category: "fake-engagement", source: "dev", reason: "sells followers / likes" },
  "metricvia": { category: "fake-engagement", source: "data", reason: "sells YouTube subscribers / views / likes / watch hours (metricvia.com)" },
  "my-social-following-is-the-1-source-for-social-media-advertising-on-all-social-networks-instagram-youtube-tiktok-facebook-twitter-x-and-spotify-join-our-500-000-clients-who-have-been-with-us-since-2007": { category: "fake-engagement", source: "dev", reason: "sells followers / likes" },
  "purchase-facebook-likes": { category: "fake-engagement", source: "qa", reason: "sells Facebook likes" },
  "sidesmedia": { category: "fake-engagement", source: "dev", reason: "sells followers / subscribers" },
  "smm-panel": { category: "fake-engagement", source: "dev", reason: "SMM panel" },
  "socialboosting": { category: "fake-engagement", source: "qa", reason: "sells followers / likes" },
  "socialdawn": { category: "fake-engagement", source: "dev", reason: "sells followers / likes" },
  "stormlikes": { category: "fake-engagement", source: "qa", reason: "sells followers / likes" },
  "thunderclap-com": { category: "fake-engagement", source: "data", reason: "Buy Instagram Followers (spam_followers); thunderclap.com, same page as thunderclap-it" },
  "thunderclap-it": { category: "fake-engagement", source: "data", reason: "Buy Instagram Followers (spam_followers)" },
  "volgersboost": { category: "fake-engagement", source: "qa", reason: "sells followers (NL)" },
  "want-to-boost-your-channel-on-youtube-buy-youtube-subscribers-from-sidesmedia-watch-your-subs-grow": { category: "fake-engagement", source: "qa", reason: "sells YouTube subscribers" },
  "youviews-buy-youtube-views-subscribers-likes": { category: "fake-engagement", source: "data", reason: "sells YouTube views, subscribers and likes (Dany decision 2026-11-09)" },
  // fake-reviews
  "buy-google-reviews": { category: "fake-reviews", source: "qa", reason: "sells Google reviews" },
  "fameviso-buy-google-reviews-safely": { category: "fake-reviews", source: "qa", reason: "sells Google reviews" },
  "reviewcart": { category: "fake-reviews", source: "qa", reason: "sells reviews" },
  // fake-traffic
  "real-targeted-traffic": { category: "fake-traffic", source: "dev", reason: "sells website traffic" },
  "seowebsitetraffic-net": { category: "fake-traffic", source: "qa", reason: "sells website traffic" },
  "t-v-services": { category: "fake-traffic", source: "dev", reason: "sells website traffic" },
  "targeted-organic-traffic": { category: "fake-traffic", source: "dev", reason: "sells website traffic" },
  "targeted-web-traffic": { category: "fake-traffic", source: "dev", reason: "sells website traffic" },
  "targeted-website-traffic": { category: "fake-traffic", source: "dev", reason: "sells website traffic" },
  "targetedvisitors": { category: "fake-traffic", source: "dev", reason: "sells website traffic" },
  "twt-s": { category: "fake-traffic", source: "dev", reason: "sells website traffic" },
  // link-spam
  "awisee": { category: "link-spam", source: "data", reason: "link building / SEO outreach agency" },
  "awisee-agency": { category: "link-spam", source: "data", reason: "same agency as awisee (awisee.agency)" },
  "backlink-bento": { category: "link-spam", source: "dev", reason: "sells backlinks" },
  "black-hat-webmasters": { category: "link-spam", source: "dev", reason: "black-hat SEO forum" },
  "buonanotte-immagini": { category: "link-spam", source: "data", reason: "name close to denylisted buongiorno-immagini; OC new sponsor weekly 2026-11-02, same pattern, no open-source link (Dany decision 2026-11-09)" },
  "buongiorno-immagini": { category: "link-spam", source: "data", reason: "OC account created 2026-07-03, gives $1-2 to 20+ collectives; site buongiornoimmagine.net is Italian content, no open-source link" },
  "spotydownloader": { category: "link-spam", source: "data", reason: "OC account created 2026-10-20, gives $6 in total to 6 collectives; site spotydownloader.com is a commercial Spotify-to-MP3 downloader, no open-source link" },
  "writers-per-hour": { category: "link-spam", source: "data", reason: "essay writing / homework mill" },
  // piracy
  "fire-stick-how": { category: "piracy", source: "qa", reason: "Fire TV Stick sideloading / IPTV guides" },
  "fire-stick-tricks": { category: "piracy", source: "qa", reason: "Fire TV Stick sideloading / IPTV guides" },
  "piratebay": { category: "piracy", source: "dev", reason: "Pirate Bay proxy" },
  // adult
  "john-s-directory": { category: "adult", source: "dev", reason: "adult directory" },
  // commercial, no OSS link (Chef de cabinet 2026-10-12)
  "creditcaptain-leading-ai-credit-repair-service": { category: "commercial-unrelated", source: "data", reason: "credit repair" },
  "releaf-medical-cannabis-glossary": { category: "commercial-unrelated", source: "data", reason: "cannabis shop" },
  "releaf-medizinischer-cannabis-shop": { category: "commercial-unrelated", source: "data", reason: "cannabis shop" },
  "smalan-uten-sikkerhet": { category: "commercial-unrelated", source: "data", reason: "loans" },
};

/** Matches the written key and its rename equivalent (slug-renames.json), both ways. */
export function isSpamDenylisted(slug: string): boolean {
  return slugEquivalents(slug).some((k) => Object.hasOwn(SPAM_DENYLIST, k));
}

