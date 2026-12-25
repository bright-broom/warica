import { Check } from 'lucide-react';
import { Panel } from '@/components/ui';
import { TransferFlow } from '@/components/TransferFlow';

const points = ['ログインなし', '広告なし', '記録はこの端末の中だけ'];

/** まだ支払いがないときに、入力すると何が出るかを実際の表示で見せる。 */
export function Intro() {
  return (
    <Panel
      tone="inverse"
      role="group"
      aria-label="WARICAでできること"
      className="grid gap-4 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:items-center sm:gap-8"
    >
      <div className="space-y-2">
        <p className="text-xl leading-8 font-bold sm:text-2xl sm:leading-10">
          立て替えを入れるだけで、
          <br />
          誰が誰にいくら送るか分かる
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
          {points.map((point) => (
            <li key={point} className="flex items-center gap-1">
              <Check className="size-3.5 text-accent" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </div>
      <div className="hidden rounded-control bg-paper p-4 text-main sm:block">
        <TransferFlow
          from={{ name: 'ゆい', index: 3 }}
          to={{ name: 'あおい', index: 0 }}
          amount={4200}
        />
      </div>
    </Panel>
  );
}
