import { guideExample, guideSlugs } from '../src/content/guides';
import { ja as content } from '../src/i18n/content/ja';
import { createI18n } from '../src/i18n/create';
import { ja as messages } from '../src/i18n/messages/ja';

export const japanese = createI18n('ja', messages);
/** 日本語の記事の計算例。画面と計算のテストで、同じ台帳を使う */
export const examples = guideSlugs.map((slug) => guideExample(slug, 'ja', content));
export const trip = examples[0];
