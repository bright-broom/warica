import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import ts from 'typescript';

const errors = [];

/** 利用者に見せる文を渡す属性・項目。ここに文字を直接書かず、src/i18n から受け取る */
const TEXT_PROPS =
  /^(?:aria-(?:label|description|roledescription|valuetext)|alt|title|label|hint|placeholder|description|action|children|step)$/;
/** 訳さない文字。アプリの名前と URL だけ */
const BRAND = /^(?:warica|https:.*)$/i;
/** 画面に出る文字を、コードに直接書いた場所を見つける */
function hardcodedText(file, source, { onlyNonLatin = false } = {}) {
  if (file.startsWith('src/i18n/')) return;
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const report = (node, text) => {
    const { line } = tree.getLineAndCharacterOfPosition(node.getStart());
    errors.push(`${file}:${line + 1}: move text to src/i18n (${text.trim().slice(0, 40)})`);
  };
  const visit = (node) => {
    if (ts.isJsxText(node)) {
      if (/[\p{L}・]/u.test(node.text)) report(node, node.text);
    } else if (
      ts.isStringLiteralLike(node) ||
      ts.isTemplateHead(node) ||
      ts.isTemplateMiddleOrTemplateTail(node)
    ) {
      const parent = node.parent;
      const property =
        (ts.isJsxAttribute(parent) || ts.isPropertyAssignment(parent)) && parent.name.getText();
      // 英字以外の文字はどこにあっても文とみなす。英字は、文を渡す属性にあるときだけ調べる
      if (
        /[^\P{L}A-Za-z]|・/u.test(node.text) ||
        (!onlyNonLatin &&
          property &&
          TEXT_PROPS.test(property) &&
          /[A-Za-z]/.test(node.text) &&
          !BRAND.test(node.text))
      )
        report(node, node.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(tree);
}

/**
 * 画面のコードに見た目を直接書くと、デザインを変えるたびに全部の画面を直すことになる。
 * 文字・色・面・線・角の丸みは src/design/roles.css の役割（t- s- l-）を使う。並べ方と余白はそのまま書いてよい。
 */
const LOOK =
  /^(?:text-(?:xs|sm|base|lg|xl|\dxl|\[|muted|main|sub|accent)|font-|leading-|tracking-|bg-|rounded|border|divide-|shadow|accent-|underline|ring-)/;
function hardcodedLook(file, source) {
  // ui/ のうち、shadcn/ui から入れた基礎部品だけは除く
  const primitive = file.startsWith('src/components/ui/') && !/\/(?:index|stage)\.tsx$/.test(file);
  if (!file.endsWith('.tsx') || primitive) return;
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const visit = (node) => {
    if (ts.isImportDeclaration(node)) return;
    if (
      ts.isStringLiteralLike(node) ||
      ts.isTemplateHead(node) ||
      ts.isTemplateMiddleOrTemplateTail(node)
    ) {
      // 「sm:」などの条件を外して、クラスの本体だけを見る
      const found = node.text
        .split(/\s+/)
        .filter((name) => LOOK.test(name.replace(/^(?:[^\s[\]:]|\[[^\]]*\])*:(?=[a-z-])/, '')));
      if (found.length) {
        const { line } = tree.getLineAndCharacterOfPosition(node.getStart());
        errors.push(
          `${file}:${line + 1}: use a role from src/design/roles.css (${found.join(' ')})`,
        );
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(tree);
}

async function inspect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await inspect(path);
      continue;
    }
    if (!/\.(tsx?|css|svg)$/.test(path)) continue;
    const source = await readFile(path, 'utf8');
    const file = relative('.', path);
    if (/\.tsx?$/.test(file)) hardcodedText(file, source);
    hardcodedLook(file, source);
    if (
      file !== 'src/design/theme.ts' &&
      /#[\da-f]{3,8}\b|\b(?:rgb|hsl|oklch|oklab)\s*\(/i.test(source)
    ) {
      errors.push(`${file}: define base colors in src/design/theme.ts`);
    }
    if (
      /\b(?:bg|text|border|ring|outline|fill|stroke|divide|accent|decoration)-(?:white|black|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)\b/.test(
        source,
      )
    ) {
      errors.push(`${file}: use main, sub or accent color roles`);
    }
    if (file.endsWith('.tsx') && !file.startsWith('src/components/ui/')) {
      if (/<(?:input|select|option|textarea|button|label|details|summary)\b/.test(source)) {
        errors.push(`${file}: use shadcn/ui primitives through the shared components`);
      }
      if (/window\.(?:confirm|alert)\s*\(/.test(source)) {
        errors.push(`${file}: use the shared shadcn confirmation or alert`);
      }
      if (/<(?:svg|path)\b/.test(source)) {
        errors.push(`${file}: use Lucide icons`);
      }
    }
    if (file.startsWith('src/app/') && file.endsWith('/page.tsx')) {
      if (/\bAppShell\b|\bWarikanProvider\b|import\s.*\.css/.test(source)) {
        errors.push(`${file}: layout and theme belong to the root layout`);
      }
      if (/<(?:input|select|textarea|button)\b/.test(source)) {
        errors.push(`${file}: use the shared input and action components`);
      }
    }
  }
}
await inspect('src');

/** 画面の外（ストアの画像・iPhone アプリの設定・サーバー）でも、文は src/i18n、色は theme.ts から受け取る */
const HEX = /#[\da-f]{6}\b|#[\da-f]{3}\b/gi;
const outside = [
  'capacitor.config.ts',
  ...(await readdir('scripts')).map((name) => join('scripts', name)),
  ...(await readdir('worker')).map((name) => join('worker', name)),
].filter((path) => /\.(?:ts|mts|mjs)$/.test(path));
for (const file of outside) {
  const source = await readFile(file, 'utf8');
  hardcodedText(file, source, { onlyNonLatin: true });
  if (HEX.test(source)) errors.push(`${file}: import colors from src/design/theme.ts`);
  HEX.lastIndex = 0;
}

/** 書き出したファイルは theme.ts を読めない。色を変えたら pnpm generate:icons で作り直す */
const theme = (await readFile('src/design/theme.ts', 'utf8')).toUpperCase();
const stale = (file) => errors.push(`${file}: colors differ from theme.ts (pnpm generate:icons)`);
const icon = await readFile('public/brand-icon.svg', 'utf8');
if ((icon.match(HEX) ?? []).some((color) => !theme.includes(color.toUpperCase())))
  stale('public/brand-icon.svg');
const launch = 'ios/App/App/Base.lproj/LaunchScreen.storyboard';
const channels = (await readFile(launch, 'utf8'))
  .match(/<color key="backgroundColor" red="([^"]*)" green="([^"]*)" blue="([^"]*)"/)
  .slice(1)
  .map((value) =>
    Math.round(Number(value) * 255)
      .toString(16)
      .padStart(2, '0'),
  );
if (!theme.includes(`ACCENT: '#${channels.join('').toUpperCase()}'`)) stale(launch);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else
  console.log('Design system: shared palette, layout, page controls and translated text verified.');
