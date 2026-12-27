import { HomeLink } from '@/components/site/PageLinks';
import { ActionRow, PageHeader, Panel, SectionHeader } from '@/components/ui';
import { site } from '@/config/site';
import type { PageData } from '@/i18n';

export function SupportScreen({ content: { support }, i18n }: PageData) {
  return (
    <>
      <PageHeader step={site.name} title={i18n.messages.site.support} />
      <Panel>
        <dl className="space-y-5 text-sm leading-7">
          {Object.entries(support.questions).map(([key, { q, a }]) => (
            <div key={key}>
              <dt className="font-semibold">{q}</dt>
              <dd className="text-muted-foreground">{a}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Panel>
        <SectionHeader title={support.contact} />
        <p className="text-sm leading-7">{support.contactBody}</p>
        <a
          className="mt-2 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
          href={site.issuesUrl}
        >
          {support.contactLink}
        </a>
      </Panel>
      <ActionRow>
        <HomeLink />
      </ActionRow>
    </>
  );
}
