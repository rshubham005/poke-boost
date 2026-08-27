import { useId, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { Seo } from '@/components/seo/Seo';
import { cn } from '@/lib/cn';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Accordion } from '@/components/ui/Accordion';
import { localiseFaq } from '@/lib/copy';
import { Markdown } from '@/components/ui/Markdown';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { breadcrumbJsonLd } from '@/lib/breadcrumbs';
import {
  sendMessage,
  CONTACT_SUBJECTS,
  type ContactSubject,
  type ContactErrors,
} from '@/lib/contact';
import { faqs } from '@/data/faqs';
import { site } from '@/data/site';
import { PATHS } from '@/routes/paths';

/**
 * /contact — enquiry form plus contact details and a short FAQ.
 *
 * Validation is client-side with inline, per-field errors wired through
 * aria-describedby and aria-invalid. On a failed submit, focus moves to the
 * first invalid field so a keyboard user is taken to the problem rather than
 * having to hunt for it.
 *
 * The form pre-fills from query params, so "Ask about this item" on a product
 * page arrives here with the subject and product already set.
 */

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const formId = useId();

  const prefilledProduct = searchParams.get('product') ?? undefined;
  const prefilledSubject = searchParams.get('subject');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState<ContactSubject>(
    CONTACT_SUBJECTS.includes(prefilledSubject as ContactSubject)
      ? (prefilledSubject as ContactSubject)
      : 'general',
  );
  const [message, setMessage] = useState(
    prefilledProduct ? t('contact.prefill', { product: prefilledProduct }) : '',
  );
  const [company, setCompany] = useState(''); // honeypot
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus('submitting');
    setErrors({});

    const result = await sendMessage({
      name,
      email,
      subject,
      message,
      product: prefilledProduct,
      company,
    });

    if (result.ok) {
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
      return;
    }

    if (result.reason === 'validation') {
      setErrors(result.errors);
      setStatus('idle');
      // Take the user to the first problem rather than making them look for it.
      const firstField = Object.keys(result.errors)[0];
      document.getElementById(`${formId}-${firstField}`)?.focus();
      return;
    }

    setStatus('error');
  }

  const crumbs = [{ label: t('nav.home'), to: PATHS.home }, { label: t('nav.contact') }];

  const fieldClass = (hasError: boolean) =>
    cn(
      'w-full rounded-md border bg-slab px-3 text-body-s text-bone',
      'transition-colors duration-quick placeholder:text-faint',
      hasError ? 'border-hot' : 'border-edge-strong focus:border-accent',
    );

  const errorFor = (field: keyof ContactErrors) =>
    errors[field] ? (
      <p
        id={`${formId}-${field}-error`}
        className="text-body-s text-hot mt-1.5 flex items-center gap-1.5"
      >
        <Icon name="alert" className="h-4 w-4" />
        {t(errors[field]!)}
      </p>
    ) : null;

  return (
    <>
      <Seo
        title={t('contact.meta.title')}
        description={t('contact.meta.description')}
        path={PATHS.contact}
        jsonLd={breadcrumbJsonLd(crumbs)}
      />

      <Container className="py-10 md:py-16">
        <Breadcrumbs items={crumbs} className="mb-7" />

        <div className="max-w-3xl">
          <p className="text-mono-s text-accent mb-4 font-mono uppercase">{t('contact.eyebrow')}</p>
          <h1 className="text-display-l text-bone">{t('contact.title')}</h1>
          <p className="text-body text-mute mt-6 max-w-prose">{t('contact.lede')}</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
          {/* ---- Form ---- */}
          <div>
            {status === 'success' ? (
              <div role="status" className="border-ok/30 bg-ok/5 rounded-lg border p-8 text-center">
                <Icon name="check" className="text-ok mx-auto h-8 w-8" strokeWidth={2} />
                <h2 className="text-display-m text-bone mt-4">{t('contact.success.title')}</h2>
                <p className="text-body text-mute mx-auto mt-3 max-w-md">
                  {t('contact.success.body', { time: t('contact.responseTimeValue') })}
                </p>
                <Button variant="ghost" className="mt-6" onClick={() => setStatus('idle')}>
                  {t('contact.success.again')}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {prefilledProduct && (
                  <p className="border-edge bg-slab text-body-s text-mute rounded-md border px-3 py-2.5">
                    {t('contact.about')}{' '}
                    <span className="text-bone font-mono">{prefilledProduct}</span>
                  </p>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`${formId}-name`}
                      className="text-mono-s text-mute mb-2 block font-mono uppercase"
                    >
                      {t('contact.fields.name')}
                    </label>
                    <input
                      id={`${formId}-name`}
                      name="name"
                      autoComplete="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      aria-invalid={Boolean(errors.name) || undefined}
                      aria-describedby={errors.name ? `${formId}-name-error` : undefined}
                      className={cn(fieldClass(Boolean(errors.name)), 'h-11')}
                    />
                    {errorFor('name')}
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-email`}
                      className="text-mono-s text-mute mb-2 block font-mono uppercase"
                    >
                      {t('contact.fields.email')}
                    </label>
                    <input
                      id={`${formId}-email`}
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      aria-invalid={Boolean(errors.email) || undefined}
                      aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                      className={cn(fieldClass(Boolean(errors.email)), 'h-11')}
                    />
                    {errorFor('email')}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-subject`}
                    className="text-mono-s text-mute mb-2 block font-mono uppercase"
                  >
                    {t('contact.fields.subject')}
                  </label>
                  <select
                    id={`${formId}-subject`}
                    name="subject"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value as ContactSubject)}
                    className={cn(fieldClass(Boolean(errors.subject)), 'h-11')}
                  >
                    {CONTACT_SUBJECTS.map((value) => (
                      <option key={value} value={value}>
                        {t(`contact.subjects.${value}`)}
                      </option>
                    ))}
                  </select>
                  {errorFor('subject')}
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-message`}
                    className="text-mono-s text-mute mb-2 block font-mono uppercase"
                  >
                    {t('contact.fields.message')}
                  </label>
                  <textarea
                    id={`${formId}-message`}
                    name="message"
                    rows={7}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    aria-invalid={Boolean(errors.message) || undefined}
                    aria-describedby={errors.message ? `${formId}-message-error` : undefined}
                    className={cn(fieldClass(Boolean(errors.message)), 'resize-y py-2.5')}
                  />
                  {errorFor('message')}
                </div>

                {/* Honeypot — hidden from people, irresistible to naive bots. */}
                <div aria-hidden="true" className="absolute -left-[9999px]">
                  <label htmlFor={`${formId}-company`}>Company</label>
                  <input
                    id={`${formId}-company`}
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                  />
                </div>

                {status === 'error' && (
                  <p role="alert" className="text-body-s text-hot flex items-center gap-1.5">
                    <Icon name="alert" className="h-4 w-4" />
                    {t('contact.errors.send')}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4">
                  <Button type="submit" size="lg" disabled={status === 'submitting'}>
                    {status === 'submitting' ? t('common.loading') : t('actions.sendMessage')}
                  </Button>
                  <p className="text-mono-s text-faint font-mono uppercase">
                    {t('contact.responseTime', { time: t('contact.responseTimeValue') })}
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* ---- Details ---- */}
          <aside className="space-y-8">
            <div className="border-edge bg-slab rounded-lg border p-6">
              <h2 className="text-title text-bone">{t('contact.details.title')}</h2>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="text-mono-s text-mute font-mono uppercase">
                    {t('contact.details.email')}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="text-body-s text-bone duration-quick hover:text-accent rounded-sm transition-colors"
                    >
                      {site.contact.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-mono-s text-mute font-mono uppercase">
                    {t('contact.details.instagram')}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={site.social.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-body-s text-bone duration-quick hover:text-accent inline-flex items-center gap-1.5 rounded-sm transition-colors"
                    >
                      {site.social.instagram.handle}
                      <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                      <span className="sr-only">({t('common.opensInNewTab')})</span>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-mono-s text-mute font-mono uppercase">
                    {t('contact.details.response')}
                  </dt>
                  <dd className="text-body-s text-bone mt-1">{t('contact.responseTimeValue')}</dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="text-title text-bone mb-2">{t('contact.faq.title')}</h2>
              <p className="text-body-s text-mute mb-4">{t('contact.faq.lede')}</p>
              <Accordion
                headingLevel={3}
                items={faqs.slice(0, 4).map((faq) => ({
                  id: faq.id,
                  question: <span className="text-body-s">{localiseFaq(t, faq).question}</span>,
                  answer: <Markdown source={localiseFaq(t, faq).answer} className="text-body-s" />,
                }))}
              />
              <Button to={PATHS.faq} variant="quiet" className="mt-4">
                {t('contact.faq.all')}
              </Button>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
