/* =========================================================
   MUSIC PLAYER - dùng chung cho cả website
   Cách dùng ở MỖI trang html (index, diary, ptb, ...):
     <link rel="stylesheet" href="music.css" />
     <script src="music.js"></script>      (đặt cuối <body>)
   Nhạc tự nhớ bài + vị trí đang nghe và phát tiếp khi chuyển trang.
   ========================================================= */
(() => {
  'use strict';

  /* Trang chính chuyển trang bằng cách thay nội dung <body> và CHẠY LẠI mọi <script> trong body.
     => file này có thể bị chạy nhiều lần trong cùng 1 cửa sổ. Chỉ lần đầu được tạo trình phát,
     các lần sau chỉ báo "gắn lại" cho trình phát đang chạy => nhạc không bao giờ bị ngắt/nhân đôi. */
  if (window.__guiemMusic) { window.__guiemMusic.mount(); return; }
  window.__guiemMusic = { mount() {} };
  const SELF_SRC = (document.currentScript && document.currentScript.src) || '';

  /* ---------- 1. DANH SÁCH NHẠC - SỬA Ở ĐÂY ----------
     src : đường dẫn file mp3 (bỏ file vào thư mục "music/")
     note: dòng ghi chú nhỏ của bạn cho bài đó (có thể để trống '') */
  const PLAYLIST = [
    { title: 'chờ chút .. | TINH HÀ SAY HI',  artist: 'CONGB', src: 'Music/Chờ chút thôi.mp3', note: '"chờ anh chút thoii khi mùa đông vừa sang .."' },
    { title: 'để dành cho em',  artist: 'Dangrangto', src: 'Music/Để dành cho em.mp3', note: '"à thì là vì ngoài kia còn bao người, họ lãng mạnn"' },
    { title: 'đến đây bên anh',  artist: 'Dangrangto', src: 'Music/Đến đây bên anh.mp3', note: '"hãy đến đây bên anh trong 1 chiều mùa thuu .."' },
    { title: 'giải cứu thế giới | TINH HÀ SAY HI',  artist: 'JSOL, Sơn.K, IVAN, HYO, Softest Hard', src: 'Music/Giải cứu thế giới.mp3', note: '"có phải anh đã cứu thế giới ở một cuộc đời trước đâyy"' },
    { title: 'vết thương',  artist: 'fishy', src: 'Music/Vết thương.mp3', note: '"Và tình yêu kia vụt tắt like a city in the nighttt"' },
    { title: 'anh là ngoại lệ của em',  artist: 'Phương Ly', src: 'Music/Anh là ngoại lệ của em.mp3', note: '"Ơ, sao em lại mềm lòng rồi? (Thôi xong rùiii)"' },
    { title: 'xương rồng',  artist: 'Dangrangto', src: 'Music/Xương rồng.mp3', note: '"Thế gian kia tàn nhẫn coi em là xương rồng .."' },
    { title: 'wrong times (interlude)',  artist: 'Dangrangto', src: 'Music/Wrong times.mp3', note: '"Anh chỉ anh chỉ muốn được yên bình, muốn có em của riêng mìnhh"' },
    { title: 'tìm em ft. Bảo Anh',  artist: 'Hngle', src: 'Music/Tìm em.mp3', note: '"Từng viết cho em ngàn câu ca giờ hòa thành ký ức chẳng thể phai nhòaa"' },
    { title: 'id 072019 | 3107 ft 267', artist: 'W/n', src: 'Music/id072019.mp3', note: '"Có cơn mưa nàoo đôi mình di qua anh viết cho em bài ca mùa yêu xa .."' },
  ];

  const STORE_KEY = 'guiem-music-v1';
  const OWNER_KEY = 'guiem-music-owner';
  const ME = Math.random().toString(36).slice(2) + Date.now().toString(36); // id riêng của trang này

  /* Chỉ MỘT trang được phát nhạc. Trang nào bắt đầu phát sẽ "giành quyền",
     các trang khác (tab cũ, trang đang nằm trong bộ nhớ đệm back/forward) tự dừng. */
  const claimOwner = () => { try { localStorage.setItem(OWNER_KEY, ME); } catch (e) {} };
  const ownedByOther = () => {
    try { const o = localStorage.getItem(OWNER_KEY); return !!o && o !== ME; } catch (e) { return false; }
  };
  const PLAYLIST_TITLE = 'Pick up your fav music and feel relax!';

  /* ---------- 2. ICONS ---------- */
  const S = (inner, extra = '') =>
    `<svg viewBox="0 0 24 24" aria-hidden="true" ${extra}>${inner}</svg>`;
  const ST = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const ICON = {
    play:   S('<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>'),
    pause:  S('<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/>'),
    next:   S('<path d="M6 6l9 6-9 6zM16.5 6H19v12h-2.5z" fill="currentColor"/>'),
    prev:   S('<path d="M18 6l-9 6 9 6zM7.5 6H5v12h2.5z" fill="currentColor"/>'),
    shuffle:S(`<g ${ST}><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></g>`),
    repeat: S(`<g ${ST}><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></g>`),
    repeat1:S(`<g ${ST}><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></g><text x="12" y="15.2" font-size="8" font-weight="700" text-anchor="middle" fill="currentColor">1</text>`),
    volume: S(`<g ${ST}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></g>`),
    close:  S(`<g ${ST}><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></g>`),
  };

  const VINYL = `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill="#4d4180"/>
      <circle cx="32" cy="32" r="27" fill="none" stroke="#6a5ca8" stroke-width=".8"/>
      <circle cx="32" cy="32" r="23" fill="none" stroke="#6a5ca8" stroke-width=".8"/>
      <circle cx="32" cy="32" r="19" fill="none" stroke="#6a5ca8" stroke-width=".8"/>
      <path d="M12 22 A22 22 0 0 1 24 12" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>
      <circle cx="32" cy="32" r="13" fill="#ffb8d4"/>
      <path d="M32 39.5 C24.5 34 24 29.5 27 27.4 C29.2 25.9 31.4 26.9 32 29 C32.6 26.9 34.8 25.9 37 27.4 C40 29.5 39.5 34 32 39.5 Z" fill="#fff"/>
    </svg>`;

  /* ---------- 3. TRẠNG THÁI (lưu giữa các trang) ---------- */
  const defaults = { i: 0, t: 0, playing: false, vol: 0.7, shuffle: false, loop: 'all', ts: 0 };
  const readStore = () => {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  };
  const st = Object.assign({}, defaults, readStore());
  if (!PLAYLIST[st.i]) st.i = 0;

  const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = (s) => {
    if (!isFinite(s) || s < 0) s = 0;
    const m = Math.floor(s / 60), r = Math.floor(s % 60);
    return `${m}:${String(r).padStart(2, '0')}`;
  };

  function init() {
    if (document.getElementById('mp')) return;

    const audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = st.vol;

    let wantPlay = st.playing;   // chỉ đổi khi NGƯỜI DÙNG bấm (không đổi khi trình duyệt tự pause lúc chuyển trang)
    let pendingSeek = 0;
    let errorStreak = 0;
    let seeking = false;
    let noteTimer = null;

    /* ----- DOM ----- */
    const root = document.createElement('div');
    root.id = 'mp';
    root.className = 'mp';
    root.dataset.playing = 'false';
    root.dataset.open = 'false';
    root.innerHTML = `
      <div class="mp-panel" role="dialog" aria-label="Danh sách nhạc">
        <div class="mp-head">
          <span>${PLAYLIST_TITLE}</span>
          <button type="button" class="mp-btn mp-close" aria-label="Đóng">${ICON.close}</button>
        </div>
        <ul class="mp-list"></ul>
        <div class="mp-progress">
          <span class="mp-cur">0:00</span>
          <input type="range" class="mp-seek" min="0" max="1000" value="0" aria-label="Tua bài hát" />
          <span class="mp-dur">0:00</span>
        </div>
        <div class="mp-controls">
          <button type="button" class="mp-btn mp-shuffle" aria-label="Phát ngẫu nhiên" aria-pressed="false">${ICON.shuffle}</button>
          <button type="button" class="mp-btn mp-prev" aria-label="Bài trước">${ICON.prev}</button>
          <button type="button" class="mp-play mp-play-lg" aria-label="Phát / tạm dừng">${ICON.play}</button>
          <button type="button" class="mp-btn mp-nextbtn" aria-label="Bài sau">${ICON.next}</button>
          <button type="button" class="mp-btn mp-loop" aria-label="Lặp lại">${ICON.repeat}</button>
        </div>
        <div class="mp-volrow">
          <span class="mp-volicon">${ICON.volume}</span>
          <input type="range" class="mp-vol" min="0" max="1" step="0.01" value="${st.vol}" aria-label="Âm lượng" />
        </div>
      </div>
      <div class="mp-notes" aria-hidden="true"></div>
      <div class="mp-pill">
        <button type="button" class="mp-disc" aria-label="Mở danh sách nhạc" aria-expanded="false">${VINYL}</button>
        <div class="mp-info">
          <div class="mp-title"><span></span></div>
          <div class="mp-artist"></div>
        </div>
        <div class="mp-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <button type="button" class="mp-play mp-play-sm" aria-label="Phát / tạm dừng">${ICON.play}</button>
        <button type="button" class="mp-btn mp-next" aria-label="Bài sau">${ICON.next}</button>
      </div>`;
    /* Gắn vào <html> chứ không phải <body>: body.innerHTML = ... không xóa được nó */
    document.documentElement.appendChild(root);

    /* giữ file CSS của player khi trang chính thay <link> trong <head> */
    let cssLink = null;
    function ensureCss() {
      cssLink = document.querySelector('link[rel="stylesheet"][data-mp-css]') ||
                document.querySelector('link[rel="stylesheet"][href*="music.css"]');
      if (!cssLink) {
        cssLink = document.createElement('link');
        cssLink.rel = 'stylesheet';
        cssLink.href = SELF_SRC ? SELF_SRC.replace(/music\.js(\?.*)?$/, 'music.css') : 'music.css';
        document.head.appendChild(cssLink);
      }
      cssLink.setAttribute('data-keep', '');
      cssLink.setAttribute('data-mp-css', '');
    }
    ensureCss();

    /* Font của nút nhạc tự có sẵn, không phụ thuộc <head> của từng trang.
       Mỗi trang nạp một bộ font khác nhau (và trang chính thay <head> khi chuyển trang),
       nên chữ có dấu tiếng Việt dễ bị "lệch nét" (chữ có dấu mảnh hơn chữ thường).
       Baloo 2 được thiết kế có đủ dấu tiếng Việt ở mọi độ đậm. */
    let fontLink = null;
    function ensureFont() {
      fontLink = document.getElementById('mpFont');

      if (!fontLink) {
        fontLink = document.createElement('link');
        fontLink.id = 'mpFont';
        fontLink.rel = 'stylesheet';
        fontLink.href = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700&display=swap';
        document.head.appendChild(fontLink);
      }

      fontLink.setAttribute('data-keep', '');
    }
    ensureFont();

    new MutationObserver(() => {
      if (cssLink && !cssLink.isConnected) document.head.appendChild(cssLink);
      if (fontLink && !fontLink.isConnected) document.head.appendChild(fontLink);
    }).observe(document.head, { childList: true });
    new MutationObserver(() => {
      if (!root.isConnected) document.documentElement.appendChild(root);
    }).observe(document.documentElement, { childList: true });
    window.__guiemMusic.mount = () => {
      if (!root.isConnected) document.documentElement.appendChild(root);
      if (!cssLink || !cssLink.isConnected) ensureCss();
      if (!fontLink || !fontLink.isConnected) ensureFont();
    };

    const $ = (sel) => root.querySelector(sel);
    const els = {
      list: $('.mp-list'), disc: $('.mp-disc'),
      titleBox: $('.mp-title'), title: $('.mp-title span'), artist: $('.mp-artist'),
      playBtns: root.querySelectorAll('.mp-play'),
      nextBtns: root.querySelectorAll('.mp-next, .mp-nextbtn'),
      prev: $('.mp-prev'), shuffle: $('.mp-shuffle'), loop: $('.mp-loop'),
      seek: $('.mp-seek'), cur: $('.mp-cur'), dur: $('.mp-dur'),
      vol: $('.mp-vol'), close: $('.mp-close'), notes: $('.mp-notes'),
    };

    /* ----- playlist ----- */
    PLAYLIST.forEach((tr, idx) => {
      const li = document.createElement('li');
      li.className = 'mp-item';
      li.innerHTML = '<button type="button" class="mp-row"><span class="mp-num"></span>' +
        '<span class="mp-meta"><b></b><small></small><em></em></span></button>';
      li.querySelector('.mp-num').textContent = idx + 1;
      li.querySelector('b').textContent = tr.title;
      li.querySelector('small').textContent = tr.artist || '';
      li.querySelector('em').textContent = tr.note || '';
      li.querySelector('.mp-row').addEventListener('click', () => {
        if (idx === st.i) { toggle(); } else { go(idx); }
      });
      els.list.appendChild(li);
    });
    const items = [...els.list.children];

    /* ----- lưu trạng thái ----- */
    function save(force = false) {
      if (!force && ownedByOther()) return;   // trang khác đang giữ nhạc -> không ghi đè trạng thái
      st.t = audio.currentTime || 0;
      st.playing = wantPlay;
      st.ts = Date.now();
      try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (e) {}
    }
    /* hành động của người dùng: giành quyền phát + lưu ngay */
    function commit() { claimOwner(); save(true); }

    /* ----- giao diện ----- */
    function fitTitle() {
      requestAnimationFrame(() => {
        const over = els.title.offsetWidth - els.titleBox.clientWidth;
        els.titleBox.classList.toggle('is-scroll', over > 2);
        if (over > 2) els.titleBox.style.setProperty('--shift', `-${over + 4}px`);
      });
    }

    function setUiPlaying(on) {
      root.dataset.playing = on ? 'true' : 'false';
      els.playBtns.forEach((b) => { b.innerHTML = on ? ICON.pause : ICON.play; });
      if (on) startNotes(); else stopNotes();
    }

    function updateMediaSession() {
      if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
      const tr = PLAYLIST[st.i];
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: tr.title, artist: tr.artist || '', album: 'Gửi em 💌',
        });
      } catch (e) {}
    }

    function setTrack(i, seek = 0) {
      st.i = i;
      const tr = PLAYLIST[i];
      pendingSeek = seek;
      audio.src = tr.src;
      els.title.textContent = tr.title;
      els.artist.textContent = tr.artist || '';
      els.seek.value = 0;
      els.cur.textContent = '0:00';
      els.dur.textContent = '0:00';
      items.forEach((li, idx) => {
        const active = idx === i;
        li.classList.toggle('is-active', active);
        li.querySelector('.mp-num').textContent = active ? '♪' : idx + 1;
      });
      const activeLi = items[i];
      if (activeLi && activeLi.scrollIntoView && root.dataset.open === 'true') {
        activeLi.scrollIntoView({ block: 'nearest' });
      }
      updateMediaSession();
      fitTitle();
    }

    /* ----- điều khiển ----- */
    function play() {
      const p = audio.play();
      if (p && p.catch) {
        p.catch((err) => {
          if (err && err.name === 'NotAllowedError') waitForGesture();
        });
      }
    }
    function userPlay()  { wantPlay = true;  play(); commit(); }
    function userPause() { wantPlay = false; audio.pause(); commit(); }
    function toggle()    { if (audio.paused) userPlay(); else userPause(); }

    function randomOther(dir) {
      const n = PLAYLIST.length;
      if (st.shuffle && n > 1) {
        let j;
        do { j = Math.floor(Math.random() * n); } while (j === st.i);
        return j;
      }
      return (st.i + dir + n) % n;
    }
    function go(i, autoplay = true) {
      setTrack(i);
      if (autoplay) { wantPlay = true; play(); }
      commit();
    }

    /* Trình duyệt chặn tự phát khi mới vào trang -> chờ người dùng chạm 1 lần */
    let waiting = false;
    function waitForGesture() {
      if (waiting) return;
      waiting = true;
      root.classList.add('is-waiting');
      const events = ['pointerdown', 'pointerup', 'touchend', 'keydown'];
      const cleanup = () => {
        waiting = false;
        root.classList.remove('is-waiting');
        events.forEach((ev) => document.removeEventListener(ev, resume, true));
      };
      function resume(e) {
        if (e.target && e.target.closest && e.target.closest('.mp-play')) return; // nút play tự xử lý
        if (!wantPlay) { cleanup(); return; }
        audio.play().then(cleanup).catch(() => {});
      }
      events.forEach((ev) => document.addEventListener(ev, resume, true));
    }

    /* ----- hiệu ứng nốt nhạc bay ----- */
    const GLYPHS = ['♪', '♫', '♡', '✦'];
    const COLORS = ['#ff8fb8', '#6fd6e4', '#b79bf0'];
    function spawnNote() {
      const n = document.createElement('span');
      n.className = 'mp-note';
      n.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      n.style.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      n.style.setProperty('--dx', `${Math.round(Math.random() * 60 - 10)}px`);
      n.style.setProperty('--rot', `${Math.round(Math.random() * 60 - 30)}deg`);
      n.addEventListener('animationend', () => n.remove());
      els.notes.appendChild(n);
    }
    function startNotes() { if (noteTimer || reduceMotion) return; noteTimer = setInterval(spawnNote, 900); }
    function stopNotes()  { clearInterval(noteTimer); noteTimer = null; }

    /* ----- sự kiện audio ----- */
    audio.addEventListener('loadedmetadata', () => {
      els.dur.textContent = fmt(audio.duration);
      if (pendingSeek > 0 && isFinite(audio.duration)) {
        audio.currentTime = Math.min(pendingSeek, Math.max(0, audio.duration - 0.5));
      }
      pendingSeek = 0;
    });
    audio.addEventListener('timeupdate', () => {
      if (seeking || !isFinite(audio.duration) || !audio.duration) return;
      els.seek.value = Math.round((audio.currentTime / audio.duration) * 1000);
      els.cur.textContent = fmt(audio.currentTime);
    });
    audio.addEventListener('playing', () => {
      claimOwner();
      errorStreak = 0;
      setUiPlaying(true);
      root.classList.remove('is-waiting');
      els.artist.textContent = PLAYLIST[st.i].artist || '';
    });
    audio.addEventListener('pause', () => setUiPlaying(false));
    audio.addEventListener('ended', () => {
      if (st.loop === 'one') { audio.currentTime = 0; play(); }
      else go(randomOther(1));
    });
    audio.addEventListener('error', () => {
      const li = items[st.i];
      if (li) li.classList.add('is-missing');
      errorStreak++;
      setUiPlaying(false);
      if (wantPlay && errorStreak < PLAYLIST.length) {
        go(randomOther(1));              // bài lỗi -> nhảy sang bài kế
      } else {
        els.artist.textContent = 'chưa có file nhạc ♡';
      }
    });

    /* ----- nút bấm ----- */
    els.playBtns.forEach((b) => b.addEventListener('click', toggle));
    els.nextBtns.forEach((b) => b.addEventListener('click', () => go(randomOther(1))));
    els.prev.addEventListener('click', () => {
      if (audio.currentTime > 3) { audio.currentTime = 0; commit(); }
      else go(randomOther(-1));
    });

    function paintModes() {
      els.shuffle.classList.toggle('is-on', st.shuffle);
      els.shuffle.setAttribute('aria-pressed', String(st.shuffle));
      els.loop.innerHTML = st.loop === 'one' ? ICON.repeat1 : ICON.repeat;
      els.loop.classList.toggle('is-on', st.loop === 'one');
      els.loop.setAttribute('aria-label', st.loop === 'one' ? 'Lặp một bài' : 'Lặp cả danh sách');
    }
    els.shuffle.addEventListener('click', () => { st.shuffle = !st.shuffle; paintModes(); commit(); });
    els.loop.addEventListener('click',    () => { st.loop = st.loop === 'one' ? 'all' : 'one'; paintModes(); commit(); });

    els.seek.addEventListener('pointerdown', () => { seeking = true; });
    els.seek.addEventListener('input', () => {
      if (!isFinite(audio.duration)) return;
      const t = (els.seek.value / 1000) * audio.duration;
      els.cur.textContent = fmt(t);
    });
    els.seek.addEventListener('change', () => {
      if (isFinite(audio.duration)) audio.currentTime = (els.seek.value / 1000) * audio.duration;
      seeking = false;
      commit();
    });

    els.vol.addEventListener('input', () => {
      st.vol = parseFloat(els.vol.value);
      audio.volume = st.vol;
      commit();
    });

    /* ----- mở / đóng panel ----- */
    function setOpen(open) {
      root.dataset.open = open ? 'true' : 'false';
      els.disc.setAttribute('aria-expanded', String(open));
      if (open && items[st.i]) items[st.i].scrollIntoView({ block: 'nearest' });
    }
    els.disc.addEventListener('click', () => setOpen(root.dataset.open !== 'true'));
    els.close.addEventListener('click', () => setOpen(false));
    document.addEventListener('pointerdown', (e) => {
      if (root.dataset.open === 'true' && !root.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

    /* ----- phím media + màn hình khóa ----- */
    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.setActionHandler('play', userPlay);
        navigator.mediaSession.setActionHandler('pause', userPause);
        navigator.mediaSession.setActionHandler('previoustrack', () => els.prev.click());
        navigator.mediaSession.setActionHandler('nexttrack', () => go(randomOther(1)));
      } catch (e) {}
    }

    /* ----- khởi động: khôi phục bài + vị trí đang nghe ----- */
    let resumeAt = st.t || 0;
    if (st.playing && st.ts) resumeAt += Math.min((Date.now() - st.ts) / 1000, 4); // bù thời gian chuyển trang
    paintModes();
    setTrack(st.i, resumeAt);
    if (wantPlay) play();

    /* lưu liên tục để sang trang khác phát tiếp đúng chỗ */
    setInterval(() => { if (!audio.paused) save(); }, 1000);
    /* rời trang: lưu rồi DỪNG hẳn, tránh trang cũ (nằm trong bộ nhớ đệm) vẫn phát ngầm */
    window.addEventListener('pagehide', () => { save(); audio.pause(); });

    /* quay lại bằng nút Back: trang được khôi phục từ bộ nhớ đệm -> đồng bộ lại với trạng thái mới nhất */
    window.addEventListener('pageshow', (e) => {
      if (!e.persisted) return;
      audio.pause();
      Object.assign(st, defaults, readStore());
      if (!PLAYLIST[st.i]) st.i = 0;
      wantPlay = st.playing;
      audio.volume = st.vol;
      els.vol.value = st.vol;
      errorStreak = 0;
      let t = st.t || 0;
      if (st.playing && st.ts) t += Math.min((Date.now() - st.ts) / 1000, 4);
      paintModes();
      setTrack(st.i, t);
      if (wantPlay) play();
    });

    /* trang/tab khác vừa giành quyền phát -> trang này dừng lại */
    window.addEventListener('storage', (e) => {
      if (e.key === OWNER_KEY && e.newValue && e.newValue !== ME) {
        wantPlay = false;
        audio.pause();
      }
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
