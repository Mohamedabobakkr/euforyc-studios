export type MomencePurchaseCategory =
  | 'intro_offer'
  | 'dance_package'
  | 'euforyc_package'
  | 'move_package'
  | 'membership'
  | 'unknown';

export interface MomencePriceEntry {
  value: number;
  currency: 'GBP';
  contentName: string;
  contentType: MomencePurchaseCategory;
}

export const MOMENCE_PRICING: Record<string, MomencePriceEntry> = {
  '631782': { value: 60,  currency: 'GBP', contentName: 'Try It All Intro 3 for £60',            contentType: 'intro_offer' },

  '632399': { value: 105, currency: 'GBP', contentName: 'Euforyc Package — 4 Classes',          contentType: 'euforyc_package' },
  '632400': { value: 190, currency: 'GBP', contentName: 'Euforyc Package — 8 Classes',          contentType: 'euforyc_package' },
  '632401': { value: 270, currency: 'GBP', contentName: 'Euforyc Package — 12 Classes',         contentType: 'euforyc_package' },
  '938674': { value: 320, currency: 'GBP', contentName: 'Euforyc Package — 30 Days Unlimited',  contentType: 'euforyc_package' },

  '707786': { value: 70,  currency: 'GBP', contentName: 'MOVE — 4 Classes',                      contentType: 'move_package' },
  '707788': { value: 135, currency: 'GBP', contentName: 'MOVE — 8 Classes',                      contentType: 'move_package' },

  '937341': { value: 90,  currency: 'GBP', contentName: 'Euforyc Membership — Euforyc 4',        contentType: 'membership' },
  '937345': { value: 165, currency: 'GBP', contentName: 'Euforyc Membership — Euforyc 8',        contentType: 'membership' },
  '937346': { value: 240, currency: 'GBP', contentName: 'Euforyc Membership — Euforyc 12',       contentType: 'membership' },
  '937348': { value: 280, currency: 'GBP', contentName: 'Euforyc Membership — Euforyc Unlimited', contentType: 'membership' },

  // Black Friday 2026 "More, on us" (/black-friday) — same prices, extra classes
  '982800': { value: 90,  currency: 'GBP', contentName: 'Black Friday — Euforyc 4 + 1 Membership',        contentType: 'membership' },
  '982801': { value: 165, currency: 'GBP', contentName: 'Black Friday — Euforyc 8 + 2 Membership',        contentType: 'membership' },
  '982805': { value: 240, currency: 'GBP', contentName: 'Black Friday — Euforyc 12 + 3 Membership',       contentType: 'membership' },
  '982806': { value: 280, currency: 'GBP', contentName: 'Black Friday — Euforyc Unlimited + Monthly Facial', contentType: 'membership' },
  '982809': { value: 105, currency: 'GBP', contentName: 'Black Friday — Euforyc Package 4 + 1 Classes',   contentType: 'euforyc_package' },
  '982810': { value: 190, currency: 'GBP', contentName: 'Black Friday — Euforyc Package 8 + 1 Classes',   contentType: 'euforyc_package' },
  '982814': { value: 270, currency: 'GBP', contentName: 'Black Friday — Euforyc Package 12 + 1 Classes',  contentType: 'euforyc_package' },
  '982817': { value: 70,  currency: 'GBP', contentName: 'Black Friday — MOVE 4 + 1 Classes',              contentType: 'move_package' },
  '982819': { value: 135, currency: 'GBP', contentName: 'Black Friday — MOVE 8 + 1 Classes',              contentType: 'move_package' },

  // New Year 2027 (/seven and /reset). Reported with the class packs, as their checkout buttons are
  // (components/new-year/seven.ts and reset.ts).
  '1000761': { value: 70,  currency: 'GBP', contentName: 'New Year — The Euforyc Seven, 7 Classes',        contentType: 'euforyc_package' },
  '1000763': { value: 359, currency: 'GBP', contentName: 'New Year — The Euforyc Reset',                   contentType: 'euforyc_package' },
  '1000764': { value: 459, currency: 'GBP', contentName: 'New Year — The Euforyc Reset Plus',              contentType: 'euforyc_package' },

  // Legacy dance packages — no longer sold on the site
  '597174': { value: 65,  currency: 'GBP', contentName: 'Dance 4 Classes',                       contentType: 'dance_package' },
  '609496': { value: 90,  currency: 'GBP', contentName: 'Dance 8 Classes',                       contentType: 'dance_package' },

  // Legacy intro offers — no longer sold on the site
  '488100': { value: 60,  currency: 'GBP', contentName: 'Reformer Pilates Intro 3 for £60',     contentType: 'intro_offer' },
  '507852': { value: 50,  currency: 'GBP', contentName: 'Hot Pilates Intro 3 for £50',           contentType: 'intro_offer' },
  '624096': { value: 65,  currency: 'GBP', contentName: 'Red Light Hot Pilates Intro 3 for £65', contentType: 'intro_offer' },
  '621480': { value: 60,  currency: 'GBP', contentName: 'Barre Intro 3 for £60',                 contentType: 'intro_offer' },
  '708119': { value: 180, currency: 'GBP', contentName: 'Cadillac 1-1 Intro 3 for £180',         contentType: 'intro_offer' },
  '718403': { value: 180, currency: 'GBP', contentName: 'EMS Sculpt Intro 3 for £180',           contentType: 'intro_offer' },
  '776393': { value: 40,  currency: 'GBP', contentName: 'Belly Dance Intro 3 for £40',           contentType: 'intro_offer' },
  '872693': { value: 40,  currency: 'GBP', contentName: 'Guided Journaling Intro 3 for £40',     contentType: 'intro_offer' },
  '872694': { value: 60,  currency: 'GBP', contentName: 'Women\'s Circle Intro 3 for £60',       contentType: 'intro_offer' },

  // Legacy memberships — no longer sold on the site


  '631785': { value: 100, currency: 'GBP', contentName: 'All Access Membership — 4 classes/mo',  contentType: 'membership' },
  '631786': { value: 170, currency: 'GBP', contentName: 'All Access Membership — 8 classes/mo',  contentType: 'membership' },
  '631788': { value: 240, currency: 'GBP', contentName: 'All Access Membership — 12 classes/mo', contentType: 'membership' },
  '631791': { value: 330, currency: 'GBP', contentName: 'All Access Membership — Unlimited',     contentType: 'membership' },

  '497869': { value: 80,  currency: 'GBP', contentName: 'Reformer Membership — 4 classes/mo',    contentType: 'membership' },
  '498245': { value: 155, currency: 'GBP', contentName: 'Reformer Membership — 8 classes/mo',    contentType: 'membership' },
  '498246': { value: 230, currency: 'GBP', contentName: 'Reformer Membership — 12 classes/mo',   contentType: 'membership' },
  '498247': { value: 290, currency: 'GBP', contentName: 'Reformer Membership — Unlimited',       contentType: 'membership' },

  '498688': { value: 70,  currency: 'GBP', contentName: 'Hot Pilates Membership — 4 classes/mo', contentType: 'membership' },
  '498691': { value: 130, currency: 'GBP', contentName: 'Hot Pilates Membership — 8 classes/mo', contentType: 'membership' },
  '498695': { value: 200, currency: 'GBP', contentName: 'Hot Pilates Membership — 12 classes/mo',contentType: 'membership' },
  '498697': { value: 260, currency: 'GBP', contentName: 'Hot Pilates Membership — Unlimited',    contentType: 'membership' },

  '540504': { value: 230, currency: 'GBP', contentName: 'Premium Membership — Tier 1',           contentType: 'membership' },
  '540503': { value: 430, currency: 'GBP', contentName: 'Premium Membership — Tier 2',           contentType: 'membership' },
  '540501': { value: 610, currency: 'GBP', contentName: 'Premium Membership — Tier 3',           contentType: 'membership' },

  '707775': { value: 60,  currency: 'GBP', contentName: 'Sculpt Mat Membership — 4 classes/mo',  contentType: 'membership' },
  '707776': { value: 120, currency: 'GBP', contentName: 'Sculpt Mat Membership — 8 classes/mo',  contentType: 'membership' },
  '707777': { value: 180, currency: 'GBP', contentName: 'Sculpt Mat Membership — 12 classes/mo', contentType: 'membership' },
  '707780': { value: 200, currency: 'GBP', contentName: 'Sculpt Mat Membership — Unlimited',     contentType: 'membership' },
  '707782': { value: 80,  currency: 'GBP', contentName: 'Sculpt Mat Membership — Special',       contentType: 'membership' },

  '597181': { value: 55,  currency: 'GBP', contentName: 'Dance Membership — 4 classes/mo',       contentType: 'membership' },
};

export function resolveMomenceId(id: string | null | undefined): MomencePriceEntry | null {
  if (!id) return null;
  const clean = String(id).trim();
  return MOMENCE_PRICING[clean] || null;
}
