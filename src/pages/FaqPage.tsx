import { useTranslation } from 'react-i18next';

import { Seo } from '@/components/seo/Seo';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { Markdown } from '@/components/ui/Markdown';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { breadcrumbJsonLd } from '@/lib/breadcrumbs';
import { FAQ_TOPICS, getFaqsByTopic, publishableFaqs } from '@/data/faqs';
import { plainText } from '@/lib/format';
import { localiseFaq } from '@/lib/copy';
import { PATHS } from '@/routes/paths';

/**
 * /faq — accordion grouped by topic, with FAQPage structured data.
 *
 * Every question is in the DOM whether or not its panel is open (the panels use
 * `hidden`, not conditional rendering), so search engines and in-page find both
 * see the full text.
 *
 * The JSON-LD is built from `publishableFaqs`, not `faqs`: answers still
 * carrying a [PLACEHOLDER] marker render on the page so the outstanding copy
 * stays visible, but they must not be offered to Google as rich-result answers.
 */
export default function FaqPage() {
  const { t } = useTranslation();

  const crumbs = [{ label: t('nav.home'), to: PATHS.home }, { label: t('nav.faq') }];

  const faqJsonLd = {
    '@type': 'FAQPage',
    mainEntity: publishableFaqs.map((faq) => {
      const copy = localiseFaq(t, faq);
      return {
        '@type': 'Question',
        name: copy.question,
        acceptedAnswer: { '@type': 'Answer', text: plainText(copy.answer) },
      };
    }),
  };

  return (
    <>
      <Seo
        title={t('faq.meta.title')}
        description={t('faq.meta.description')}
        path={PATHS.faq}
        jsonLd={[faqJsonLd, breadcrumbJsonLd(crumbs)]}
      />

      <Container className="py-10 md:py-16">
        <Breadcrumbs items={crumbs} className="mb-7" />

        <div className="max-w-3xl">
          <p className="text-mono-s text-accent mb-4 font-mono uppercase">{t('faq.eyebrow')}</p>
          <h1 className="text-display-l text-bone">{t('faq.title')}</h1>
          <p className="text-body text-mute mt-6 max-w-prose">{t('faq.lede')}</p>
        </div>

        {/* Jump links — five topics is enough to be worth skipping between. */}
        <nav aria-label={t('faq.topics')} className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {FAQ_TOPICS.map((topic) => (
              <li key={topic.id}>
                <a
                  href={`#faq-${topic.id}`}
                  className="rounded-pill border-edge text-mono-s text-mute duration-quick hover:border-edge-strong hover:text-bone block border px-3 py-1.5 font-mono uppercase transition-colors"
                >
                  {t(`faq.topicMeta.${topic.id}.label`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-12 max-w-3xl space-y-14">
          {FAQ_TOPICS.map((topic) => {
            const items = getFaqsByTopic(topic.id);
            if (items.length === 0) return null;

            return (
              <section key={topic.id} id={`faq-${topic.id}`} aria-labelledby={`faq-${topic.id}-h`}>
                <h2 id={`faq-${topic.id}-h`} className="text-display-m text-bone">
                  {t(`faq.topicMeta.${topic.id}.label`)}
                </h2>
                <p className="text-body-s text-mute mt-2 mb-5">
                  {t(`faq.topicMeta.${topic.id}.blurb`)}
                </p>
                <Accordion
                  headingLevel={3}
                  items={items.map((faq) => ({
                    id: faq.id,
                    question: localiseFaq(t, faq).question,
                    answer: <Markdown source={localiseFaq(t, faq).answer} />,
                  }))}
                />
              </section>
            );
          })}
        </div>

        <div className="border-edge mt-16 max-w-3xl border-t pt-10 text-center">
          <h2 className="text-display-m text-bone">{t('faq.cta.title')}</h2>
          <p className="text-body text-mute mx-auto mt-3 max-w-md">{t('faq.cta.body')}</p>
          <Button to={PATHS.contact} size="lg" className="mt-6">
            {t('nav.contact')}
          </Button>
        </div>
      </Container>
    </>
  );
}
