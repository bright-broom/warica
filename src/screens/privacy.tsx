import { HomeLink } from '@/components/site/PageLinks';
import { ActionRow, PageHeader, Panel, SectionHeader } from '@/components/ui';
import { site } from '@/config/site';
import type { PageData } from '@/i18n';

export function PrivacyScreen({ content: { privacy }, i18n }: PageData) {
  return (
    <>
      <PageHeader step={site.name} title={i18n.messages.site.privacy}>
        {privacy.lead}
      </PageHeader>
      <Panel>
        <SectionHeader title={privacy.heading} />
        <div className="space-y-4 t-prose t-ink">
          {Object.entries(privacy.sections).map(([key, { title, body }]) => (
            <section key={key} className="space-y-1">
              <h2 className="t-strong">{title}</h2>
              <p className="t-quiet">{body}</p>
            </section>
          ))}
        </div>
      </Panel>
      <ActionRow>
        <HomeLink />
      </ActionRow>
    </>
  );
}
