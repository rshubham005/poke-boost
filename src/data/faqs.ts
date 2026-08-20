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

Every order goes through our Cardmarket or Ricardo storefront. Both platforms hold the payment, run their own buyer protection, and keep a public record of our seller history. If something goes wrong, you have a third party on your side rather than just our word.

This site is the catalogue and the reference — it is where you see what we have, what condition it is in and what it costs. The transaction happens where it is safest.`,
  },
  {
    id: 'faq-order-2',
    topic: 'ordering',
    question: 'Should I use Cardmarket or Ricardo?',
    answer: `Both are fine. The short version:

- **Ricardo** if you want to pay with TWINT, want everything to stay inside Switzerland, or are buying sealed displays and bundles.
- **Cardmarket** if you are buying singles or graded cards, want the widest selection, or are ordering from elsewhere in Europe.

Where a product is listed on both, the price is the same. Pick whichever you already have an account with.`,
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
    answer: `Flat rate CHF 7 within Switzerland, free on orders over CHF 150.

Shipping is charged and collected by Cardmarket or Ricardo at checkout, so the exact figure you pay is shown there before you confirm.`,
  },
  {
    id: 'faq-ship-3',
    topic: 'shipping',
    question: 'Do you ship outside Switzerland?',
    answer: `Switzerland and Liechtenstein directly.

For the rest of Europe, order through Cardmarket — they handle cross-border shipping and the customs paperwork that comes with it.`,
  },
  {
    id: 'faq-ship-4',
    topic: 'shipping',
    question: 'How is everything packed?',
    answer: `Singles ship sleeved, in a toploader, taped into a rigid mailer. Graded slabs ship sleeved and double-boxed.

Sealed displays and ETBs are wrapped and packed with corner protection inside a box a size up, because corner damage in transit is the single most common way sealed product loses value.`,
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
    question: 'What do PSA, BGS, CGC and ACE actually mean?',
    answer: `They are four independent grading companies. Each seals a card in an acrylic slab with a printed label and a certification number you can look up on their own database.

They are not equivalent to each other:

- **PSA 10 (Gem Mint)** — the most liquid grade on the market. Highest resale, highest submission volume.
- **BGS 9.5 (Gem Mint)** — comes with four subgrades. A BGS 10 "black label" needs 10s across all four and is very rare.
- **CGC 10 (Pristine)** — also requires 10s across all subgrades, so it is a stricter bar than a PSA 10 despite the same number.
- **ACE 10** — graded in Europe, which means no transatlantic shipping or customs on the submission.

A grade is an opinion, not a fact. Two graders can disagree about the same card.`,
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
    question: 'Where does your sealed product come from?',
    answer: `Official distribution, not the secondary market.

That is the whole reason we can stand behind it. Sealed product that has passed through several hands is impossible to verify — resealing equipment is cheap and the results are convincing.`,
  },
  {
    id: 'faq-auth-2',
    topic: 'authenticity',
    question: 'Do you sell loose booster packs?',
    answer: `Only packs we opened a display for ourselves.

We never buy loose packs from third parties. Weighed and resealed packs are a genuine and widespread problem, and there is no reliable way to verify a single pack you did not open the box for. If you see loose packs sold cheaply anywhere, that is why.`,
  },
  {
    id: 'faq-auth-3',
    topic: 'authenticity',
    question: 'How do I verify a graded card before buying?',
    answer: `Take the certification number from the listing and enter it on the grading company's own lookup:

- PSA — psacard.com/cert
- BGS — beckett.com/grading/card-lookup
- CGC — cgccards.com/certlookup
- ACE — acegrading.com

It will show you the card, the grade and the date it was graded. If any of that does not match the listing, do not buy it — from us or from anyone.

We publish cert numbers on the listing itself rather than sending them on request, precisely so you can check before you commit.`,
  },

  /* ---- Returns ---- */
  {
    id: 'faq-ret-1',
    topic: 'returns',
    question: 'What if the item is not as described?',
    answer: `Open a case through Cardmarket or Ricardo — whichever you ordered on. Both run a formal buyer protection process, and both will hold or return your money while it is resolved.

You are also welcome to contact us directly first. Most issues are faster to fix that way, and it does not affect your right to use the platform's process afterwards.`,
  },
  {
    id: 'faq-ret-2',
    topic: 'returns',
    question: 'Can I return something I simply changed my mind about?',
    answer: `[PLACEHOLDER — client to confirm the returns window and conditions.]

Returns are handled under the policy of the platform you ordered through. Note that sealed product which has been opened cannot be returned, for reasons that are probably obvious.`,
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
