/*! Hướng dẫn "Thêm vào Màn hình chính" cho iPhone, iPad. Một tệp, không cần thư viện. Nguồn: .agents/skills/web-them-man-hinh-iphone (đừng sửa bản đã sinh, chạy scripts/dung.py).
 *  A2HS.apple / A2HS.installed          đang ở iPhone, iPad / đã mở từ biểu tượng
 *  A2HS.steps(lang)                     [{svg, text, more}] để trang tự vẽ theo kiểu của mình
 *  A2HS.open({lang, icon, name})        bảng hướng dẫn có sẵn giao diện
 *  A2HS.banner({lang, icon, name})      thanh mời nhỏ ở đáy, tự ẩn khi đã cài, đóng thì 14 ngày sau mới hiện lại
 *  Cả hai chỉ nên gọi ở đúng trang muốn thành ứng dụng: iPhone lấy địa chỉ trang đang mở làm trang khởi động. */
window.A2HS = (() => {
  const FULL = {"en":{"install_button":"Add to Home Screen","install_info":"Opens full screen like an app, even without internet.","install_share":"Tap the Share button.","install_add":"Scroll down and tap “%1$s”.","install_done":"Tap “%1$s”. The icon appears on your Home Screen.","install_other":"Open the browser menu and choose “Install app” or “Add to Home screen”.","install_safari":"Open this page in Safari first.","ios_26":"Tap ••• in the Safari bar.","ios_27":"Tap the page menu button in the Safari bar.","ios_skip":"If you already see the Share button in the bar, tap it and go to step 3.","ios_tap":"Tap “%1$s”.","ios_keep":"Keep “%1$s” turned on.","ios_share_label":"Share","ios_home_label":"Add to Home Screen","ios_web_label":"Open as Web App","ios_add_label":"Add"},"vi":{"install_button":"Thêm vào màn hình chính","install_info":"Mở toàn màn hình như một ứng dụng, kể cả khi không có mạng.","install_share":"Chạm nút Chia sẻ.","install_add":"Cuộn xuống, chạm “%1$s”.","install_done":"Chạm “%1$s”. Biểu tượng sẽ hiện trên màn hình chính.","install_other":"Mở menu của trình duyệt, chọn “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”.","install_safari":"Hãy mở trang này bằng Safari trước.","ios_26":"Chạm nút ••• trên thanh Safari.","ios_27":"Chạm nút menu trang (ba gạch) trên thanh Safari.","ios_skip":"Nếu thấy sẵn nút Chia sẻ trên thanh thì chạm luôn nút đó rồi sang bước 3.","ios_tap":"Chạm “%1$s”.","ios_keep":"Để bật mục “%1$s”.","ios_share_label":"Chia sẻ","ios_home_label":"Thêm vào Màn hình chính","ios_web_label":"Mở dưới dạng ứng dụng web","ios_add_label":"Thêm"}}, SHORT = {}, NEWEST = 27, agent = navigator.userAgent;
  const apple = /iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1);
  const installed = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true;
  // Trình duyệt trong ứng dụng khác và trình duyệt không phải Safari: menu mỗi nơi một kiểu, nên đưa về Safari trước.
  const other = a => /CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|DuckDuckGo|GSA\/|FBAN|FBAV|FB_IAB|Instagram|Zalo|Line\/|MicroMessenger|TikTok|musical_ly|BytedanceWebview|Snapchat|Twitter|Telegram|Pinterest/.test(a);
  // Từ iOS 26 số đời trong "iPhone OS" đứng yên ở 18, phải đọc "Version/". Không nhận ra thì coi như đời mới nhất.
  const version = a => { const v = other(a) ? 0 : +(a.match(/Version\/(\d+)/)?.[1] || 0), s = +(a.match(/OS (\d+)_/)?.[1] || 0); return v || (s && s < 18 ? s : NEWEST); };
  const P = {
    share: 'M12 2 7.6 6.4 9 7.8l2-2V15h2V5.8l2 2 1.4-1.4zM6 9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-2.5v2H18v9H6v-9h2.5V9z',
    more: 'M6 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', menu: 'M3 5h18v2.2H3zm0 5.9h18v2.2H3zM3 17h12v2.2H3z',
    toggle: 'M17 6H7a6 6 0 0 0 0 12h10a6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8z', check: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 15-5-5 1.4-1.400L10 14.200l7.6-7.600L19 8z',
    add: 'M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H5V5h14zm-8-3h2v-3h3v-2h-3V8h-2v3H8v2h3z',
    safari: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm5 3-6.500 3.500L7 17l6.500-3.500zm-5 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2z' };
  const svg = (...names) => names.map(n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${P[n]}"/></svg>`).join('');
  /** Mã ngôn ngữ của trang hoặc của máy -> [bộ lời, có đủ lời không]. Không có thì tiếng Anh. */
  function find(lang) {
    for (let l of [lang, ...(lang ? [] : navigator.languages || [navigator.language])]) {
      if (!l) continue; l = String(l).replace('_', '-'); const a = l.toLowerCase().split('-'), alias = {in: 'id', tl: 'fil', iw: 'he', no: 'nb', nn: 'nb'}[a[0]] || a[0];
      const c = alias === 'zh' ? (/hant|tw|hk|mo/.test(l.toLowerCase()) ? 'zh-TW' : 'zh-CN') : alias === 'pt' && a[1] === 'br' ? 'pt-BR' : alias === 'sr' && a[1] === 'latn' ? 'sr-Latn' : alias;
      if (FULL[c]) return [c, FULL[c], true]; if (SHORT[c]) return [c, SHORT[c], false];
    }
    return ['en', FULL.en, true];
  }
  const f = (s, v) => s.replace('%1$s', v);
  const title = lang => { const [, w, all] = find(lang); return all ? w.install_button : w[0]; };
  function steps(lang, a = agent) {
    const [, w, all] = find(lang), v = version(a), out = [], up = v === 26 ? 'more' : 'menu', host = location.host || location.pathname.split('/').pop();
    if (all) {
      if (other(a)) out.push({svg: svg('safari'), text: w.install_safari, more: host});
      if (v < 26) out.push({svg: svg('share'), text: w.install_share});
      else out.push({svg: svg(up), text: v === 26 ? w.ios_26 : w.ios_27, more: other(a) ? w.ios_skip.replace('3', '4') : w.ios_skip}, {svg: svg('share'), text: f(w.ios_tap, w.ios_share_label)});
      out.push({svg: svg('add'), text: f(w.install_add, w.ios_home_label)}); if (v >= 26) out.push({svg: svg('toggle'), text: f(w.ios_keep, w.ios_web_label)}); out.push({svg: svg('check'), text: f(w.install_done, w.ios_add_label)});
    } else {   // Ngôn ngữ mới có lời ngắn: phần khác nhau giữa các đời iOS chỉ bằng hình.
      if (other(a)) out.push({svg: svg('safari'), text: 'Safari', more: host});
      out.push({svg: v < 26 ? svg('share') : svg(up, 'share'), text: w[1]}, {svg: svg('add'), text: w[2]}, {svg: svg('check'), text: w[3]});
    }
    return out;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
  const CSS = `:host{all:initial}*{box-sizing:border-box;margin:0}.v{position:fixed;inset:0;z-index:2147483000;background:#0b1230a6;display:grid;place-items:end center;font:16px/1.4 system-ui,-apple-system,sans-serif}
.s{width:min(100%,460px);max-height:92vh;overflow:auto;background:#fff;color:#1c2340;border-radius:26px 26px 0 0;padding:20px 20px calc(20px + env(safe-area-inset-bottom));animation:u .28s cubic-bezier(.2,1.2,.4,1)}@keyframes u{from{transform:translateY(60%)}}@media(prefers-reduced-motion:reduce){.s,.b{animation:none!important}}
.h{display:flex;gap:14px;align-items:center;margin-bottom:14px}.h img{width:58px;height:58px;border-radius:14px}.h b{font-size:19px;display:block}.h p{color:#5a6384;font-size:14px}.x{margin-inline-start:auto;flex:none;width:44px;height:44px;border:0;border-radius:50%;background:#eef1fa;color:#1c2340;font-size:20px;cursor:pointer}
ol{list-style:none;padding:0;display:grid;gap:8px;counter-reset:n}li::before{counter-increment:n;content:counter(n);flex:none;width:1.2em;text-align:center;font-weight:700;color:#5a6384}.x:focus{outline:2px solid #0a7aff66}li{display:flex;gap:12px;align-items:center;background:#f3f5fc;border-radius:16px;padding:10px 12px}.i{flex:none;display:flex;gap:4px;color:#0a7aff;background:#fff;border-radius:11px;padding:8px}.i svg{width:26px;height:26px}li small{display:block;color:#5a6384;font-size:13px;margin-top:2px}
.b{position:fixed;z-index:2147482000;inset-inline:12px;bottom:calc(12px + env(safe-area-inset-bottom));display:flex;gap:12px;align-items:center;background:#fff;color:#1c2340;border-radius:18px;padding:10px 12px;box-shadow:0 10px 34px #0b123055;font:600 15px/1.3 system-ui,-apple-system,sans-serif;animation:u .3s;max-width:480px;margin:auto}.b img{width:42px;height:42px;border-radius:10px}.b button.g{flex:1;min-height:44px;border:0;border-radius:12px;background:#0a7aff;color:#fff;font:inherit;padding:8px 12px;cursor:pointer}
@media(prefers-color-scheme:dark){.s,.b{background:#1d2338;color:#f2f4ff}li{background:#2a3150}.i{background:#1d2338;color:#6db3ff}.x{background:#2a3150;color:#f2f4ff}.h p,li small{color:#aeb7d8}}`;
  function mount(lang, html) { const box = document.createElement('div'), r = box.attachShadow({mode: 'open'}), c = find(lang)[0]; r.innerHTML = `<style>${CSS}</style><div lang="${c}" dir="${/^(ar|ur|he|fa)$/.test(c) ? 'rtl' : 'ltr'}">${html}</div>`; document.body.append(box); return [box, r]; }
  function open({lang, icon = 'icon-192.png', name = document.title, onclose} = {}) {
    const [, w, all] = find(lang), [box, r] = mount(lang, `<div class="v"><div class="s" role="dialog" aria-modal="true" aria-label="${esc(title(lang))}"><div class="h"><img src="${esc(icon)}" alt=""><div><b>${esc(title(lang))}</b><p>${esc(all ? w.install_info : name)}</p></div><button class="x" aria-label="✕">✕</button></div><ol>${steps(lang).map(s => `<li><span class="i">${s.svg}</span><div>${esc(s.text)}${s.more ? `<small>${esc(s.more)}</small>` : ''}</div></li>`).join('')}</ol></div></div>`);
    const back = document.activeElement, close = () => { box.remove(); removeEventListener('keydown', key); back?.focus?.(); onclose?.(); }, key = e => { if (e.key === 'Escape') close(); };
    r.querySelector('.x').onclick = close; r.querySelector('.v').onclick = e => { if (e.target.classList.contains('v')) close(); }; addEventListener('keydown', key); r.querySelector('.x').focus({preventScroll: true}); return close;
  }
  function banner(o = {}) {
    let until = 0; try { until = +localStorage.getItem('a2hs_until') || 0; } catch {}
    if (!apple || installed || Date.now() < until) return null;
    const [box, r] = mount(o.lang, `<div class="b" role="region"><img src="${esc(o.icon || 'icon-192.png')}" alt=""><button class="g">${esc(title(o.lang))}</button><button class="x" aria-label="✕">✕</button></div>`);
    const later = () => { box.remove(); try { localStorage.setItem('a2hs_until', Date.now() + (o.days || 14) * 864e5); } catch {} };
    r.querySelector('.g').onclick = () => { later(); open(o); }; r.querySelector('.x').onclick = later; return later;
  }
  return {apple, installed, other: other(agent), version: version(agent), title, steps, open, banner};
})();
