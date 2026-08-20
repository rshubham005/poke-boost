import { useTranslation } from 'react-i18next';

import { LegalPage, LegalSection, LegalText, LegalField } from '@/components/legal/LegalPage';
import { site } from '@/data/site';
import { PATHS } from '@/routes/paths';

/**
 * /legal/impressum
 *
 * Swiss businesses are legally required to publish an Impressum, and it must be
 * reachable from every page (it is, via the footer). The required fields are
 * structured as a definition list rather than free prose so nothing can be
 * quietly omitted — every field is visible, and unfilled ones are highlighted.
 *
 * Fields come from site.impressum. Filling them in is a launch blocker; see
 * CLIENT-CONTENT-NEEDED.md.
 */
export default function ImpressumPage() {
  const { t } = useTranslation();
  const { address } = site.contact;

  return (
    <LegalPage
      titleKey="legal.impressum"
      descriptionKey="legal.impressumMeta"
      path={PATHS.legal.impressum}
    >
      <LegalSection heading={t('legal.impressumEntity')}>
        <dl>
          <LegalField label={t('legal.fields.legalName')} value={site.impressum.legalName} />
          <LegalField label={t('legal.fields.legalForm')} value={site.impressum.legalForm} />
          <LegalField
            label={t('legal.fields.representative')}
            value={site.impressum.representative}
          />
          <LegalField
            label={t('legal.fields.address')}
            value={`${address.street}, ${address.postalCode} ${address.city}, ${address.country}`}
          />
          <LegalField label={t('legal.fields.email')} value={site.contact.email} />
          <LegalField label={t('legal.fields.phone')} value={site.contact.phone} />
          <LegalField label={t('legal.fields.uid')} value={site.impressum.uid} />
          <LegalField label={t('legal.fields.vat')} value={site.impressum.vatNumber} />
          <LegalField
            label={t('legal.fields.register')}
            value={site.impressum.commercialRegister}
          />
        </dl>
      </LegalSection>

      <LegalSection heading={t('legal.impressumDisclaimer')}>
        <LegalText>{t('legal.impressumDisclaimerBody')}</LegalText>
        <LegalText>{t('footer.disclaimer')}</LegalText>
      </LegalSection>

      <LegalSection heading={t('legal.impressumLiability')}>
        <LegalText>{t('legal.impressumLiabilityBody')}</LegalText>
      </LegalSection>
    </LegalPage>
  );
}
