/**
 * 新しい版への切り替わりの途中に開くと、画面の部品（/_next/static）を1つだけ受け取れないことがある。
 * 「見つからない」という返事にも1年の保存期間が付くため、再読み込みしても画面が動かないままになる。
 * 受け取れなかった部品を取り直し、画面を開き直す。記録には触れない。
 * 画面の部品より先に動かす必要があるので、HTML に直接書く。
 * - 開き終わった後に失敗したときは、入力の途中かもしれないので、取り直すだけにする
 * - 直らないときに繰り返さないよう、開き直すのはタブごとに3回まで
 */
export const missingFileScript = `(function () {
  var waiting = 0;
  function fetchAgain(url, left, done) {
    fetch(url, { cache: 'reload' }).then(
      function (response) { return response.ok; },
      function () { return false; }
    ).then(function (found) {
      if (found || left <= 1) done();
      else setTimeout(function () { fetchAgain(url, left - 1, done); }, 1000);
    });
  }
  addEventListener('error', function (event) {
    var url = event.target && event.target.tagName === 'SCRIPT' && event.target.src;
    if (!url || url.indexOf(location.origin + '/_next/static/') !== 0) return;
    var opening = document.readyState !== 'complete';
    waiting++;
    fetchAgain(url, 3, function () {
      waiting--;
      if (!opening || waiting) return;
      try {
        var times = Number(sessionStorage.getItem('warica-missing-file'));
        if (times >= 3) return;
        sessionStorage.setItem('warica-missing-file', String(times + 1));
        location.reload();
      } catch (error) {}
    });
  }, true);
})();`;
