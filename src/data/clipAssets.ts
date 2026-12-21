/**
 * GTA 6 Shorts cut for the Foltyn clipping campaign (Content Rewards on Whop),
 * posted on the Disclipper YouTube channel. They play as YouTube embeds, so the
 * creator's footage is never re-hosted on this site.
 */
export interface ClipAsset {
  youtubeId: string;
  slug: string;
  hook: string;
  views?: string;
}

export const clipAssets: ClipAsset[] = [
  { youtubeId: "VmvK8uRP5vA", slug: "gps", hook: "No GPS… wrong way", views: "12.7K views" },
  { youtubeId: "VPupszAkZUc", slug: "jet", hook: "Stole a fighter jet" },
  { youtubeId: "tF58CxtwtBQ", slug: "banana", hook: "Robbed with a banana" },
  { youtubeId: "El4jgrC4248", slug: "kill-cop", hook: "Killed a cop… no star?" },
  { youtubeId: "iwWLe0ZPeIA", slug: "snake", hook: "Snakes in car trunks" },
  { youtubeId: "a_FlmgeBsUo", slug: "bigfoot", hook: "You can't kill Bigfoot" },
  { youtubeId: "ajQCP4h85OY", slug: "sister", hook: "Can alligators eat you?" },
  { youtubeId: "3cLjubqvads", slug: "train", hook: "Stopped the unstoppable train" },
  { youtubeId: "PEMDqpADYvg", slug: "copsteal", hook: "Stole a car in front of the cops" },
  { youtubeId: "tNClsvFvHY4", slug: "citizen", hook: "Good citizen… 1 star" },
  { youtubeId: "Lz_WK1OdsGM", slug: "disguise", hook: "Disguise fooled the cops" },
  { youtubeId: "IYblLG9TLdU", slug: "gator", hook: "Fed an NPC to an alligator" },
  { youtubeId: "oel9HNS4tZ0", slug: "pushcar", hook: "Pushed a car by hand" },
  { youtubeId: "tP7Bx-IrVwY", slug: "basketball", hook: "Basketball to the face" },
  { youtubeId: "rEa4VClrRu8", slug: "donny", hook: "$2,800… then checked the bank" },
  { youtubeId: "tkMk6RFkFC8", slug: "robpay", hook: "Robbed people… got $3" },
  { youtubeId: "vp5vqeruoR0", slug: "npcdad", hook: "NPC's dad called about grades" },
  { youtubeId: "X3Pi2joGNqQ", slug: "npcknew", hook: "Followed an NPC… he knew" },
  { youtubeId: "i3BgH8cxCpo", slug: "myths", hook: "Killer clown in the elevator?" },
  { youtubeId: "vYeg4bkpEyc", slug: "foltyn", hook: "His first GTA 6 cop chase" },
];

/** Xplained: Taglish affiliate explainer reels for the "Learn it before you Buy it" Facebook page. */
export const xplainedReels: { slug: string; product: string }[] = [
  { slug: "surge-protector", product: "TESSAN surge protector" },
  { slug: "power-station", product: "Portable power station" },
  { slug: "smart-plug", product: "Tapo smart plug" },
  { slug: "inverter-aircon", product: "Inverter aircon" },
  { slug: "mini-ups", product: "Mini UPS for WiFi" },
  { slug: "emergency-bulb", product: "Emergency bulb" },
  { slug: "wifi-extender", product: "WiFi extender" },
  { slug: "fast-charger", product: "Fast charger" },
  { slug: "power-bank", product: "Power bank" },
  { slug: "power-station-v2", product: "Power station vs generator" },
];
