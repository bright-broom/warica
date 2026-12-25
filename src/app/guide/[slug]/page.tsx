import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TransferFlow } from '@/components/result/TransferFlow';
import { StartLink } from '@/components/site/PageLinks';
import { ActionRow, PageHeader, Panel, SectionHeader } from '@/components/ui';
import { guides } from '@/content/guides';
import { calculateMemberBalances, calculateSettlements, yen } from '@/lib/domain/calculations';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guide/${slug}` },
    openGraph: {
      type: 'article',
      title: guide.title,
      description: guide.description,
      url: `/guide/${slug}`,
      images: ['/og.png'],
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();
  const { members, payments, eventName } = guide.example;
  const transfers = calculateSettlements(calculateMemberBalances(members, payments));
  const name = (id: string) => members.find((member) => member.id === id)!.name;
  const order = (id: string) => members.findIndex((member) => member.id === id);
  return (
    <>
      <PageHeader step="使い方ガイド" title={guide.heading}>
        {guide.lead}
      </PageHeader>
      <Panel>
        <SectionHeader title={`計算例：${eventName}（${members.length}人）`} />
        <ul className="divide-y divide-border text-sm leading-6">
          {payments.map((payment) => (
            <li key={payment.id} className="flex items-start justify-between gap-4 py-3">
              <span className="min-w-0">
                <span className="font-semibold">{payment.memo}</span>
                <span className="block text-muted-foreground">
                  {name(payment.payerId)}が立て替え／
                  {payment.participantIds.length === members.length
                    ? '全員で割る'
                    : `${payment.participantIds.map(name).join('・')}で割る`}
                </span>
              </span>
              <span className="tabular-nums">{yen(payment.amount)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{guide.exampleNote}</p>
        <div className="mt-4 rounded-control accent-faint p-4">
          <h2 className="text-sm font-semibold">精算結果：送金は{transfers.length}回</h2>
          <ul className="mt-3 divide-y divide-border">
            {transfers.map((transfer) => (
              <li key={`${transfer.fromId}-${transfer.toId}`} className="py-4 first:pt-0 last:pb-0">
                <TransferFlow
                  from={{ name: transfer.from, index: order(transfer.fromId) }}
                  to={{ name: transfer.to, index: order(transfer.toId) }}
                  amount={transfer.amount}
                />
              </li>
            ))}
          </ul>
        </div>
      </Panel>
      {guide.sections.map((section) => (
        <Panel key={section.title}>
          <SectionHeader title={section.title} />
          <div className="space-y-3 text-sm leading-7">
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Panel>
      ))}
      <ActionRow>
        <StartLink>自分たちの割り勘を計算する</StartLink>
      </ActionRow>
    </>
  );
}
