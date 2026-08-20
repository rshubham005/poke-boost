import { useTranslation } from 'react-i18next';

import { LegalPage, LegalSection, LegalText, Placeholder } from '@/components/legal/LegalPage';
import { PATHS } from '@/routes/paths';

/**
 * /legal/shipping
 *
 * Section headings and the structure are in place; the operative wording is
 * marked as [PLACEHOLDER] and must come from the client (or their lawyer).
 * Everything marked here is listed in CLIENT-CONTENT-NEEDED.md.
 */
export default function ShippingPage() {
  const { t } = useTranslation();
  const sections = t('legal.shippingDoc.sections', { returnObjects: true }) as {
    heading: string;
    body: string;
    placeholder?: string;
  }[];

  return (
    <LegalPage
      titleKey="legal.shipping"
      descriptionKey="legal.shippingMeta"
      path={PATHS.legal.shipping}
    >
      {sections.map((section) => (
        <LegalSection key={section.heading} heading={section.heading}>
          <LegalText>{section.body}</LegalText>
          {section.placeholder && <Placeholder>{section.placeholder}</Placeholder>}
        </LegalSection>
      ))}
    </LegalPage>
  );
}
