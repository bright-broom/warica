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
        <div className="space-y-4 text-sm leading-7 text-main">
          {Object.entries(privacy.sections).map(([key, { title, body }]) => (
            <section key={key} className="space-y-1">
              <h2 className="font-semibold">{title}</h2>
              <p className="text-muted-foreground">{body}</p>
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
