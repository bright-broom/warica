'use client';
import { useState } from 'react';
import { Check, Copy, LogOut, QrCode as QrCodeIcon, Share2, Unlink, Users } from 'lucide-react';
import { ActionButton, IconAction } from '@/components/actions';
import { useConfirmation } from '@/components/layout/ApplicationUI';
import {
  ActionRow,
  Badge,
  Field,
  Notice,
  Panel,
  SectionHeader,
  TextInput,
  cx,
} from '@/components/ui';
import { Button } from '@/components/ui/button';
import { QrCode } from '@/components/ui/qr-code';
import { routes } from '@/config/navigation';
import { useI18n } from '@/i18n/context';
import type { Notice as Problem } from '@/i18n/error';
import { origin } from '@/lib/together/room';
import { shareText, triggerHaptic } from '@/lib/platform';
import { useTogether } from '@/state/together';
import { useWarikanStore } from '@/state/warikan-store';

/** いま開いているイベントを、ほかの人と一緒に記録する */
export function TogetherPanel() {
  const { messages, t, href, explain } = useI18n();
  const m = messages.together;
  const { state, isLoaded, loadBlocked } = useWarikanStore();
  const { room, status, ended, start, leave, stop } = useTogether();
  const confirm = useConfirmation();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<Problem | null>(null);
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState(false);
  /** QR コードを出しているイベント。別のイベントに切り替えたら閉じる */
  const [codeFor, setCodeFor] = useState<string | null>(null);
  const link = (secret: string) => `${origin()}${href(routes.join)}#${secret}`;

  async function send(secret: string) {
    const title = t(m.invitation, { event: state.eventName || messages.common.defaultEvent });
    const text = `${title}\n${link(secret)}`;
    if ((await shareText({ title, text })) === 'unavailable') await copy(text);
  }
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setManual(false);
      void triggerHaptic('light');
    } catch {
      setManual(true);
    }
  }
  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError(null);
    await action();
    setBusy(false);
  }
  const begin = () =>
    run(async () => {
      const result = await start();
      setCopied(false);
      if (result.ok) void triggerHaptic('success');
      else setError(result.error);
    });
  async function end(everyone: boolean) {
    const accepted = await confirm({
      title: everyone ? m.stop : m.leave,
      description: everyone ? m.stopDescription : m.leaveDescription,
      action: everyone ? m.stop : m.leave,
      icon: everyone ? Unlink : LogOut,
    });
    if (!accepted) return;
    await run(async () => {
      const result = everyone ? await stop() : leave();
      if (!result.ok) setError(result.error);
    });
  }
  return (
    <Panel>
      <SectionHeader title={m.title} description={room ? undefined : m.lead}>
        {room && <Badge>{m.active}</Badge>}
      </SectionHeader>
      {error && <Notice alert>{explain(error)}</Notice>}
      {room ? (
        <>
          <p
            role="status"
            data-testid="together-status"
            className={cx('text-sm leading-6', error && 'mt-4')}
          >
            {status === 'off' ? m.syncing : m[status]}
          </p>
          <p id="invite-link" className="mt-2 text-sm font-semibold">
            {m.inviteLink}
          </p>
          <div className="mt-2 flex items-center gap-1">
            <Button
              variant="outline"
              className="h-control min-w-0 flex-1 justify-start rounded-control px-3 font-normal"
              aria-describedby="invite-link"
              onClick={() => void send(room)}
            >
              <span dir="ltr" className="truncate">
                {link(room)}
              </span>
            </Button>
            <IconAction
              label={m.copyInvite}
              icon={copied ? Check : Copy}
              onClick={() => void copy(link(room))}
            />
          </div>
          <div className="mt-2">
            <ActionRow>
              <ActionButton
                icon={QrCodeIcon}
                aria-expanded={codeFor === room}
                onClick={() => setCodeFor(codeFor === room ? null : room)}
              >
                {m.code}
              </ActionButton>
              <ActionButton icon={Share2} variant="primary" onClick={() => void send(room)}>
                {m.send}
              </ActionButton>
            </ActionRow>
          </div>
          {codeFor === room && (
            <div className="mt-4 flex flex-col items-center gap-2">
              <QrCode value={link(room)} label={m.code} />
              <p className="text-center text-sm leading-6">{m.codeHint}</p>
            </div>
          )}
          <p role="status" className={copied ? 'mt-2 text-sm leading-6' : 'sr-only'}>
            {copied && messages.result.copied}
          </p>
          {manual && (
            <div className="mt-3">
              <Field id="together-link" label={messages.result.copyFailed}>
                <TextInput
                  id="together-link"
                  value={link(room)}
                  readOnly
                  dir="ltr"
                  onFocus={(event) => event.target.select()}
                />
              </Field>
            </div>
          )}
          <p className="mt-2 text-xs leading-5 text-muted-foreground">{m.storing}</p>
          <div className="mt-2 flex flex-wrap justify-end gap-1">
            <ActionButton
              variant="ghost"
              className="px-3 text-sm"
              disabled={busy}
              onClick={() => void end(false)}
            >
              {m.leave}
            </ActionButton>
            <ActionButton
              variant="ghost"
              className="px-3 text-sm"
              disabled={busy}
              onClick={() => void end(true)}
            >
              {m.stop}
            </ActionButton>
          </div>
        </>
      ) : (
        <>
          {ended && <Notice>{m.ended}</Notice>}
          <div
            className={cx(
              'flex flex-wrap items-center justify-end gap-x-4 gap-y-2',
              (error || ended) && 'mt-4',
            )}
          >
            <p className="min-w-40 flex-1 text-xs leading-5 text-muted-foreground">{m.storing}</p>
            <ActionButton
              icon={Users}
              disabled={busy || !isLoaded || loadBlocked}
              onClick={() => void begin()}
            >
              {m.start}
            </ActionButton>
          </div>
        </>
      )}
    </Panel>
  );
}
