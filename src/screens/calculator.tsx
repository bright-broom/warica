'use client';
import { useState } from 'react';
import { Check, Copy, Minus, Plus } from 'lucide-react';
import { ActionButton, IconAction } from '@/components/actions';
import { AppStoreLink } from '@/components/site/AppStoreLink';
import { StartLink } from '@/components/site/PageLinks';
import {
  ActionRow,
  Field,
  Notice,
  PageHeader,
  Panel,
  SectionHeader,
  SelectInput,
  TextInput,
} from '@/components/ui';
import { NativeSelectOption } from '@/components/ui/native-select';
import { site } from '@/config/site';
import { calculatorText as m } from '@/i18n/calculator';
import { useI18n } from '@/i18n/context';
import { MAX_AMOUNT_INPUT_LENGTH, normalizeAmountInput, parseAmount } from '@/lib/domain/input';
import { splitByGroups } from '@/lib/domain/quick-split';
import { validateAmount } from '@/lib/domain/validation';
import { calculatorPath } from '@/i18n/locales';
import { triggerHaptic } from '@/lib/platform';

const ratios = { more: [12, 15, 20, 30], normal: [10], less: [5, 7, 8] } as const;
const kinds = ['more', 'normal', 'less'] as const;
type Kind = (typeof kinds)[number];
const units = [1, 10, 100, 500, 1000] as const;
const MAX_COUNT = 99;

