import { TransferFlow } from '@/components/result/TransferFlow';
import { CalculatorLink, StartLink } from '@/components/site/PageLinks';
import { ActionRow, PageHeader, Panel, SectionHeader } from '@/components/ui';
import { guideExample, type GuideSlug } from '@/content/guides';
import type { PageData } from '@/i18n';
import { settlementPlan } from '@/lib/domain/calculations';
import { defaultCurrency } from '@/lib/domain/currency';

export function GuideScreen({ slug, content, i18n }: PageData & { slug: GuideSlug }) {
  const { messages, t, money, list, locale } = i18n;
  const guide = content.guides[slug];
  const example = guideExample(slug, locale, content);
  const { members, payments, eventName, currency = defaultCurrency } = example;
  const transfers = settlementPlan(example).pending;
  const name = (id: string) => members.find((member) => member.id === id)!.name;
  const order = (id: string) => members.findIndex((member) => member.id === id);
  return (
    <>
      <PageHeader
        step={content.guide.step}
        title={messages.site.guides[slug]}
        parts={members.length}
      >
        {guide.lead}
      </PageHeader>
      <Panel>
        <SectionHeader
          title={t(content.guide.example, {
            event: eventName,
            members: t(messages.common.people, { count: members.length }),
          })}
        />
        <ul className="divide-y divide-border text-sm leading-6">
          {payments.map((payment) => (
            <li key={payment.id} className="flex items-start justify-between gap-4 py-3">
              <span className="min-w-0">
                <span className="font-semibold">{payment.memo}</span>
                <span className="block text-muted-foreground">
                  {t(content.guide.paidBy, { name: name(payment.payerId) })}
                  {' / '}
                  {payment.participantIds.length === members.length
                    ? content.guide.byAll
                    : t(content.guide.bySome, { names: list(payment.participantIds.map(name)) })}
                </span>
              </span>
              <span className="tabular-nums" suppressHydrationWarning>
                {money(payment.amount, currency)}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{guide.note}</p>
        <div className="mt-4 rounded-panel bg-muted p-4">
          <h2 className="text-sm font-semibold">
            {t(content.guide.transfers, { count: transfers.length })}
          </h2>
          <ul className="mt-3 divide-y divide-border">
            {transfers.map((transfer) => (
              <li key={`${transfer.fromId}-${transfer.toId}`} className="py-4 first:pt-0 last:pb-0">
                <TransferFlow
                  from={{ name: transfer.from, index: order(transfer.fromId) }}
                  to={{ name: transfer.to, index: order(transfer.toId) }}
                  amount={transfer.amount}
                  currency={currency}
                />
              </li>
            ))}
          </ul>
        </div>
      </Panel>
      {Object.entries(guide.sections).map(([key, section]) => (
        <Panel key={key}>
          <SectionHeader title={section.title} />
          <div className="space-y-3 text-sm leading-7">
            {section.body.split('\n').map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Panel>
      ))}
      <ActionRow>
        {slug !== 'ryokou' && <CalculatorLink />}
        <StartLink>{content.guide.start}</StartLink>
      </ActionRow>
    </>
  );
}
