import { useTranslation } from 'react-i18next';

import { LegalPage, LegalSection, LegalText, Placeholder } from '@/components/legal/LegalPage';
import { PATHS } from '@/routes/paths';

/**
 * /legal/terms
 *
 * Section headings and the structure are in place; the operative wording is
 * marked as [PLACEHOLDER] and must come from the client (or their lawyer).
 * Everything marked here is listed in CLIENT-CONTENT-NEEDED.md.
 */
export default function TermsPage() {
  const { t } = useTranslation();
  const sections = t('legal.termsDoc.sections', { returnObjects: true }) as {
    heading: string;
    body: string;
    placeholder?: string;
  }[];

  return (
    <LegalPage titleKey="legal.terms" descriptionKey="legal.termsMeta" path={PATHS.legal.terms}>
      {sections.map((section) => (
        <LegalSection key={section.heading} heading={section.heading}>
          <LegalText>{section.body}</LegalText>
          {section.placeholder && <Placeholder>{section.placeholder}</Placeholder>}
        </LegalSection>
      ))}
    </LegalPage>
  );
}
