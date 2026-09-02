/**
 * Frequently asked questions, grouped by topic.
 *
 * Feeds both /faq (with FAQPage JSON-LD) and the accordion on /contact.
 * Answers support the same light markdown as product descriptions: paragraphs,
 * **bold**, and `- ` bullet lists.
 *
 * Anything in [PLACEHOLDER] must be confirmed by the client — see
 * CLIENT-CONTENT-NEEDED.md.
 */

export type FaqTopic = 'ordering' | 'shipping' | 'condition' | 'authenticity' | 'returns';

export interface Faq {
  id: string;
  topic: FaqTopic;
  question: string;
  answer: string;
}

export const FAQ_TOPICS: { id: FaqTopic; label: string; blurb: string }[] = [
  {
    id: 'ordering',
    label: 'Ordering',
    blurb: 'How buying works when the shop itself has no checkout.',
  },
  { id: 'shipping', label: 'Shipping', blurb: 'Dispatch times, packing and costs.' },
  {
    id: 'condition',
    label: 'Condition & grading',
    blurb: 'How we assess cards and what the grades mean.',
  },
  {
    id: 'authenticity',
    label: 'Authenticity',
    blurb: 'Where stock comes from and how to verify it.',
  },
  { id: 'returns', label: 'Returns', blurb: 'What happens when something is wrong.' },
];

