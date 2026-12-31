import { HomeLink } from '@/components/site/PageLinks';
import { ActionRow, PageHeader, Panel, SectionHeader } from '@/components/ui';
import { site } from '@/config/site';
import type { PageData } from '@/i18n';

export function SupportScreen({ content: { support }, i18n }: PageData) {
  return (
    <>
      <PageHeader step={site.name} title={i18n.messages.site.support} />
      <Panel>
        <dl className="space-y-5 t-prose">
          {Object.entries(support.questions).map(([key, { q, a }]) => (
            <div key={key}>
              <dt className="t-strong">{q}</dt>
              <dd className="t-quiet">{a}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Panel>
        <SectionHeader title={support.contact} />
        <p className="t-prose">{support.contactBody}</p>
        <a className="mt-2 inline-flex min-h-11 items-center t-sm t-link" href={site.issuesUrl}>
          {support.contactLink}
        </a>
      </Panel>
      <ActionRow>
        <HomeLink />
      </ActionRow>
    </>
  );
}
