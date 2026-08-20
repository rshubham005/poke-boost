import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { subscribe } from '@/lib/newsletter';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';

type Status = 'idle' | 'submitting' | 'success' | 'error';

/**
 * Newsletter capture.
 *
 * Client-side validation with an inline error tied to the input via
 * aria-describedby and aria-invalid, and a polite live region so the result is
 * announced without stealing focus. Submits to the stub in lib/newsletter.ts.
 */
export function NewsletterForm({ className }: { className?: string }) {
  const { t } = useTranslation();
  const inputId = useId();
  const messageId = `${inputId}-message`;

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus('submitting');
    setMessage('');

    const result = await subscribe(email);

    if (result.ok) {
      setStatus('success');
      setMessage(t('newsletter.success'));
      setEmail('');
    } else {
      setStatus('error');
      setMessage(
        result.reason === 'invalid-email' ? t('newsletter.invalidEmail') : t('newsletter.error'),
      );
    }
  }

  const hasError = status === 'error';

  return (
    <form onSubmit={handleSubmit} className={cn('w-full', className)} noValidate>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="flex-1">
          <label htmlFor={inputId} className="sr-only">
            {t('footer.emailPlaceholder')}
          </label>
          <input
            id={inputId}
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
            placeholder={t('footer.emailPlaceholder')}
            aria-invalid={hasError || undefined}
            aria-describedby={message ? messageId : undefined}
            className={cn(
              'bg-slab text-body-s text-bone h-11 w-full rounded-md border px-3',
              'duration-quick placeholder:text-faint transition-colors',
              hasError ? 'border-hot' : 'border-edge-strong focus:border-accent',
            )}
          />
        </div>

        <Button type="submit" size="md" disabled={status === 'submitting'} className="sm:w-auto">
          {status === 'submitting' ? t('common.loading') : t('actions.subscribe')}
        </Button>
      </div>

      {message && (
        <p
          id={messageId}
          role="status"
          aria-live="polite"
          className={cn(
            'text-body-s mt-2 flex items-center gap-1.5',
            status === 'success' ? 'text-ok' : 'text-hot',
          )}
        >
          <Icon name={status === 'success' ? 'check' : 'alert'} className="h-4 w-4" />
          {message}
        </p>
      )}
    </form>
  );
}
