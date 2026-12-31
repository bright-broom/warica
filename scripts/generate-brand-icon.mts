import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Split } from 'lucide-react';
import { palette } from '../src/design/theme';

// ヘッダーのロゴと同じ Lucide のアイコンから、ファビコンの SVG を作る。
// 静的に書き出すため、実行時のルートではなくビルド前にファイルとして置く。
const mark = renderToStaticMarkup(
  createElement(Split, {
    x: 12,
    y: 12,
    width: 40,
    height: 40,
    color: 'currentColor',
    strokeWidth: 2.2,
  }),
);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="${palette.main}"><rect width="64" height="64" rx="14" fill="${palette.accent}"/>${mark}</svg>\n`;
await writeFile(new URL('../public/brand-icon.svg', import.meta.url), svg);

// iPhone アプリの起動画面は、アプリが動く前に出るので theme.ts を読めない。同じ色をここで書き込む
const launch = new URL('../ios/App/App/Base.lproj/LaunchScreen.storyboard', import.meta.url);
const [red, green, blue] = [1, 3, 5].map(
  (start) => parseInt(palette.accent.slice(start, start + 2), 16) / 255,
);
await writeFile(
  launch,
  (await readFile(launch, 'utf8')).replace(
    /(<color key="backgroundColor") red="[^"]*" green="[^"]*" blue="[^"]*"/,
    `$1 red="${red}" green="${green}" blue="${blue}"`,
  ),
);
