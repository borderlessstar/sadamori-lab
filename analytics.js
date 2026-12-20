/*
 * 貞盛対話研究所 アクセス解析（Google アナリティクス 4 ＋ Microsoft Clarity）
 * 画面には何も表示しません（ポップアップなし）。
 * IDを変えるときは、下の2行だけを書き換えてください。
 */
var GA4_ID = 'G-J12MNK5N3F';      // Google アナリティクスの測定ID（G- で始まる）
var CLARITY_ID = 'zw26d404a4';    // Microsoft Clarity のプロジェクトID

(function () {
  /* --- 自分の端末を計測しない設定 ---
   * https://sadamori-lab.com/?bs_me=1 を一度開くと、その端末・ブラウザでは計測しない
   * https://sadamori-lab.com/?bs_me=0 を開くと元に戻る */
  var KEY = 'bs_notrack';
  var notrack = false;
  try {
    var q = new URLSearchParams(location.search).get('bs_me');
    if (q === '1') localStorage.setItem(KEY, '1');
    if (q === '0') localStorage.removeItem(KEY);
    notrack = localStorage.getItem(KEY) === '1';
    if (q === '1' || q === '0') {
      var msg = q === '1' ? 'この端末は計測しない設定になりました' : 'この端末の計測を再開しました';
      var show = function () {
        var d = document.createElement('div');
        d.textContent = msg;
        d.setAttribute('role', 'status');
        d.setAttribute('style', 'position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:99999;width:max-content;max-width:90vw;background:#842d38;color:#fff;padding:12px 18px;border-radius:999px;font-size:14px;box-shadow:0 4px 16px rgba(0,0,0,.2)');
        document.body.appendChild(d);
        setTimeout(function () { d.remove(); }, 4000);
      };
      if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
      history.replaceState(null, '', location.pathname + location.hash);
    }
  } catch (e) {}
  if (notrack) return;

  /* 公開サイト以外（手元での確認など）では計測しない */
  if (!/(^|\.)sadamori-lab\.com$/.test(location.hostname)) return;

  /* --- Google アナリティクス 4 --- */
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID);

  /* --- Microsoft Clarity（ヒートマップ・操作の録画） --- */
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', CLARITY_ID);

  /* --- ボタンのクリック計測 --- */
  function send(name, text) {
    window.gtag('event', name, { link_text: text, transport_type: 'beacon' });
    window.clarity('event', name);
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var text = (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40);

    if (href.indexOf('docs.google.com/forms') !== -1) {
      send('form_click', text);      // 「〇〇の相談内容を入力する」→ Googleフォーム
    } else if (/^contact\.html/.test(href)) {
      send('cta_click', text);       // 「初回無料面談」など、面談ページへ移動するボタン
    } else if (href.indexOf('mailto:') === 0) {
      send('mail_click', 'メール');  // メールアドレス
    }
  }, true);
})();
