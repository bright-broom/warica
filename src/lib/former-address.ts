import { site } from '@/config/site';

/**
 * 前の URL か、暗号化していない http で開いた人を、いまの URL の同じページへ送る。画面が出る前に動かすため、HTML に直接書く。
 * 記録は開いた URL ごとに端末に残り、別の URL からは読めない。
 * http のままだと、途中の通信を書き換えられ、みんなで記録の暗号化も使えない。一度 https で開けば、
 * 次からはブラウザが自動で https にする（Strict-Transport-Security）。
 * 開いた URL に記録がある人と、インストールして使っている人は送らない。
 * 保存の項目は warica- か warican- で始まる。言語の選択だけなら、記録がないものとして扱う。
 */
export const formerAddressScript = `(function () {
  try {
    var plain = location.protocol === 'http:' && location.hostname === '${new URL(site.origin).hostname}';
    if (!plain && location.hostname !== '${site.formerHost}') return;
    if (navigator.standalone || matchMedia('(display-mode: standalone)').matches) return;
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i);
      if (key.indexOf('warica') === 0 && key !== 'warica-locale') return;
    }
    location.replace('${site.origin}' + location.pathname + location.search + location.hash);
  } catch (error) {}
})();`;