export const faqs: Faq[] = [
  /* ---- Ordering ---- */
  {
    id: 'faq-order-1',
    topic: 'ordering',
    question: 'Why can’t I buy directly on this site?',
    answer: `Because you are better protected if you don’t.

Most orders go through our Ricardo storefront. Ricardo holds the payment, runs its own buyer protection and keeps a public record of our seller history. If something goes wrong, you have a third party on your side rather than just our word.

You can also buy directly from us by message on Instagram, where we agree payment and handover between us. That is quicker and it suits smaller items, but it does not come with a platform's dispute process — so for anything expensive, Ricardo is the better route.

This site is the catalogue and the reference — it is where you see what we have, what condition it is in and what it costs.`,
  },
  {
    id: 'faq-order-2',
    topic: 'ordering',
    question: 'Where do I actually buy — Ricardo or Instagram?',
    answer: `Both, and it depends on what you are buying.

New stock goes up on Instagram first, and a good share of it sells there directly. Ask about condition or claim something by DM, and we settle payment and handover between us.

Whatever is still available afterwards goes up on Ricardo, where the platform holds your money and buyer protection applies. For anything expensive, that is the route we would recommend.`,
  },
  {
    id: 'faq-order-3',
    topic: 'ordering',
    question: 'The item I want is sold out. Can you get it?',
    answer: `Usually, yes — particularly for singles.

Use the enquiry form and tell us the card, the language and the condition you are after. We will tell you honestly whether we can source it, roughly what it will cost and how long it will take. If we can’t, we will say so rather than string you along.

Sealed product from out-of-print sets is harder and depends entirely on what comes up on the secondary market.`,
  },
  {
    id: 'faq-order-4',
    topic: 'ordering',
    question: 'Do you buy collections?',
    answer: `Yes. Get in touch through the contact form with a rough description of what you have — sets, approximate years, whether anything is graded, and photos if you have them.

We will give you an honest indication of value before you commit to anything. If we think you would do better selling it yourself, we will tell you that too.`,
  },

  /* ---- Shipping ---- */
  {
    id: 'faq-ship-1',
    topic: 'shipping',
    question: 'How long does dispatch take?',
    answer: `Two to three working days from order to post. Orders placed on a Friday afternoon typically go out on the Monday.

That is dispatch, not delivery — Swiss Post adds one to two days on top depending on the service. Pre-orders ship within 48 hours of the Swiss release date.`,
  },
  {
    id: 'faq-ship-2',
    topic: 'shipping',
    question: 'What does shipping cost?',
    answer: `Cards are CHF 2 within Switzerland. Tracked parcels are CHF 9.

A card goes out as a letter, sleeved and in a toploader, which is why it costs what it costs. Anything that has to travel as a parcel — sealed product above all — goes tracked at CHF 9.

Cards ship free on orders over CHF 150. That threshold is for cards only: sealed product always pays the parcel rate, because a display costs real money to post safely and we would rather charge it than bury it in the price.

Shipping is charged and collected by Ricardo at checkout, so the exact figure you pay is shown there before you confirm.`,
  },
  {
    id: 'faq-ship-3',
    topic: 'shipping',
    question: 'Do you ship outside Switzerland?',
    answer: `Switzerland and Liechtenstein only.

Ricardo is a domestic marketplace, so that is the whole footprint at the moment. If you are elsewhere in Europe and want something specific, message us on Instagram — we will tell you honestly whether we can make it work rather than quietly adding customs paperwork to your order.`,
  },
  {
    id: 'faq-ship-4',
    topic: 'shipping',
    question: 'How is everything packed?',
    answer: `Cards ship in a sleeve and a toploader, inside a bubble mailer. Graded slabs ship sleeved and double-boxed.

Displays, boxes and ETBs ship in a cardboard box with bubble wrap, because corner damage in transit is the single most common way sealed product loses value.`,
  },

  /* ---- Condition & grading ---- */
  {
    id: 'faq-cond-1',
    topic: 'condition',
    question: 'How do you grade raw singles?',
    answer: `By hand, under a loupe and angled light, against a published scale:

- **Mint** — no whitening on any edge, sharp corners, clean surface, centring close to 50/50.
- **Near Mint** — at most one or two minor flaws, visible only under magnification or angled light.
- **Excellent** — light edge wear or surface marks visible to the naked eye.
- **Played** — obvious wear. We rarely list these.

Where a card sits between two grades, we list the lower one. Any specific flaw is named in the description and photographed in a close-up so you can judge it yourself rather than take our word for it.`,
  },
  {
    id: 'faq-cond-2',
    topic: 'condition',
    question: 'What do PSA, BGS, PCA, CCC and Collect Aura actually mean?',
    answer: `They are independent grading companies. Each seals a card in an acrylic slab with a printed label and a certification number you can look up on their own database.

They are not equivalent to each other:

- **PSA 10 (Gem Mint)** — the most liquid grade on the market. Highest resale and highest submission volume, but the submission crosses the Atlantic.
- **BGS 9.5 (Gem Mint)** — comes with four subgrades. A BGS 10 "black label" needs 10s across all four and is very rare.
- **PCA, CCC and Collect Aura** — European graders. No transatlantic shipping and no customs on the submission, which is why they are increasingly used here for mid-value cards.

A grade is an opinion, not a fact. Two graders can disagree about the same card, and the same card can come back differently on a second submission.`,
  },
  {
    id: 'faq-cond-3',
    topic: 'condition',
    question: 'Is a 10 worth the premium over a 9?',
    answer: `If you are reselling, often yes. If you are displaying it, usually not.

A PSA 9 and a PSA 10 of the same card look identical at arm's length, and the 9 frequently costs a third of the price. We stock both deliberately, and we will tell you which one makes sense for what you are actually trying to do.`,
  },
  {
    id: 'faq-cond-4',
    topic: 'condition',
    question: 'Can you submit cards for grading on my behalf?',
    answer: `[PLACEHOLDER — client to confirm whether a grading submission service is offered, and on what terms.]

If you have a card you are thinking about submitting, get in touch — we can at least tell you honestly whether we think it would grade well before you spend the fee.`,
  },

  /* ---- Authenticity ---- */
  {
    id: 'faq-auth-1',
    topic: 'authenticity',
    question: 'Where does your stock come from?',
    answer: `Both official distribution and collections we buy in — and the listing always tells you which.

New sealed product comes from official distribution wherever we can get an allocation. That is the version we can stand behind hardest, because it has not passed through anyone else's hands.

The rest is bought in: collections purchased directly, singles from displays we opened ourselves, and sealed product from out-of-print sets that can only come from the secondary market — booster displays included. Those are checked more carefully, not less. We do not sell resealed product.

If provenance is not clear, it does not get listed at all.`,
  },
  {
    id: 'faq-auth-2',
    topic: 'authenticity',
    question: 'Do you sell loose booster packs?',
    answer: `Only packs we opened a box or a sealed display for ourselves.

We never buy loose packs in bulk from third parties. Weighed and resealed packs are a genuine and widespread problem, and there is no reliable way to verify a single pack you did not open the box for. If you see loose packs sold cheaply anywhere, that is why.`,
  },
  {
    id: 'faq-auth-3',
    topic: 'authenticity',
    question: 'How do I verify a graded card before buying?',
    answer: `Take the certification number from the listing and enter it on the grading company's own lookup:

- PSA — psacard.com/cert
- BGS — beckett.com/grading/card-lookup

[PLACEHOLDER — client to supply the cert lookup addresses for PCA, CCC and Collect Aura.]

It will show you the card, the grade and the date it was graded. If any of that does not match the listing, do not buy it — from us or from anyone.

We publish cert numbers on the listing itself rather than sending them on request, precisely so you can check before you commit.`,
  },

  /* ---- Returns ---- */
  {
    id: 'faq-ret-1',
    topic: 'returns',
    question: 'What if the item is not as described?',
    answer: `Open a case through Ricardo. It runs a formal buyer protection process and will hold or return your money while the case is resolved.

You are also welcome to contact us directly first. Most issues are faster to fix that way, and it does not affect your right to use the platform's process afterwards.`,
  },
  {
    id: 'faq-ret-2',
    topic: 'returns',
    question: 'Can I return something I simply changed my mind about?',
    answer: `[PLACEHOLDER — client to confirm the returns window and conditions.]

Returns are handled under Ricardo's policy for the order. Note that sealed product which has been opened cannot be returned, for reasons that are probably obvious.`,
  },
  {
    id: 'faq-ret-3',
    topic: 'returns',
    question: 'What if it is damaged in transit?',
    answer: `Photograph the packaging before you unpack any further, then get in touch the same day.

Everything is packed to survive normal handling, but Swiss Post occasionally gets it wrong. We will sort it out — a damaged corner on a sealed display is a real loss of value and we treat it that way.`,
  },
];

export function getFaqsByTopic(topic: FaqTopic): Faq[] {
  return faqs.filter((faq) => faq.topic === topic);
}

/** An answer still awaiting copy from the client. Listed in CLIENT-CONTENT-NEEDED.md. */
export function isPlaceholderFaq(faq: Faq): boolean {
  return faq.answer.includes('[PLACEHOLDER');
}

/**
 * The FAQs that may be published as structured data.
 *
 * Placeholder answers stay on the page — the client needs to see what is still
 * outstanding — but they must never reach the FAQPage JSON-LD. /faq is indexed,
 * so without this filter Google was free to surface
 * "[PLACEHOLDER — client to confirm the returns window and conditions.]"
 * as the answer in a rich result.
 */
export const publishableFaqs: Faq[] = faqs.filter((faq) => !isPlaceholderFaq(faq));