/** 金額と人数だけで1人分を出す1画面の計算。端末の記録は読まず、何も保存しない */
export function CalculatorScreen() {
  const { t, money } = useI18n();
  // 開いた瞬間に使い方が分かるよう、例の数字で始める
  const [input, setInput] = useState('30000');
  const [counts, setCounts] = useState<Record<Kind, number>>({ more: 1, normal: 4, less: 0 });
  const [ratio, setRatio] = useState<Record<Kind, number>>({ more: 20, normal: 10, less: 5 });
  const [unit, setUnit] = useState<number>(100);
  const [copied, setCopied] = useState('');
  const [failed, setFailed] = useState(false);
  const amount = parseAmount(input, 'JPY');
  const valid = amount !== null && validateAmount(amount, 'JPY');
  const result = valid
    ? splitByGroups(
        amount,
        kinds.map((kind) => ({ count: counts[kind], ratio: ratio[kind] })),
        unit,
      )
    : null;
  const people = kinds.reduce((sum, kind) => sum + counts[kind], 0);
  const ratioText = (value: number) => t(m.ratio, { value: String(value / 10) });
  const nameOf = (kind: Kind) =>
    kind === 'normal' ? m.groups[kind] : `${m.groups[kind]}（${ratioText(ratio[kind])}）`;
  const lines = result
    ? kinds.flatMap((kind, i) => {
        const each = result.each[i];
        return each === null ? [] : [{ kind, each, count: counts[kind] }];
      })
    : [];
  const text = [
    m.copyTitle,
    t(m.copyTotal, { amount: money(amount ?? 0, 'JPY'), count: people }),
    ...lines.map(({ kind, each, count }) =>
      t(m.copyLine, { name: nameOf(kind), amount: money(each, 'JPY'), count }),
    ),
    ...(result?.extra ? [t(m.copyExtra, { amount: money(result.extra, 'JPY') })] : []),
    '',
    `${site.origin}${calculatorPath}`,
  ].join('\n');
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      void triggerHaptic('light');
      setCopied(text);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }
  const change = (kind: Kind, by: number) =>
    setCounts((now) => ({ ...now, [kind]: Math.min(MAX_COUNT, Math.max(0, now[kind] + by)) }));
  return (
    <>
      <PageHeader title={m.title} parts={people}>
        {m.lead}
      </PageHeader>
      <div className="grid items-start gap-5 lg:grid-cols-2 lg:gap-12">
        <Panel>
          <Field id="total" label={m.amount}>
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-2xl font-bold"
              >
                ¥
              </span>
              <TextInput
                id="total"
                variant="amount"
                inputMode="numeric"
                autoComplete="off"
                maxLength={MAX_AMOUNT_INPUT_LENGTH}
                value={input}
                aria-invalid={!!input && !valid}
                aria-describedby={input && !valid ? 'total-error' : undefined}
                onFocus={(event) => event.target.select()}
                onChange={(event) => setInput(normalizeAmountInput(event.target.value))}
              />
            </div>
            {input && !valid && (
              <p id="total-error" className="text-sm leading-6">
                {m.amountError}
              </p>
            )}
          </Field>
          <ul className="mt-3 divide-y divide-border">
            {kinds.map((kind) => {
              const name = m.groups[kind];
              return (
                <li key={kind} className="py-2">
                  <div className="flex items-center gap-1">
                    <span className="min-w-0 flex-1 font-semibold">{name}</span>
                    <IconAction
                      label={t(m.remove, { name })}
                      icon={Minus}
                      variant="secondary"
                      disabled={!counts[kind]}
                      onClick={() => change(kind, -1)}
                    />
                    <output
                      aria-label={name}
                      className="w-14 text-center text-lg font-bold tabular-nums"
                    >
                      {t(m.count, { count: counts[kind] })}
                    </output>
                    <IconAction
                      label={t(m.add, { name })}
                      icon={Plus}
                      variant="secondary"
                      disabled={counts[kind] >= MAX_COUNT}
                      onClick={() => change(kind, 1)}
                    />
                  </div>
                  {kind !== 'normal' && counts[kind] > 0 && (
                    <div className="ms-auto mt-2 w-32">
                      <SelectInput
                        aria-label={t(m.ratioOf, { name })}
                        value={ratio[kind]}
                        onChange={(event) =>
                          setRatio((now) => ({ ...now, [kind]: Number(event.target.value) }))
                        }
                      >
                        {ratios[kind].map((value) => (
                          <NativeSelectOption key={value} value={value}>
                            {ratioText(value)}
                          </NativeSelectOption>
                        ))}
                      </SelectInput>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-2 ms-auto w-44">
            <Field id="unit" label={m.unit}>
              <SelectInput
                id="unit"
                value={unit}
                onChange={(event) => setUnit(Number(event.target.value))}
              >
                {units.map((value) => (
                  <NativeSelectOption key={value} value={value}>
                    {m.units[value]}
                  </NativeSelectOption>
                ))}
              </SelectInput>
            </Field>
          </div>
        </Panel>
        <div className="space-y-5 sm:space-y-7">
          <Panel tone="accent" role="region" aria-label={m.result} aria-live="polite">
            <h2 className="text-sm font-semibold">{m.result}</h2>
            {result ? (
              <>
                <ul className="mt-1 divide-y divide-main/15">
                  {lines.map(({ kind, each, count }) => (
                    <li key={kind} className="flex items-baseline justify-between gap-3 py-2">
                      <span className="min-w-0 text-sm font-semibold">
                        {nameOf(kind)} {t(m.count, { count })}
                      </span>
                      <span
                        className="text-3xl font-extrabold tracking-tight tabular-nums"
                        suppressHydrationWarning
                      >
                        {money(each, 'JPY')}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-1 text-sm leading-6" suppressHydrationWarning>
                  {result.extra ? t(m.extra, { amount: money(result.extra, 'JPY') }) : m.exact}
                </p>
                <div className="mt-3 flex justify-end">
                  <ActionButton
                    icon={copied === text ? Check : Copy}
                    variant="primary"
                    onClick={() => void copy()}
                  >
                    {copied === text ? m.copied : m.copy}
                  </ActionButton>
                </div>
              </>
            ) : (
              <p className="mt-2 text-sm leading-6">{m.resultEmpty}</p>
            )}
          </Panel>
          {failed && <Notice alert>{m.copyFailed}</Notice>}
          <Panel>
            <SectionHeader title={m.nextTitle} description={m.nextBody} />
            <ActionRow>
              <AppStoreLink place="keisan" />
              <StartLink>{m.start}</StartLink>
            </ActionRow>
          </Panel>
        </div>
      </div>
      {m.sections.map((section) => (
        <Panel key={section.title}>
          <SectionHeader title={section.title} />
          <div className="space-y-3 text-sm leading-7">
            {section.body.split('\n').map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Panel>
      ))}
    </>
  );
}
