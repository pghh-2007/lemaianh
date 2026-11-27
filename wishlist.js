/* =========================================================
   WISHLIST — embe tự viết 5 điều ước, anh dành cả đời để làm

   Luồng: đọc lá thư → embe gõ 5 điều ước → bấm lưu →
          5 điều ước hiện thành 5 thẻ + lời hứa của anh.

   LƯU Ở ĐÂU?
   • Mặc định: lưu trong trình duyệt của embe (localStorage). Mở lại trang vẫn còn.
     Nhưng anh sẽ KHÔNG tự thấy được (web tĩnh không có máy chủ).
   • Muốn anh cũng đọc được trên máy anh: điền CFG.cloudUrl (xem hướng dẫn ở cuối chat).
     Khi đó dữ liệu được ghi lên một "kho" online và web tự đọc lại khi mở.
   • Dự phòng: nút "Chép để gửi cho anh" (khi chưa có cloudUrl).

   TIẾN ĐỘ (do anh cập nhật): sửa mảng PROGRESS bên dưới, phần tử số i ứng với
   điều ước thứ i của embe.  Xong hẳn → status: 'done' + doneDate.
   Mỗi lần làm được một chút → thêm 1 dòng vào log.
   ========================================================= */
(() => {
  'use strict';

  /* =======================================================
     CẤU HÌNH — sửa ở đây
  ======================================================= */
  const CFG = {
    startDate: '2026-11-24',            // ngày bắt đầu hành trình (YYYY-MM-DD)
    cloudUrl: 'https://jsonblob.com/api/jsonBlob/01a21ce8-1c38-71d9-af3b-c7a4413239e7',                       // ví dụ: 'https://TEN-DU-AN-default-rtdb.firebaseio.com/wishlist.json'
        couplePhoto: 'Img/us.jpg',          // ảnh tròn ở phần lời hứa ('' = không hiện)
    bulbImg: 'Img/iight.jpg',           // bóng đèn nhỏ ở góc lá thư ('' = không hiện)
    stamp: 'pufferfish.png',            // con dấu cá nóc ở cuối lời hứa ('' = không hiện)
    storeKey: 'guiem-wishlist-data-v2',
    draftKey: 'guiem-wishlist-draft-v2',
    maxLen: 220,                        // tối đa số ký tự cho mỗi điều ước
    count: 5,

    chip: '✦ MAKES DREAM COME TRUE ✦',
    h1: 'WISHLIST',
    sub: '"If not today, it will be one day .."'
  };

  const LETTER = {
    title: 'Hãy chú ý đến tuii 💌',
    paras: [
      'Cái này được tạo ra để cho em bé gửi gắm lại <b>những mong ước</b> mà em bé mún ở mối quan hệ này..',
      'Mong ước này <b>khong nhất thiết</b> sẽ được hoàn thành ngay sau khi em bé viết lên đâyy, mà có thể để sau này cùng thực hiện nha..',
      'Ngày nào mà anh với em bé còn yêu nhau thì ngày đó tờ wishlist này sẽ <b>vẫn còn tác dụng</b> nhaa',
      'Khi nào em bé viết xong thì hãy bấm nút "Lưu" rùi lưu ảnh đó gửi qua cho anh nha',
      'Yeuu em bé húii ♡'
    ],
    sign: 'anh'
  };

  /* Tiến độ của từng điều ước (do anh cập nhật). Phần tử i ↔ điều ước thứ i+1.
     status: 'doing' | 'done'     log: [{ date: 'YYYY-MM-DD', text: '...' }] (mới nhất ở CUỐI) */
  const PROGRESS = [
    { status: 'doing', doneDate: '', log: [{ date: '2026-11-24', text: 'Embe viết ra điều ước này rồi. Anh bắt đầu thôi nè ♡' }] },
    { status: 'doing', doneDate: '', log: [] },
    { status: 'doing', doneDate: '', log: [] },
    { status: 'doing', doneDate: '', log: [] },
    { status: 'doing', doneDate: '', log: [] }
  ];

  const VOW = {
    title: 'Lời hứa của anh',
    paras: [
      'Anh không hứa sẽ làm xong trong một năm hay mười năm.',
      'Anh hứa là <b>sẽ làm cả đời</b>. Có hôm anh làm chưa tốt, nhưng anh sẽ không bỏ cuộc giữa chừng, từng chút một, cho tới khi cả 5 điều của embe đều thành thật.',
      'Còn khi xong rồi thì embe viết thêm 5 điều mới nữa nha =))'
    ],
    sign: 'anh ♡'
  };

  const ORDINALS = ['nhất', 'hai', 'ba', 'tư', 'năm'];
  const PLACEHOLDERS = [
    'Điều ước thứ nhất của embe là…',
    'Điều ước thứ hai của embe là…',
    'Điều ước thứ ba của embe là…',
    'Điều ước thứ tư của embe là…',
    'Điều ước thứ năm của embe là…'
  ];
  const CARD_COLORS = ['#ffb8ce', '#7ce0ea', '#ffec99', '#bbf7d0', '#ddd6fe'];

  /* =======================================================
     KHỞI TẠO
  ======================================================= */
  const root = document.getElementById('wlRoot');
  if (!root) return;

  const $ = (id) => document.getElementById(id);
  const els = {
    chip: $('wlChip'), h1: $('wlH1'), sub: $('wlSub'),
    letter: $('wlLetter'), progress: $('wlProgress'),
    list: $('wlList'), vow: $('wlVow'), burst: $('wlBurst')
  };

  const N = CFG.count;

  /* chế độ của anh: bật cách mở trang kèm ?owner=MẬT-KHẨU (để đánh dấu "đã thành thật" + ghi nhật ký) */
  /* ai mở trang cũng tự bấm được “đã hoàn thành” và ghi nhật ký (không cần mật khẩu) */
  const OWNER = true;

  const todayIso = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const reduceMotion = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function fmtDate(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    return m ? `${m[3]}.${m[2]}.${m[1]}` : (s || '');
  }

  function daysSince(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    if (!m) return 0;
    const start = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.max(0, Math.round((today - start) / 86400000));
  }

  /* ---------- lưu / đọc dữ liệu ---------- */
  let data = null;        // { wishes: [5 chuỗi], savedAt }  hoặc null nếu chưa viết
  let editing = false;    // đang ở form nhập?
  const openCards = new Set();

  /* tiến độ của điều ước i: ưu tiên bản lưu trong dữ liệu (anh bấm trên web), sau đó tới mảng PROGRESS */
  const prog = (i) => (data && data.progress && data.progress[i]) || PROGRESS[i] || { status: 'doing', doneDate: '', log: [] };
  const isDone = (i) => prog(i).status === 'done';

  const validData = (d) => !!d && Array.isArray(d.wishes) && d.wishes.length >= N &&
    d.wishes.slice(0, N).every((x) => typeof x === 'string' && x.trim());

  function readLocal() {
    try {
      const d = JSON.parse(localStorage.getItem(CFG.storeKey) || 'null');
      return validData(d) ? d : null;
    } catch (e) { return null; }
  }

  function writeLocal(d) {
    try { localStorage.setItem(CFG.storeKey, JSON.stringify(d)); } catch (e) {}
  }

  function readDraft() {
    try {
      const d = JSON.parse(localStorage.getItem(CFG.draftKey) || 'null');
      return Array.isArray(d) ? d : null;
    } catch (e) { return null; }
  }

  function writeDraft(arr) {
    try { localStorage.setItem(CFG.draftKey, JSON.stringify(arr)); } catch (e) {}
  }

  function clearDraft() {
    try { localStorage.removeItem(CFG.draftKey); } catch (e) {}
  }

  async function cloudLoad() {
    if (!CFG.cloudUrl) return null;
    try {
      const r = await fetch(CFG.cloudUrl, { cache: 'no-store' });
      if (!r.ok) return null;
      const d = await r.json();
      return validData(d) ? d : null;
    } catch (e) { return null; }
  }

  async function cloudSave(d) {
    if (!CFG.cloudUrl) return 'local';
    try {
      const r = await fetch(CFG.cloudUrl, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(d)
      });
      return r.ok ? 'cloud' : 'local';
    } catch (e) { return 'local'; }
  }

  /* =======================================================
     DỰNG GIAO DIỆN
  ======================================================= */
  function renderHero() {
    els.chip.textContent = CFG.chip;
    els.h1.textContent = CFG.h1;
    els.sub.textContent = CFG.sub;
  }

  function renderLetter() {
    const bulb = CFG.bulbImg
      ? `<img class="wl-bulb" src="${CFG.bulbImg}" alt="" draggable="false" onerror="this.remove()">`
      : '';

    els.letter.innerHTML = `
      <span class="wl-washi" aria-hidden="true"></span>
      ${bulb}
      <h2 class="wl-letter-title" id="wlLetterTitle">${LETTER.title}</h2>
      ${LETTER.paras.map((p) => `<p>${p}</p>`).join('')}
      <p class="wl-sign">${LETTER.sign}</p>`;
  }

  /* ---------- FORM NHẬP 5 ĐIỀU ƯỚC ---------- */
  function renderForm() {
    const draft = readDraft() || [];
    const base = data ? data.wishes : [];

    const fields = Array.from({ length: N }, (_, i) => {
      const val = draft[i] != null ? draft[i] : (base[i] || '');
      const color = CARD_COLORS[i % CARD_COLORS.length];

      return `
        <label class="wl-field" style="--c:${color}">
          <span class="wl-tape" aria-hidden="true"></span>
          <span class="wl-field-top">
            <span class="wl-badge">${i + 1}</span>
            <small>Điều ước thứ ${ORDINALS[i]}</small>
            <em class="wl-count" data-count="${i}">${val.length}/${CFG.maxLen}</em>
          </span>
          <textarea class="wl-input" data-i="${i}" rows="2" maxlength="${CFG.maxLen}"
            placeholder="${PLACEHOLDERS[i]}" aria-label="Điều ước thứ ${ORDINALS[i]}">${esc(val)}</textarea>
        </label>`;
    }).join('');

    els.list.className = 'wl-list is-form';
    els.list.innerHTML = `
      <p class="wl-form-hint">Gõ vào 5 ô dưới đây, đủ 5 điều rồi mới bấm lưu được nha ↓</p>
      ${fields}
      <div class="wl-form-actions">
        <p class="wl-form-msg" id="wlFormMsg" role="status"></p>
        <button type="button" class="wl-save" id="wlSave">
          <span id="wlSaveLabel">Lưu 5 điều ước ♡</span>
        </button>
        ${data ? '<button type="button" class="wl-linkbtn" id="wlCancel">Thôi, giữ như cũ</button>' : ''}
        <p class="wl-form-note">Lưu xong anh sẽ giữ lại và bắt đầu thực hiện liền đó ♡</p>
      </div>`;

    els.progress.hidden = true;
    els.vow.hidden = true;
    updateSaveState();
  }

  /* Nút lưu KHÔNG bao giờ bị khóa. Thiếu ô nào thì báo ô đó khi bấm. */
  function updateSaveState() {
    const inputs = [...els.list.querySelectorAll('.wl-input')];
    const empty = inputs.filter((t) => !t.value.trim()).length;
    const msg = $('wlFormMsg');

    inputs.forEach((t) => {
      if (t.value.trim()) t.closest('.wl-field').classList.remove('is-missing');
    });

    if (msg) {
      msg.textContent = empty === 0 ? 'Đủ 5 điều rồi nè, bấm lưu thôi ♡' : `Còn ${empty} điều nữa thôi nha`;
      msg.classList.toggle('is-ok', empty === 0);
    }
  }

  /* ---------- 5 THẺ SAU KHI ĐÃ LƯU ---------- */
  function cardHtml(text, i) {
    const p = prog(i);
    const color = CARD_COLORS[i % CARD_COLORS.length];
    const done = p.status === 'done';

    const log = (p.log && p.log.length)
      ? `<ul class="wl-log">${p.log.map((l, k) =>
          `<li><time>${fmtDate(l.date)}</time><span>${esc(l.text)}</span><button type="button" class="wl-logdel" data-act="del-log" data-i="${i}" data-k="${k}" title="Xóa dòng này" aria-label="Xóa dòng này">✕</button></li>`).join('')}</ul>`
      : `<p class="wl-log-empty">Umm .. em bé có tâm sự hay góp ý gi về mỗi điều ước thì cứ viết vào đâyy nhaa</p>`;

    const status = done
      ? `<span class="wl-status is-done">✓ ĐÃ THÀNH THẬT${p.doneDate ? ' · ' + fmtDate(p.doneDate) : ''}</span>`
      : `<span class="wl-status"><span class="wl-inf" aria-hidden="true">∞</span>với tui đồng hành là lời tỏ tình chân thành và dài hạn nhất lunn</span>`;

    const owner = OWNER ? `
      <div class="wl-owner">
        <button type="button" class="wl-obtn${done ? ' is-undo' : ''}" data-act="toggle-done" data-i="${i}">
          ${done ? '↺ Bỏ đánh dấu' : '★ Đánh dấu ĐÃ HOÀN THÀNH'}
        </button>
        <form class="wl-ologform" data-i="${i}">
          <input class="wl-oinput" type="text" maxlength="160" placeholder="Ghi lại một chút về điều ước này…" aria-label="Nhật ký mới">
          <button type="submit" class="wl-obtn">Thêm nhật ký</button>
        </form>
      </div>` : '';

    return `
      <article class="wl-card${done ? ' is-done' : ''}${openCards.has(i) ? ' is-open' : ''}" data-i="${i}" style="--c:${color}">
        <span class="wl-tape" aria-hidden="true"></span>
        <button type="button" class="wl-head" aria-expanded="${openCards.has(i)}" aria-controls="wlBody${i}">
          <span class="wl-badge">${done ? '★' : i + 1}</span>
          <span class="wl-head-txt">
            <small>Điều ước thứ ${ORDINALS[i]}</small>
            <b class="wl-wtitle">${esc(text)}</b>
          </span>
          <span class="wl-chev" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </button>
        <div class="wl-body" id="wlBody${i}">
          <div class="wl-body-clip">
            <div class="wl-body-in">
              ${status}
              <h3 class="wl-log-h">Nhật ký thực hiện</h3>
              ${log}
              ${owner}
            </div>
          </div>
        </div>
        ${done ? '<span class="wl-stamp" aria-hidden="true">ĐÃ THÀNH THẬT</span>' : ''}
      </article>`;
  }

  /* 5 ngôi sao ↔ 5 điều ước: điều nào xong thì ngôi sao đó tự sáng.
     Bấm vào sao để nhảy tới đúng điều ước đó. */
  function renderProgress(justLit) {
    const done = Array.from({ length: N }, (_, i) => isDone(i)).filter(Boolean).length;
    const days = daysSince(CFG.startDate);
    const stars = Array.from({ length: N }, (_, i) => {
      const on = isDone(i);
      return `<button type="button" class="wl-pstar${on ? ' is-on' : ''}${justLit === i ? ' is-pop' : ''}" data-star="${i}"
        style="--c:${CARD_COLORS[i % CARD_COLORS.length]}"
        aria-label="Điều ước thứ ${ORDINALS[i]}: ${on ? 'đã thành thật' : 'đang thực hiện'}"><span>★</span><i>${i + 1}</i></button>`;
    }).join('');

    const when = days === 0
      ? `Anh bắt đầu từ hôm nay (${fmtDate(CFG.startDate)})`
      : `Anh đã bắt đầu được <b>${days} ngày</b> (từ ${fmtDate(CFG.startDate)})`;

    els.progress.hidden = false;
    els.progress.innerHTML = `
      <div class="wl-pstars">${stars}</div>
      <div class="wl-ptext">
        <b>Đã thành thật: ${done} / ${N}</b>
        <span>${when}, còn cả đời phía trước ♡</span>
      </div>`;
  }

  function renderVow() {
    const photo = CFG.couplePhoto
      ? `<img class="wl-vow-photo" src="${CFG.couplePhoto}" alt="" draggable="false" onerror="this.remove()">`
      : '';
    const stamp = CFG.stamp
      ? `<img class="wl-vow-stamp" src="${CFG.stamp}" alt="" draggable="false" onerror="this.remove()">`
      : '';

    els.vow.hidden = false;
    els.vow.innerHTML = `
      <span class="wl-washi wl-washi-b" aria-hidden="true"></span>
      <div class="wl-vow-open">
        ${photo}
        <h2>${VOW.title}</h2>
        ${VOW.paras.map((p) => `<p>${p}</p>`).join('')}
        <div class="wl-vow-foot">
          <div>
            <p class="wl-sign">${VOW.sign}</p>
            <time>${fmtDate(CFG.startDate)}</time>
          </div>
          ${stamp}
        </div>
      </div>`;
  }

  function renderView() {
    els.list.className = 'wl-list';
    els.list.innerHTML =
      data.wishes.slice(0, N).map(cardHtml).join('') +
      `<div class="wl-view-actions">
         <button type="button" class="wl-imgbtn" id="wlImg">📷 Lưu 5 điều ước thành ảnh</button>
         <button type="button" class="wl-linkbtn" id="wlEdit">✎ Sửa lại 5 điều ước</button>
         ${CFG.cloudUrl ? '' : '<button type="button" class="wl-linkbtn" id="wlCopy">Chép để gửi cho anh</button>'}
       </div>`;

    renderProgress();
    renderVow();
  }

  function render(justLit) {
    if (editing || !data) renderForm();
    else { renderView(); if (justLit != null) renderProgress(justLit); }
  }

  /* =======================================================
     HIỆU ỨNG: tim / sao bay
  ======================================================= */
  const GLYPHS = ['♡', '✦', '★', '♥', '✿'];
  const COLORS = ['#ff7ea5', '#4cc9d8', '#f5b700', '#9b87f5', '#5fc77b'];

  function burstAt(x, y, count) {
    if (reduceMotion) return;

    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      const ang = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 120;

      s.className = 'wl-spark';
      s.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      s.style.left = `${x}px`;
      s.style.top = `${y}px`;
      s.style.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      s.style.fontSize = `${14 + Math.random() * 16}px`;
      s.style.setProperty('--dx', `${Math.round(Math.cos(ang) * dist)}px`);
      s.style.setProperty('--dy', `${Math.round(Math.sin(ang) * dist - 30)}px`);
      s.style.setProperty('--rot', `${Math.round(Math.random() * 120 - 60)}deg`);
      s.addEventListener('animationend', () => s.remove());
      els.burst.appendChild(s);
    }
  }

  function burstFrom(el, count) {
    const r = el.getBoundingClientRect();
    burstAt(r.left + r.width / 2, r.top + r.height / 2, count);
  }

  /* =======================================================
     SỰ KIỆN
  ======================================================= */
  function collect() {
    return [...els.list.querySelectorAll('.wl-input')].map((t) => t.value.trim());
  }

  els.list.addEventListener('input', (e) => {
    const t = e.target.closest('.wl-input');
    if (!t) return;

    const c = els.list.querySelector(`[data-count="${t.dataset.i}"]`);
    if (c) c.textContent = `${t.value.length}/${CFG.maxLen}`;

    t.style.height = 'auto';
    t.style.height = `${Math.min(t.scrollHeight, 220)}px`;

    writeDraft([...els.list.querySelectorAll('.wl-input')].map((x) => x.value));
    updateSaveState();
  });

  async function save() {
    const wishes = collect();
    const firstEmpty = wishes.findIndex((w) => !w);

    if (wishes.length !== N || firstEmpty >= 0) {
      const fields = [...els.list.querySelectorAll('.wl-field')];

      fields.forEach((f, i) => f.classList.toggle('is-missing', !wishes[i]));

      const t = els.list.querySelectorAll('.wl-input')[Math.max(0, firstEmpty)];
      const msg = $('wlFormMsg');

      if (msg) {
        msg.textContent = `Điều ước thứ ${ORDINALS[Math.max(0, firstEmpty)]} còn trống nè, embe viết thêm nha ♡`;
        msg.classList.remove('is-ok');
      }

      if (t) {
        t.focus({ preventScroll: true });
        t.closest('.wl-field').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      }

      return;
    }

    const btn = $('wlSave');
    const label = $('wlSaveLabel');

    btn.disabled = true;
    label.textContent = 'Đang lưu…';

    const next = { wishes, savedAt: new Date().toISOString() };
    if (data && data.progress) next.progress = data.progress;

    writeLocal(next);
    const where = await cloudSave(next);

    data = next;
    editing = false;
    clearDraft();
    openCards.clear();
    render();

    els.progress.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    setTimeout(() => burstFrom(els.progress, 24), 350);

    if (CFG.cloudUrl && where !== 'cloud') {
      /* không lưu được lên kho online: vẫn còn bản trong máy, nhắc nhẹ */
      const note = document.createElement('p');
      note.className = 'wl-toast';
      note.textContent = 'Đã lưu trong máy này rồi nha ♡ (chưa gửi được lên mạng, embe thử lưu lại sau nhé)';
      els.progress.after(note);
      setTimeout(() => note.remove(), 6000);
    }
  }

  async function copyForHim() {
    const text = 'Wishlist của embe:\n' +
      data.wishes.slice(0, N).map((w, i) => `${i + 1}. ${w}`).join('\n') + '\n♡';

    try {
      if (navigator.share) { await navigator.share({ text }); return; }
    } catch (e) { return; }

    try {
      await navigator.clipboard.writeText(text);
      flashBtn($('wlCopy'), 'Đã chép! Dán gửi cho anh nha ♡');
    } catch (e) {
      window.prompt('Chép đoạn này gửi cho anh nha:', text);
    }
  }

  function flashBtn(btn, msg) {
    if (!btn) return;
    const old = btn.textContent;
    btn.textContent = msg;
    setTimeout(() => { if (btn.isConnected) btn.textContent = old; }, 2400);
  }

  root.addEventListener('click', (e) => {
    if (e.target.closest('#wlSave')) { save(); return; }

    if (e.target.closest('#wlImg')) { saveAsImage(e.target.closest('#wlImg')); return; }

    const star = e.target.closest('.wl-pstar');
    if (star) {
      const i = Number(star.dataset.star);
      const card = els.list.querySelector(`.wl-card[data-i="${i}"]`);

      if (card) {
        openCards.add(i);
        card.classList.add('is-open');
        card.querySelector('.wl-head').setAttribute('aria-expanded', 'true');
        card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        burstFrom(star, 6);
      }
      return;
    }

    const dl = e.target.closest('[data-act="del-log"]');
    if (dl) {
      const i = Number(dl.dataset.i), k = Number(dl.dataset.k);
      updateProgress(i, (p) => { p.log.splice(k, 1); });
      render();
      const card = els.list.querySelector(`.wl-card[data-i="${i}"]`);
      if (card) card.classList.add('is-open');
      return;
    }

    const od = e.target.closest('[data-act="toggle-done"]');
    if (od) { ownerToggleDone(Number(od.dataset.i)); return; }

    if (e.target.closest('#wlCancel')) {
      editing = false;
      clearDraft();
      render();
      return;
    }

    if (e.target.closest('#wlEdit')) {
      editing = true;
      render();
      autoGrow();
      return;
    }

    if (e.target.closest('#wlCopy')) { copyForHim(); return; }

    const head = e.target.closest('.wl-head');
    if (head) {
      const card = head.closest('.wl-card');
      const i = Number(card.dataset.i);
      const on = !openCards.has(i);

      if (on) openCards.add(i); else openCards.delete(i);

      card.classList.toggle('is-open', on);
      head.setAttribute('aria-expanded', String(on));

      if (on) burstFrom(card.querySelector('.wl-badge'), 7);
    }
  });

  function autoGrow() {
    els.list.querySelectorAll('.wl-input').forEach((t) => {
      t.style.height = 'auto';
      t.style.height = `${Math.min(t.scrollHeight, 220)}px`;
    });
  }

  /* =======================================================
     CHẾ ĐỘ CỦA ANH: đánh dấu xong + ghi nhật ký (lưu cùng dữ liệu → sao của embe tự sáng)
  ======================================================= */
  function updateProgress(i, fn) {
    if (!data) return;

    const arr = Array.from({ length: N }, (_, k) => clone(prog(k)));
    fn(arr[i]);
    data.progress = arr;

    writeLocal(data);
    cloudSave(data);
  }

  function ownerToggleDone(i) {
    const wasDone = isDone(i);

    updateProgress(i, (p) => {
      p.status = wasDone ? 'doing' : 'done';
      p.doneDate = wasDone ? '' : todayIso();

      const AUTO = 'Điều ước này đã thành thật rồi ♡';
      p.log = p.log.filter((l) => l.text !== AUTO);
      if (!wasDone) p.log.push({ date: todayIso(), text: AUTO });
    });

    render(wasDone ? null : i);

    if (!wasDone) {
      const star = els.progress.querySelector(`.wl-pstar[data-star="${i}"]`);
      if (star) {
        els.progress.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        setTimeout(() => burstFrom(star, 22), 300);
      }
    }
  }

  els.list.addEventListener('submit', (e) => {
    const f = e.target.closest('.wl-ologform');
    if (!f) return;

    e.preventDefault();

    const i = Number(f.dataset.i);
    const text = f.querySelector('.wl-oinput').value.trim();
    if (!text) return;

    updateProgress(i, (p) => p.log.push({ date: todayIso(), text }));
    render();
  });

  /* =======================================================
     LƯU 5 ĐIỀU ƯỚC THÀNH ẢNH (3:4, 1080 × 1440)
  ======================================================= */
  const IMG_W = 1080;
  const IMG_H = 1440;

  function loadImg(src) {
    return new Promise((resolve) => {
      if (!src) { resolve(null); return; }
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });
  }

  function rrect(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function wrap(g, text, maxW) {
    const words = text.replace(/\s+/g, ' ').split(' ');
    const lines = [];
    let cur = '';

    words.forEach((w) => {
      let word = w;

      /* từ quá dài: cắt theo ký tự */
      while (g.measureText(word).width > maxW) {
        let k = word.length;
        while (k > 1 && g.measureText(word.slice(0, k)).width > maxW) k--;
        if (cur) { lines.push(cur); cur = ''; }
        lines.push(word.slice(0, k));
        word = word.slice(k);
      }

      const test = cur ? `${cur} ${word}` : word;

      if (g.measureText(test).width <= maxW) cur = test;
      else { lines.push(cur); cur = word; }
    });

    if (cur) lines.push(cur);
    return lines;
  }

  function starPath(g, cx, cy, R, r) {
    g.beginPath();
    for (let k = 0; k < 10; k++) {
      const ang = -Math.PI / 2 + k * Math.PI / 5;
      const rad = k % 2 === 0 ? R : r;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (k === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath();
  }

  function drawPoster(photo, stampImg) {
    const c = document.createElement('canvas');
    c.width = IMG_W;
    c.height = IMG_H;

    const g = c.getContext('2d');
    const FONT = "'Fredoka', 'Quicksand', system-ui, 'Segoe UI', sans-serif";
    const INK = '#4a3e5c';
    const SOFT = '#7a6c8f';

    /* nền hoàng hôn + sao */
    const bg = g.createLinearGradient(0, 0, 0, IMG_H);
    bg.addColorStop(0, '#4f5bd5');
    bg.addColorStop(0.38, '#7e74e0');
    bg.addColorStop(0.7, '#b88fe0');
    bg.addColorStop(1, '#ffc3bd');
    g.fillStyle = bg;
    g.fillRect(0, 0, IMG_W, IMG_H);

    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

    for (let k = 0; k < 130; k++) {
      g.globalAlpha = 0.25 + rnd() * 0.7;
      g.fillStyle = '#fff';
      g.beginPath();
      g.arc(rnd() * IMG_W, rnd() * IMG_H, 1 + rnd() * 2.4, 0, Math.PI * 2);
      g.fill();
    }

    g.globalAlpha = 0.9;
    g.fillStyle = '#fff';
    g.font = `700 34px ${FONT}`;
    g.textAlign = 'center';
    [[70, 90, '✦'], [1010, 130, '♡'], [40, 700, '✧'], [1040, 760, '✦'], [90, 1370, '♡'], [990, 1380, '✧']]
      .forEach(([x, y, ch]) => g.fillText(ch, x, y));
    g.globalAlpha = 1;

    /* tờ giấy */
    const px = 70, py = 110, pw = IMG_W - 140, ph = IMG_H - 200;

    g.save();
    g.shadowColor = 'rgba(40,30,110,.35)';
    g.shadowBlur = 40;
    g.shadowOffsetY = 18;
    g.fillStyle = '#fffaf3';
    rrect(g, px, py, pw, ph, 44);
    g.fill();
    g.restore();

    /* kẻ ngang nhẹ */
    g.save();
    rrect(g, px, py, pw, ph, 44);
    g.clip();
    g.strokeStyle = 'rgba(255,126,165,.14)';
    g.lineWidth = 2;
    for (let y = py + 60; y < py + ph; y += 44) {
      g.beginPath(); g.moveTo(px, y); g.lineTo(px + pw, y); g.stroke();
    }
    g.restore();

    /* viền đứt nét */
    g.save();
    g.setLineDash([16, 12]);
    g.strokeStyle = 'rgba(255,126,165,.55)';
    g.lineWidth = 4;
    rrect(g, px + 18, py + 18, pw - 36, ph - 36, 32);
    g.stroke();
    g.restore();

    /* băng washi */
    g.save();
    g.translate(IMG_W / 2, py - 4);
    g.rotate(-0.04);
    g.fillStyle = '#ffb8ce';
    g.fillRect(-110, -24, 220, 50);
    g.beginPath();
    g.rect(-110, -24, 220, 50);
    g.clip();
    g.strokeStyle = 'rgba(255,255,255,.6)';
    g.lineWidth = 8;
    for (let x = -160; x < 130; x += 28) {
      g.beginPath(); g.moveTo(x, 28); g.lineTo(x + 50, -26); g.stroke();
    }
    g.restore();

    /* tiêu đề */
    g.textAlign = 'left';
    g.fillStyle = '#ff5f8f';
    g.font = `700 68px ${FONT}`;
    g.fillText('Wishlist của embe', px + 64, py + 130);

    g.fillStyle = SOFT;
    g.font = `500 30px ${FONT}`;
    g.fillText('5 điều ước · anh sẽ dành cả đời để làm', px + 64, py + 182);

    /* ảnh tròn */
    if (photo) {
      const cx = px + pw - 120, cy = py + 128, r = 72;
      g.save();
      g.translate(cx, cy);
      g.rotate(0.1);
      g.shadowColor = 'rgba(90,60,140,.35)';
      g.shadowBlur = 18;
      g.beginPath(); g.arc(0, 0, r + 8, 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill();
      g.shadowColor = 'transparent';
      g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.clip();
      const s = Math.max((r * 2) / photo.width, (r * 2) / photo.height);
      g.drawImage(photo, -photo.width * s / 2, -photo.height * s / 2, photo.width * s, photo.height * s);
      g.restore();
    }

    /* 5 điều ước: tự chỉnh cỡ chữ cho vừa tờ giấy */
    const listTop = py + 250;
    const listBottom = py + ph - 250;
    const textX = px + 64 + 100;
    const textW = pw - 128 - 100;
    const wishes = data.wishes.slice(0, N);
    let fs = 42;
    let layout = [];

    for (; fs >= 22; fs -= 2) {
      g.font = `600 ${fs}px ${FONT}`;
      const lh = Math.round(fs * 1.34);
      layout = wishes.map((w) => {
        const lines = wrap(g, w, textW);
        return { lines, h: Math.max(64, lines.length * lh), lh };
      });
      const total = layout.reduce((a, b) => a + b.h, 0) + (N - 1) * 34;
      if (total <= listBottom - listTop) break;
    }

    const totalH = layout.reduce((a, b) => a + b.h, 0) + (N - 1) * 34;
    let y = listTop + Math.max(0, (listBottom - listTop - totalH) / 2);

    wishes.forEach((w, i) => {
      const L = layout[i];
      const col = CARD_COLORS[i % CARD_COLORS.length];
      const cy = y + 32;
      const done = isDone(i);

      /* huy hiệu số / sao */
      g.beginPath();
      g.arc(px + 64 + 36, cy, 36, 0, Math.PI * 2);
      g.fillStyle = col;
      g.fill();
      g.lineWidth = 5;
      g.strokeStyle = '#fff';
      g.stroke();

      if (done) {
        starPath(g, px + 64 + 36, cy + 1, 22, 9);
        g.fillStyle = '#ffb703';
        g.fill();
      } else {
        g.fillStyle = INK;
        g.font = `700 36px ${FONT}`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(String(i + 1), px + 64 + 36, cy + 2);
      }

      /* chữ điều ước */
      g.textAlign = 'left';
      g.textBaseline = 'alphabetic';
      g.fillStyle = INK;
      g.font = `600 ${fs}px ${FONT}`;
      L.lines.forEach((ln, k) => g.fillText(ln, textX, y + fs + k * L.lh - 4));

      y += L.h;

      if (i < N - 1) {
        g.save();
        g.setLineDash([10, 10]);
        g.strokeStyle = 'rgba(122,108,143,.35)';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(px + 64, y + 17);
        g.lineTo(px + pw - 64, y + 17);
        g.stroke();
        g.restore();
        y += 34;
      }
    });

    /* hàng 5 ngôi sao (ngôi nào xong thì sáng) */
    const doneCount = Array.from({ length: N }, (_, i) => isDone(i)).filter(Boolean).length;
    const starY = py + ph - 196;
    const gapX = 96;
    const startX = IMG_W / 2 - gapX * (N - 1) / 2;

    for (let i = 0; i < N; i++) {
      const sx = startX + i * gapX;
      starPath(g, sx, starY, 38, 16);
      if (isDone(i)) {
        g.save();
        g.shadowColor = 'rgba(255,190,40,.85)';
        g.shadowBlur = 18;
        g.fillStyle = '#ffb703';
        g.fill();
        g.restore();
      } else {
        g.fillStyle = 'rgba(122,108,143,.12)';
        g.fill();
        g.setLineDash([6, 6]);
        g.strokeStyle = 'rgba(122,108,143,.55)';
        g.lineWidth = 3;
        g.stroke();
        g.setLineDash([]);
      }
    }

    g.textAlign = 'center';
    g.fillStyle = INK;
    g.font = `700 32px ${FONT}`;
    g.fillText(`Đã thành thật ${doneCount}/${N}`, IMG_W / 2, starY + 78);

    g.fillStyle = SOFT;
    g.font = `500 24px ${FONT}`;
    g.fillText(`từ ${fmtDate(CFG.startDate)} · còn cả đời phía trước`, IMG_W / 2, starY + 112);

    /* chữ ký + con dấu */
    g.fillStyle = '#ff5f8f';
    g.font = `700 46px 'Caveat', 'Fredoka', cursive`;
    g.textAlign = 'right';
    g.fillText('anh ♡', px + pw - 64, py + ph - 52);

    if (stampImg) {
      g.save();
      g.translate(px + 64 + 34, py + ph - 70);
      g.rotate(-0.17);
      g.drawImage(stampImg, -34, -34, 68, 68);
      g.restore();
    }

    /* chân ảnh */
    g.fillStyle = 'rgba(255,255,255,.95)';
    g.font = `600 28px ${FONT}`;
    g.textAlign = 'center';
    g.fillText('LMA · wishlist', IMG_W / 2, IMG_H - 46);

    return c;
  }

  async function saveAsImage(btn) {
    if (!data) return;

    const old = btn.textContent;
    btn.textContent = 'Đang vẽ ảnh…';
    btn.disabled = true;

    try {
      if (document.fonts && document.fonts.load) {
        await Promise.race([
          Promise.all([
            document.fonts.load("600 30px 'Fredoka'"),
            document.fonts.load("700 30px 'Fredoka'"),
            document.fonts.load("700 30px 'Caveat'")
          ]),
          new Promise((r) => setTimeout(r, 1500))
        ]);
      }

      const photo = await loadImg(CFG.couplePhoto);
      const stampImg = await loadImg(CFG.stamp);

      const toBlob = (cv) => new Promise((resolve) => {
        try { cv.toBlob((b) => resolve(b), 'image/png'); } catch (e) { resolve(null); }
      });

      let blob = await toBlob(drawPoster(photo, stampImg));

      /* mở file trực tiếp (file://) có thể chặn xuất ảnh khi có hình ngoài -> vẽ lại không kèm hình */
      if (!blob) blob = await toBlob(drawPoster(null, null));
      if (!blob) throw new Error('blob');

      const d = new Date();
      const p = (n) => String(n).padStart(2, '0');
      const name = `wishlist-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}.png`;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');

      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 8000);

      btn.textContent = 'Đã lưu ảnh rồi nè ♡';
    } catch (err) {
      btn.textContent = 'Chưa lưu được, embe thử lại nha';
    }

    setTimeout(() => { if (btn.isConnected) { btn.textContent = old; btn.disabled = false; } }, 2600);
    btn.disabled = false;
  }

  /* mở lại tab / quay lại trang: đọc bản mới nhất từ kho online (sao của embe tự sáng khi anh đánh dấu) */
  function syncFromCloud() {
    if (!CFG.cloudUrl) return;

    cloudLoad().then((d) => {
      if (!d || !root.isConnected) return;

      const a = document.activeElement;
      if (editing || (a && a.tagName && /^(TEXTAREA|INPUT)$/.test(a.tagName))) return;
      if (data && JSON.stringify(d) === JSON.stringify(data)) return;

      data = d;
      writeLocal(d);
      render();
    });
  }

  const onVis = () => {
    if (!root.isConnected) { document.removeEventListener('visibilitychange', onVis); return; }
    if (!document.hidden) syncFromCloud();
  };
  document.addEventListener('visibilitychange', onVis);

  /* =======================================================
     KHỞI ĐỘNG
  ======================================================= */
  renderHero();
  renderLetter();

  data = readLocal();
  render();
  autoGrow();
  root.scrollTop = 0;

  /* nếu có kho online: đọc bản mới nhất (vd mở trên máy khác) */
  syncFromCloud();
})();
