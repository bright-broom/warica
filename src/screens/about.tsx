import { ArrowLeftRight, Calculator, CircleCheck, Globe, Link2, Scale } from 'lucide-react';
import { TransferFlow } from '@/components/result/TransferFlow';
import { AppStoreLink } from '@/components/site/AppStoreLink';
import { StartLink } from '@/components/site/PageLinks';
import { ActionRow, Avatar, Panel, Stage } from '@/components/ui';
import { guideExample } from '@/content/guides';
import type { PageData } from '@/i18n';
import { calculateShares, settlementPlan, totalAmount } from '@/lib/domain/calculations';
import { defaultCurrency } from '@/lib/domain/currency';

const icons = {
  settle: ArrowLeftRight,
  fair: Scale,
  exact: Calculator,
  link: Link2,
  paid: CircleCheck,
  abroad: Globe,
};

/** 紹介ページ。見本は画像ではなく実際の部品と計算で描き、どの言語・通貨でも本物の画面と同じにする */
export function AboutScreen({ content, i18n }: PageData) {
  const { about } = content;
  const { messages, money, locale } = i18n;
  const trip = guideExample('ryokou', locale, content);
  const dinner = guideExample('keisha', locale, content);
  const currency = trip.currency ?? defaultCurrency;
  const order = (id: string) => trip.members.findIndex((member) => member.id === id);
  const [payment] = dinner.payments;
  const shares = calculateShares(payment);
  return (
    <>
      <Stage parts={trip.members.length} className="pt-5 sm:pt-10">
        <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-6xl">
          {about.heading}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 sm:text-lg">{about.lead}</p>
        <div className="mt-6">
          <ActionRow>
            <AppStoreLink />
            <StartLink>{about.start}</StartLink>
          </ActionRow>
        </div>
      </Stage>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <Panel role="group" aria-label={about.screenResult}>
          <p className="text-sm font-semibold">{trip.eventName}</p>
          <p
            className="text-3xl font-extrabold tracking-tight tabular-nums"
            suppressHydrationWarning
          >
            {money(totalAmount(trip.payments), currency)}
          </p>
          <ul className="mt-4 divide-y divide-border">
            {settlementPlan(trip).pending.map((transfer) => (
              <li key={transfer.fromId} className="py-4 last:pb-0">
                <TransferFlow
                  from={{ name: transfer.from, index: order(transfer.fromId) }}
                  to={{ name: transfer.to, index: order(transfer.toId) }}
                  amount={transfer.amount}
                  currency={currency}
                />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel role="group" aria-label={about.screenPayment} className="lg:border-t-0! lg:pt-0!">
          <p className="text-sm font-semibold">{payment.memo}</p>
          <p
            className="text-3xl font-extrabold tracking-tight tabular-nums"
            suppressHydrationWarning
          >
            {money(payment.amount, currency)}
          </p>
          <p className="mt-4 text-sm font-semibold">{messages.payments.splitRatio}</p>
          <ul className="mt-1 divide-y divide-border">
            {dinner.members.map((member, index) => (
              <li key={member.id} className="flex items-center gap-3 py-3 last:pb-0">
                <Avatar name={member.name} index={index} />
                <span className="min-w-0 flex-1 font-semibold wrap-anywhere">{member.name}</span>
                <span className="text-sm text-muted-foreground tabular-nums">
                  × {payment.split!.values[index]}
                </span>
                <span className="font-bold tabular-nums" suppressHydrationWarning>
                  {money(shares[index], currency)}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <Panel>
        <h2 className="text-2xl font-extrabold tracking-tight">{about.featuresTitle}</h2>
        <dl className="mt-5 grid gap-x-8 gap-y-6 @lg:grid-cols-2">
          {Object.entries(about.features).map(([key, { title, body }]) => {
            const Icon = icons[key as keyof typeof icons];
            return (
              <div key={key}>
                <dt className="flex items-center gap-3 font-bold">
                  <Icon className="size-6 shrink-0" aria-hidden="true" />
                  {title}
                </dt>
                <dd className="ms-9 mt-1 text-sm leading-6 text-muted-foreground">{body}</dd>
              </div>
            );
          })}
        </dl>
      </Panel>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <Panel>
          <h2 className="text-xl font-extrabold tracking-tight">{about.stepsTitle}</h2>
          <ol className="mt-4 space-y-3">
            {Object.entries(about.steps).map(([key, step], index) => (
              <li key={key} className="flex items-center gap-3 font-semibold">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-main text-sm text-sub tabular-nums">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </Panel>
        <Panel>
          <h2 className="text-xl font-extrabold tracking-tight">{about.privacyTitle}</h2>
          <p className="mt-3 text-sm leading-7">{about.privacyBody}</p>
        </Panel>
      </div>
      <div className="px-1 pt-4">
        <h2 className="text-xl font-extrabold tracking-tight">{about.endTitle}</h2>
        <ActionRow>
          <AppStoreLink />
          <StartLink>{about.start}</StartLink>
        </ActionRow>
      </div>
    </>
  );
}
