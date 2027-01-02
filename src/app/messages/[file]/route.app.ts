import { loadMessages } from '@/i18n';
import { bundledMessagesScript } from '@/i18n/bundled';
import { locales } from '@/i18n/locales';

// 拡張子が .app.ts のファイルは、iOS アプリ用の書き出しにだけ入る（next.config.ts）
export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => locales.map(({ code }) => ({ file: `${code}.js` }));

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const locale = locales.find(({ code }) => `${code}.js` === file)?.code;
  if (!locale) return new Response(null, { status: 404 });
  return new Response(bundledMessagesScript(locale, await loadMessages(locale)), {
    headers: { 'content-type': 'text/javascript; charset=utf-8' },
  });
}
