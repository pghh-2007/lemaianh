/* =========================================================
   PTB — photobooth online bằng camera máy tính / điện thoại

   Luồng: Trang chủ → (Khám phá Photobooth) → Chụp ảnh → Chọn khung + màu viền → Tải về
   Không cần máy chủ: ảnh chỉ nằm trong trình duyệt, không gửi đi đâu cả.

   Muốn sửa nhanh:  phần "CẤU HÌNH" ngay bên dưới (sticker, khung, màu, chữ cuối dải ảnh)
                    phần "VĂN BẢN" (lời nhắn riêng ở trang chủ, cả tiếng Việt và tiếng Anh)
   ========================================================= */
(() => {
  'use strict';

  /* =======================================================
     CẤU HÌNH — sửa ở đây
  ======================================================= */
  const CFG = {
    /* Sticker: đường dẫn ảnh (png / webp / gif). '' = chỉ chừa chỗ trống. */
    stickerHero: '',   // sticker to ở trang chủ (chỗ con gấu cũ)
    stickerSide: '',   // sticker nhỏ ở thẻ bên phải màn hình chụp

    /* Khung trang trí: ảnh PNG có ô TRONG SUỐT ở giữa (chỗ ảnh chụp lọt vào).
       Thêm khung mới = thêm 1 dòng + bỏ file vào thư mục Frames/. */
    frames: [
      { src: 'Frames/frame01.png', name: 'Powerpuff Girls' },
      { src: 'Frames/frame02.png', name: 'We Bare Bears' },
      { src: 'Frames/frame03.png', name: 'Keroppi' },
      { src: 'Frames/frame04.png', name: 'Hello Kitty' },
      { src: 'Frames/frame05.png', name: 'Bee & Bunny' },
      { src: 'Frames/frame06.png', name: 'Camera' },
      { src: 'Frames/frame07.png', name: 'Minions' },
      { src: 'Frames/frame08.png', name: 'Pink Stars' },
      { src: 'Frames/frame09.png', name: 'Hechu' },
      { src: 'Frames/frame10.png', name: 'Snoopy' },
      { src: 'Frames/frame11.png', name: 'Gingham Stars' },
      { src: 'Frames/frame12.png', name: 'Tulips' }
    ],

    /* File chứa sẵn các khung ở trên (dự phòng): nếu thư mục Frames/ không tải được,
       trang tự nạp file này nên chỉ cần để ptb-frames.js cạnh ptb.html là vẫn có khung. */
    embeddedFrames: 'ptb-frames.js',

    footerText: 'PTB ♡',     // chữ nhỏ ở cuối dải 4 / lưới 2x3 ('' = không hiện)
    showDate: true,          // kèm ngày chụp ở cuối dải / lưới
    defaultBorder: '#ffffff',
    swatches: ['#7b9bff', '#b794f6', '#ffa6c9', '#2f80ed', '#34d399', '#fbbf24', '#ffffff', '#1f2937'],
    timers: [3, 5, 10],      // các mức hẹn giờ (giây)
    langKey: 'guiem-ptb-lang'
  };

  /* =======================================================
     VĂN BẢN (VI / EN) — lời nhắn riêng nằm ở nhóm "hero"
  ======================================================= */
  const I18N = {
    vi: {
      'nav.back': 'Quay lại trang chính',
      'nav.home': 'Về trang chủ',
      'nav.booth': 'Vào Photobooth',

      'hero.chip': '✦ LIVE PHOTOBOOTH ✦',
      'hero.h1': 'Yêuu xinh lắm yêu à',
      'hero.p': 'Hii, tui làm ra cnay để mai anh chụp ảnh ó. Chắc giờ mai anh quên ùi, nhma trước tui cóa hỏi mai anh là mtinh mai anh có cam khong á, là để vì cnay đóo, khong thì cnay làm ra cũng khong dùng dc =)), nếu mà cóa thì mai anh dùng để chụp cho tui xem nha. Hình như cnay cũng dùng được trên dthoai, mai anh cứ khám phá dần nhaa. Yeuu em tồ của tui ♡',
      'hero.cta': 'Khám phá Photobooth',

      'cap.layoutTitle': 'Chọn bố cục',
      'cap.single': 'Ảnh đơn',
      'cap.strip': 'Dải 4',
      'cap.grid': 'Lưới 2x3',
      'cap.camLabel': 'Khung chụp ảnh',
      'cap.emptyTitle': 'Camera chưa bật',
      'cap.emptyText': 'Bấm “Bật Camera” bên dưới để bắt đầu nhé',
      'cap.camOff': 'Tắt camera',
      'cap.upload': 'Dùng ảnh tải lên',
      'cap.sideHint': 'Bấm Bật Camera để hiện bộ lọc nhé!',

      'main.on': 'Bật Camera',
      'main.starting': 'Đang bật camera…',
      'main.shoot1': 'Chụp ảnh',
      'main.shootN': 'Bắt đầu chụp ({n} ảnh)',
      'main.busy': 'Đang chụp… {i}/{n}',

      'opt.filters': 'Bộ lọc',
      'opt.timer': 'Hẹn giờ',
      'opt.timerS': '{n} giây',
      'opt.mirror': 'Lật gương',
      'opt.on': 'Bật',
      'opt.off': 'Tắt',
      'filter.none': 'Gốc',
      'filter.bright': 'Tươi sáng',
      'filter.pastel': 'Hồng pastel',
      'filter.film': 'Phim cũ',
      'filter.bw': 'Trắng đen',
      'filter.dream': 'Mơ màng',

      'err.title': 'Camera cần được kiểm tra',
      'err.retry': 'Thử mở camera lại',
      'err.denied': 'Trình duyệt chưa được phép dùng camera. Hãy bấm vào biểu tượng ổ khóa cạnh thanh địa chỉ, cho phép camera rồi thử lại.',
      'err.notfound': 'Không tìm thấy camera trên thiết bị này.',
      'err.inuse': 'Camera đang được ứng dụng khác sử dụng. Hãy đóng ứng dụng đó rồi thử lại.',
      'err.unsupported': 'Trình duyệt này chưa hỗ trợ camera (hoặc trang chưa chạy bằng https). Bạn thử trình duyệt khác hoặc dùng ảnh tải lên nhé.',
      'err.generic': 'Chưa mở được camera. Bạn thử lại hoặc dùng ảnh tải lên nhé.',

      'res.download': 'Tải ảnh xuống',
      'res.retake': 'Chụp lại',
      'res.borderColor': 'Màu viền khung',
      'res.frameTitle': 'Chọn khung trang trí',
      'res.none': 'Không',
      'res.custom': 'Chọn màu khác',
      'res.noFrames': 'Chưa tải được các khung trang trí. Hãy kiểm tra thư mục “Frames” (hoặc file ptb-frames.js) có nằm cạnh ptb.html không (và đúng chữ hoa/thường) nhé.'
    },

    en: {
      'nav.back': 'Back to the main page',
      'nav.home': 'Home',
      'nav.booth': 'Enter Photobooth',

      'hero.chip': '✦ LIVE PHOTOBOOTH ✦',
      'hero.h1': 'Love you so much my sweetie',
      'hero.p': 'I made this little place so <b>you can pull the silliest faces</b>, smile big, or look super cool — anything goes. Once you are done, <b>pick a cute frame</b> and save it as a keepsake. Every photo is adorable, because you are in it ♡',
      'hero.cta': 'Explore Photobooth',

      'cap.layoutTitle': 'Choose layout',
      'cap.single': 'Single',
      'cap.strip': 'Strip 4',
      'cap.grid': 'Grid 2x3',
      'cap.camLabel': 'Photo frame',
      'cap.emptyTitle': 'Camera is off',
      'cap.emptyText': 'Press “Turn on camera” below to begin',
      'cap.camOff': 'Turn off camera',
      'cap.upload': 'Use uploaded photos',
      'cap.sideHint': 'Turn on the camera to see filters!',

      'main.on': 'Turn on camera',
      'main.starting': 'Starting camera…',
      'main.shoot1': 'Take photo',
      'main.shootN': 'Start shooting ({n} photos)',
      'main.busy': 'Shooting… {i}/{n}',

      'opt.filters': 'Filters',
      'opt.timer': 'Timer',
      'opt.timerS': '{n}s',
      'opt.mirror': 'Mirror',
      'opt.on': 'On',
      'opt.off': 'Off',
      'filter.none': 'Original',
      'filter.bright': 'Bright',
      'filter.pastel': 'Pink pastel',
      'filter.film': 'Old film',
      'filter.bw': 'Black & white',
      'filter.dream': 'Dreamy',

      'err.title': 'Camera needs checking',
      'err.retry': 'Try the camera again',
      'err.denied': 'The browser is not allowed to use the camera. Click the lock icon next to the address bar, allow the camera, then try again.',
      'err.notfound': 'No camera was found on this device.',
      'err.inuse': 'The camera is being used by another app. Close it and try again.',
      'err.unsupported': 'This browser does not support the camera (or the page is not served over https). Try another browser or use uploaded photos.',
      'err.generic': 'Could not open the camera. Try again or use uploaded photos.',

      'res.download': 'Download photo',
      'res.retake': 'Retake',
      'res.borderColor': 'Border color',
      'res.frameTitle': 'Pick a decorative frame',
      'res.none': 'None',
      'res.custom': 'Pick another color',
      'res.noFrames': 'The decorative frames could not be loaded. Please check that the “Frames” folder (or the ptb-frames.js file) sits next to ptb.html (with the exact upper/lower case).'
    }
  };

  /* =======================================================
     BỐ CỤC & BỘ LỌC
  ======================================================= */
  const LAYOUTS = {
    single: { shots: 1, cols: 1, rows: 1, cellW: 1100 },
    strip:  { shots: 4, cols: 1, rows: 4, cellW: 720 },
    grid:   { shots: 6, cols: 2, rows: 3, cellW: 560 }
  };

  const FILTERS = [
    { id: 'none',   f: {} },
    { id: 'bright', f: { brightness: 1.08, contrast: 1.05, saturate: 1.25 } },
    { id: 'pastel', f: { sepia: 0.12, saturate: 1.25, hue: -12, brightness: 1.08, contrast: 0.96 } },
    { id: 'film',   f: { sepia: 0.4, contrast: 0.95, saturate: 0.9, brightness: 1.02 } },
    { id: 'bw',     f: { grayscale: 1, contrast: 1.1 } },
    { id: 'dream',  f: { brightness: 1.12, contrast: 0.9, saturate: 1.15 } }
  ];

  /* =======================================================
     KHỞI TẠO
  ======================================================= */
  const root = document.getElementById('ptbRoot');
  if (!root) return;

  /* trang chạy kiểu SPA: dọn bản cũ (tắt camera, hủy vòng lặp) trước khi dựng bản mới */
  if (window.__ptbCleanup) {
    try { window.__ptbCleanup(); } catch (e) {}
  }

  const $ = (id) => document.getElementById(id);
  const els = {
    video: $('ptbVideo'), cam: $('ptbCam'), empty: $('ptbEmpty'), err: $('ptbErr'), errMsg: $('ptbErrMsg'),
    errRetry: $('ptbErrRetry'), errUpload: $('ptbErrUpload'),
    count: $('ptbCount'), flash: $('ptbFlash'), dots: $('ptbDots'),
    main: $('ptbMain'), mainLabel: $('ptbMainLabel'), off: $('ptbOff'), upload: $('ptbUpload'), file: $('ptbFile'),
    thumbs: $('ptbThumbs'), sideHint: $('ptbSideHint'), sideOpts: $('ptbSideOpts'),
    layouts: $('ptbLayouts'),
    out: $('ptbOut'), outCard: $('ptbOutCard'), download: $('ptbDownload'), retake: $('ptbRetake'),
    swatches: $('ptbSwatches'), hex: $('ptbHex'), colorDot: $('ptbColorDot'), frames: $('ptbFrames')
  };

  const state = {
    view: 'home',
    lang: 'vi',
    layout: 'single',
    cam: 'off',            // off | starting | on | error
    errKey: '',
    stream: null,
    busy: false,
    run: 0,
    shotIdx: 0,
    shots: [],
    filter: 'none',
    timer: CFG.timers[0],
    mirror: true,
    frameIdx: -1,          // -1 = không khung
    border: CFG.defaultBorder,
    wasCamOn: false,
    prepared: new Map()    // chỉ số khung → { canvas, w, h, win }
  };

  /* ----- tiện ích ----- */
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const alive = () => root.isConnected;

  const t = (key, vars) => {
    let s = (I18N[state.lang] && I18N[state.lang][key]) || I18N.vi[key] || key;

    if (vars) {
      Object.keys(vars).forEach((k) => { s = s.replace(`{${k}}`, vars[k]); });
    }

    return s;
  };

  /* =======================================================
     NGÔN NGỮ VI / EN
  ======================================================= */
  function applyLang() {
    root.dataset.lang = state.lang;
    document.documentElement.lang = state.lang;

    root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });

    root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
      });
    });

    root.querySelectorAll('.ptb-lang button').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.lang === state.lang);
    });

    document.title = state.lang === 'vi' ? 'Photobooth 📸' : 'Photobooth 📸';

    renderMain();
    renderSide();
    renderErr();
    renderSwatches();
    renderFrameList();
  }

  function setLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'vi';
    try { localStorage.setItem(CFG.langKey, state.lang); } catch (e) {}
    applyLang();
  }

  /* =======================================================
     CÁC MÀN HÌNH
  ======================================================= */
  function setView(v) {
    if (v === 'home') {
      abortShooting();
      stopCamera();
    }

    state.view = v;
    root.dataset.view = v;

    root.querySelectorAll('.ptb-link').forEach((b) => {
      const active = b.dataset.go === 'home' ? v === 'home' : v !== 'home';
      b.classList.toggle('is-active', active);
    });

    root.scrollTop = 0;
  }

  function goCapture() {
    const fromResult = state.view === 'result';
    setView('capture');

    if (fromResult && state.wasCamOn && state.cam !== 'on') startCamera();
  }

  /* =======================================================
     BỐ CỤC + THẺ BÊN PHẢI (bộ lọc, hẹn giờ, lật gương)
  ======================================================= */
  function setLayout(name) {
    if (!LAYOUTS[name]) return;
    state.layout = name;

    els.layouts.querySelectorAll('.ptb-lay').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.layout === name);
    });

    renderMain();
  }

  function filterCss(f) {
    const p = [];

    if (f.brightness != null) p.push(`brightness(${f.brightness})`);
    if (f.contrast != null) p.push(`contrast(${f.contrast})`);
    if (f.saturate != null) p.push(`saturate(${f.saturate})`);
    if (f.grayscale != null) p.push(`grayscale(${f.grayscale})`);
    if (f.sepia != null) p.push(`sepia(${f.sepia})`);
    if (f.hue != null) p.push(`hue-rotate(${f.hue}deg)`);

    return p.length ? p.join(' ') : 'none';
  }

  function currentFilter() {
    return (FILTERS.find((x) => x.id === state.filter) || FILTERS[0]).f;
  }

  function applyPreviewFilter() {
    els.video.style.filter = filterCss(currentFilter());
    els.cam.classList.toggle('is-mirror', state.mirror);
  }

  function renderSide() {
    const on = state.cam === 'on';

    els.sideHint.hidden = on;
    els.sideOpts.hidden = !on;

    if (!on) return;

    const chips = (items, isActive, attr) => items
      .map((it) => `<button type="button" class="ptb-chipbtn${isActive(it) ? ' is-active' : ''}" ${attr(it)}>${it.label}</button>`)
      .join('');

    els.sideOpts.innerHTML = `
      <p class="ptb-opt-title">${t('opt.filters')}</p>
      <div class="ptb-chips">${chips(
        FILTERS.map((f) => ({ id: f.id, label: t('filter.' + f.id) })),
        (it) => it.id === state.filter,
        (it) => `data-filter="${it.id}"`
      )}</div>

      <p class="ptb-opt-title">${t('opt.timer')}</p>
      <div class="ptb-chips">${chips(
        CFG.timers.map((n) => ({ n, label: t('opt.timerS', { n }) })),
        (it) => it.n === state.timer,
        (it) => `data-timer="${it.n}"`
      )}</div>

      <p class="ptb-opt-title">${t('opt.mirror')}</p>
      <div class="ptb-chips">${chips(
        [{ v: 1, label: t('opt.on') }, { v: 0, label: t('opt.off') }],
        (it) => (it.v === 1) === state.mirror,
        (it) => `data-mirror="${it.v}"`
      )}</div>`;
  }

  /* =======================================================
     NÚT CHÍNH
  ======================================================= */
  function renderMain() {
    const L = LAYOUTS[state.layout];
    let label;

    if (state.busy) label = t('main.busy', { i: Math.min(state.shotIdx + 1, L.shots), n: L.shots });
    else if (state.cam === 'starting') label = t('main.starting');
    else if (state.cam === 'on') label = L.shots === 1 ? t('main.shoot1') : t('main.shootN', { n: L.shots });
    else label = t('main.on');

    els.mainLabel.textContent = label;
    els.main.disabled = state.busy || state.cam === 'starting';
    els.off.hidden = state.cam !== 'on' || state.busy;
  }

  function renderDots(total, now) {
    els.dots.innerHTML = '';

    if (total <= 1) return;

    for (let i = 0; i < total; i++) {
      const d = document.createElement('i');
      if (i < now) d.className = 'is-done';
      else if (i === now) d.className = 'is-now';
      els.dots.appendChild(d);
    }
  }

  /* =======================================================
     CAMERA
  ======================================================= */
  function renderErr() {
    const show = state.cam === 'error';

    els.err.hidden = !show;
    els.empty.hidden = show || state.cam === 'on' || state.cam === 'starting';
    els.video.hidden = !(state.cam === 'on' || (state.cam === 'starting' && state.stream));

    if (show) els.errMsg.textContent = t(state.errKey || 'err.generic');
  }

  async function startCamera() {
    if (state.cam === 'starting' || state.cam === 'on') return;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      state.cam = 'error';
      state.errKey = 'err.unsupported';
      renderErr();
      renderMain();
      return;
    }

    state.cam = 'starting';
    renderErr();
    renderMain();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });

      if (!alive()) {
        stream.getTracks().forEach((tr) => tr.stop());
        return;
      }

      state.stream = stream;
      els.video.muted = true;
      els.video.setAttribute('playsinline', '');
      els.video.srcObject = stream;

      try { await els.video.play(); } catch (e) {}

      state.cam = 'on';
      state.wasCamOn = true;
      applyPreviewFilter();
    } catch (e) {
      const name = e && e.name;

      state.cam = 'error';
      state.errKey =
        name === 'NotAllowedError' || name === 'SecurityError' || name === 'PermissionDeniedError' ? 'err.denied' :
        name === 'NotFoundError' || name === 'DevicesNotFoundError' || name === 'OverconstrainedError' ? 'err.notfound' :
        name === 'NotReadableError' || name === 'TrackStartError' || name === 'AbortError' ? 'err.inuse' :
        'err.generic';
    }

    renderErr();
    renderMain();
    renderSide();
  }

  function stopCamera() {
    if (state.stream) {
      state.stream.getTracks().forEach((tr) => tr.stop());
      state.stream = null;
    }

    try { els.video.pause(); } catch (e) {}
    els.video.srcObject = null;

    if (state.cam !== 'error') state.cam = 'off';

    renderErr();
    renderMain();
    renderSide();
  }

  function turnOffByUser() {
    state.wasCamOn = false;
    abortShooting();
    stopCamera();
  }

  /* =======================================================
     BỘ LỌC KHI LƯU ẢNH (có dự phòng cho trình duyệt không hỗ trợ ctx.filter, vd Safari cũ)
  ======================================================= */
  const SUPPORTS_CTX_FILTER = (() => {
    try {
      const g = document.createElement('canvas').getContext('2d');
      return !!g && 'filter' in g;
    } catch (e) {
      return false;
    }
  })();

  function pixelFilter(g, w, h, f) {
    const img = g.getImageData(0, 0, w, h);
    const d = img.data;
    const br = f.brightness != null ? f.brightness : 1;
    const co = f.contrast != null ? f.contrast : 1;
    const sa = f.saturate != null ? f.saturate : 1;
    const gs = f.grayscale || 0;
    const se = f.sepia || 0;

    for (let i = 0; i < d.length; i += 4) {
      let r = d[i] * br;
      let gr = d[i + 1] * br;
      let b = d[i + 2] * br;

      r = (r - 128) * co + 128;
      gr = (gr - 128) * co + 128;
      b = (b - 128) * co + 128;

      let gray = 0.299 * r + 0.587 * gr + 0.114 * b;

      r = gray + (r - gray) * sa;
      gr = gray + (gr - gray) * sa;
      b = gray + (b - gray) * sa;

      if (gs > 0) {
        gray = 0.299 * r + 0.587 * gr + 0.114 * b;
        r += (gray - r) * gs;
        gr += (gray - gr) * gs;
        b += (gray - b) * gs;
      }

      if (se > 0) {
        const tr = 0.393 * r + 0.769 * gr + 0.189 * b;
        const tg = 0.349 * r + 0.686 * gr + 0.168 * b;
        const tb = 0.272 * r + 0.534 * gr + 0.131 * b;

        r += (tr - r) * se;
        gr += (tg - gr) * se;
        b += (tb - b) * se;
      }

      d[i] = clamp(r, 0, 255);
      d[i + 1] = clamp(gr, 0, 255);
      d[i + 2] = clamp(b, 0, 255);
    }

    g.putImageData(img, 0, 0);
  }

  function grabFrame() {
    const v = els.video;
    let w = v.videoWidth || 1280;
    let h = v.videoHeight || 720;

    if (w > 1280) {
      h = Math.round(h * 1280 / w);
      w = 1280;
    }

    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;

    const g = c.getContext('2d', { willReadFrequently: true });
    const f = currentFilter();
    const hasFilter = Object.keys(f).length > 0;

    g.save();

    if (state.mirror) {
      g.translate(w, 0);
      g.scale(-1, 1);
    }

    if (hasFilter && SUPPORTS_CTX_FILTER) g.filter = filterCss(f);

    g.drawImage(v, 0, 0, w, h);
    g.restore();

    if (hasFilter && !SUPPORTS_CTX_FILTER) pixelFilter(g, w, h, f);

    return c;
  }

  /* =======================================================
     CHỤP (đếm ngược → chớp sáng → lưu ảnh)
  ======================================================= */
  function abortShooting() {
    state.run++;
    state.busy = false;
    els.count.classList.remove('is-on');
    els.dots.innerHTML = '';
    renderMain();
  }

  function thumbOf(canvas) {
    const c = document.createElement('canvas');
    c.width = 124;
    c.height = 92;
    drawCover(c.getContext('2d'), canvas, canvas.width, canvas.height, 0, 0, 124, 92);

    const img = document.createElement('img');
    img.alt = '';
    img.src = c.toDataURL('image/jpeg', 0.7);

    return img;
  }

  async function countdown(n, token) {
    for (let i = n; i >= 1; i--) {
      if (token !== state.run || !alive()) return false;

      els.count.textContent = String(i);
      els.count.classList.remove('is-on');
      void els.count.offsetWidth;
      els.count.classList.add('is-on');

      await sleep(1000);
    }

    els.count.classList.remove('is-on');

    return token === state.run && alive();
  }

  function flash() {
    els.flash.classList.remove('is-on');
    void els.flash.offsetWidth;
    els.flash.classList.add('is-on');
  }

  async function shoot() {
    if (state.cam !== 'on' || state.busy) return;

    const L = LAYOUTS[state.layout];
    const token = ++state.run;

    state.busy = true;
    state.shots = [];
    state.shotIdx = 0;
    els.thumbs.innerHTML = '';
    renderMain();

    for (let i = 0; i < L.shots; i++) {
      state.shotIdx = i;
      renderDots(L.shots, i);
      renderMain();

      const wait = i === 0 ? state.timer : Math.min(state.timer, 3);
      const ok = await countdown(wait, token);

      if (!ok) return;

      flash();

      const shot = grabFrame();
      state.shots.push(shot);
      els.thumbs.appendChild(thumbOf(shot));

      renderDots(L.shots, i + 1);

      await sleep(i < L.shots - 1 ? 750 : 450);

      if (token !== state.run || !alive()) return;
    }

    state.busy = false;
    els.dots.innerHTML = '';

    await goResult();
  }

  /* ----- dùng ảnh tải lên thay cho camera ----- */
  function loadImageFile(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();

      img.onload = () => {
        let w = img.naturalWidth;
        let h = img.naturalHeight;

        if (w > 1600) {
          h = Math.round(h * 1600 / w);
          w = 1600;
        }

        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);

        URL.revokeObjectURL(url);
        resolve(c);
      };

      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('image'));
      };

      img.src = url;
    });
  }

  async function useUploaded(files) {
    const list = Array.from(files || []).filter((f) => /^image\//.test(f.type));

    if (!list.length) return;

    const need = LAYOUTS[state.layout].shots;
    const canvases = [];

    for (const f of list.slice(0, need)) {
      try { canvases.push(await loadImageFile(f)); } catch (e) {}
    }

    if (!canvases.length) return;

    /* ít ảnh hơn số ô -> lặp lại cho đủ */
    state.shots = [];
    for (let i = 0; i < need; i++) state.shots.push(canvases[i % canvases.length]);

    els.thumbs.innerHTML = '';
    state.shots.slice(0, 6).forEach((s) => els.thumbs.appendChild(thumbOf(s)));

    abortShooting();
    stopCamera();
    state.wasCamOn = false;

    await goResult();
  }

  /* =======================================================
     KHUNG TRANG TRÍ: tìm "ô trống" trong khung rồi đặt ảnh vào
  ======================================================= */
  function drawCover(g, src, sw, sh, dx, dy, dw, dh) {
    const s = Math.max(dw / sw, dh / sh);
    const cw = dw / s;
    const ch = dh / s;

    g.drawImage(src, (sw - cw) / 2, (sh - ch) / 2, cw, ch, dx, dy, dw, dh);
  }

  /* Khung có ô TRONG SUỐT -> dùng luôn. Khung có ô TRẮNG đặc -> tự khoét thủng.
     Trả về { canvas, w, h, win:{x,y,w,h} } */
  function prepareFrame(img) {
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    const c = document.createElement('canvas');

    c.width = w;
    c.height = h;

    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0);

    const id = g.getImageData(0, 0, w, h);
    const d = id.data;
    const isHole = (p) => d[p * 4 + 3] < 16;
    const isWhite = (p) => d[p * 4 + 3] > 200 && d[p * 4] > 238 && d[p * 4 + 1] > 238 && d[p * 4 + 2] > 238;

    const cx = w >> 1;
    const cy = h >> 1;
    let test = null;
    let seed = -1;

    if (isHole(cy * w + cx)) {
      test = isHole;
      seed = cy * w + cx;
    } else {
      /* tìm ô trong suốt gần tâm nhất */
      let best = Infinity;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const p = y * w + x;

          if (isHole(p)) {
            const dist = (x - cx) * (x - cx) + (y - cy) * (y - cy);
            if (dist < best) { best = dist; seed = p; }
          }
        }
      }

      if (seed >= 0 && best < Math.pow(Math.min(w, h) * 0.35, 2)) {
        test = isHole;
      } else if (isWhite(cy * w + cx)) {
        test = isWhite;
        seed = cy * w + cx;
      } else {
        seed = -1;
      }
    }

    let win = null;

    if (seed >= 0 && test) {
      const seen = new Uint8Array(w * h);
      const stack = new Int32Array(w * h);
      let sp = 0;
      let area = 0;
      let minX = w, minY = h, maxX = 0, maxY = 0;

      stack[sp++] = seed;
      seen[seed] = 1;

      while (sp) {
        const p = stack[--sp];
        const x = p % w;
        const y = (p - x) / w;

        area++;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;

        if (x > 0 && !seen[p - 1] && test(p - 1)) { seen[p - 1] = 1; stack[sp++] = p - 1; }
        if (x < w - 1 && !seen[p + 1] && test(p + 1)) { seen[p + 1] = 1; stack[sp++] = p + 1; }
        if (y > 0 && !seen[p - w] && test(p - w)) { seen[p - w] = 1; stack[sp++] = p - w; }
        if (y < h - 1 && !seen[p + w] && test(p + w)) { seen[p + w] = 1; stack[sp++] = p + w; }
      }

      const ratio = area / (w * h);

      if (ratio > 0.05 && ratio < 0.92) {
        win = { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 };

        /* ô trắng đặc: khoét thành trong suốt (nở thêm 1px để không còn viền trắng) */
        if (test === isWhite) {
          for (let p = 0; p < w * h; p++) {
            if (!seen[p]) continue;

            const x = p % w;
            const y = (p - x) / w;

            for (let dy = -1; dy <= 1; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                const nx = x + dx;
                const ny = y + dy;

                if (nx >= 0 && nx < w && ny >= 0 && ny < h) d[(ny * w + nx) * 4 + 3] = 0;
              }
            }
          }

          g.putImageData(id, 0, 0);
        }
      }
    }

    /* không tìm được ô -> giả định ô nằm giữa, đặt ảnh lên TRÊN khung */
    if (!win) {
      win = { x: Math.round(w * 0.06), y: Math.round(h * 0.06), w: Math.round(w * 0.88), h: Math.round(h * 0.78) };
    }

    return { canvas: c, w, h, win };
  }

  /* Dự phòng: nạp file ptb-frames.js (khung nhúng sẵn) đúng 1 lần, chỉ khi thư mục Frames/ lỗi */
  let embeddedPromise = null;

  function loadEmbeddedFrames() {
    if (window.PTB_FRAME_DATA) return Promise.resolve(window.PTB_FRAME_DATA);
    if (!CFG.embeddedFrames) return Promise.resolve(null);

    if (!embeddedPromise) {
      embeddedPromise = new Promise((resolve) => {
        const sc = document.createElement('script');

        sc.src = CFG.embeddedFrames;
        sc.onload = () => resolve(window.PTB_FRAME_DATA || null);
        sc.onerror = () => resolve(null);
        document.head.appendChild(sc);
      });
    }

    return embeddedPromise;
  }

  function loadFrameImage(src) {
    const tryLoad = (url) => new Promise((resolve, reject) => {
      const img = new Image();

      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('frame'));
      img.src = url;
    });

    return tryLoad(src).catch(async (err) => {
      const data = await loadEmbeddedFrames();

      if (data && data[src]) return tryLoad(data[src]);

      throw err;
    });
  }

  async function ensureFrame(i) {
    if (i < 0) return null;
    if (state.prepared.has(i)) return state.prepared.get(i);

    try {
      const img = await loadFrameImage(CFG.frames[i].src);
      const f = prepareFrame(img);
      state.prepared.set(i, f);
      return f;
    } catch (e) {
      state.prepared.set(i, null);
      return null;
    }
  }

  /* =======================================================
     GHÉP ẢNH THÀNH THÀNH PHẨM
  ======================================================= */
  function luminance(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex);

    if (!m) return 1;

    const n = parseInt(m[1], 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;

    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }

  function roundRectPath(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function dateText() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');

    return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}`;
  }

  async function renderOut() {
    const L = LAYOUTS[state.layout];
    const frame = await ensureFrame(state.frameIdx);

    if (!alive()) return;

    const cw = L.cellW;
    const ch = frame ? Math.round(cw * frame.h / frame.w) : Math.round(cw * 0.75);
    const m = Math.max(14, Math.round(cw * 0.04));
    const footerOn = L.shots > 1 && (CFG.footerText || CFG.showDate);
    const footer = footerOn ? Math.round(cw * 0.13) : 0;
    const W = L.cols * cw + (L.cols + 1) * m;
    const H = L.rows * ch + (L.rows + 1) * m + footer;

    const c = els.out;
    c.width = W;
    c.height = H;

    const g = c.getContext('2d');
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';

    g.fillStyle = state.border;
    g.fillRect(0, 0, W, H);

    for (let i = 0; i < L.shots; i++) {
      const col = i % L.cols;
      const row = Math.floor(i / L.cols);
      const x = m + col * (cw + m);
      const y = m + row * (ch + m);
      const shot = state.shots[i % Math.max(1, state.shots.length)];

      if (!shot) continue;

      if (frame) {
        const k = cw / frame.w;
        const bleed = 2;

        drawCover(
          g, shot, shot.width, shot.height,
          x + (frame.win.x - bleed) * k,
          y + (frame.win.y - bleed) * k,
          (frame.win.w + bleed * 2) * k,
          (frame.win.h + bleed * 2) * k
        );

        g.drawImage(frame.canvas, x, y, cw, ch);
      } else {
        g.save();
        roundRectPath(g, x, y, cw, ch, Math.round(cw * 0.03));
        g.clip();
        drawCover(g, shot, shot.width, shot.height, x, y, cw, ch);
        g.restore();
      }
    }

    if (footerOn) {
      const parts = [];

      if (CFG.footerText) parts.push(CFG.footerText);
      if (CFG.showDate) parts.push(dateText());

      g.fillStyle = luminance(state.border) > 0.6 ? '#4b4f86' : '#ffffff';
      g.font = `800 ${Math.round(footer * 0.4)}px 'Baloo 2', 'Nunito', sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(parts.join('   ·   '), W / 2, H - footer / 2 - m * 0.2);
    }

    els.outCard.classList.toggle('is-tall', L.rows >= 3);
  }

  /* =======================================================
     MÀN HÌNH KẾT QUẢ: khung + màu viền + tải về
  ======================================================= */
  function renderSwatches() {
    const list = CFG.swatches.slice();

    els.swatches.innerHTML = '';

    list.forEach((color) => {
      const b = document.createElement('button');

      b.type = 'button';
      b.className = 'ptb-sw' + (color.toLowerCase() === state.border.toLowerCase() ? ' is-active' : '');
      b.style.background = color;
      b.dataset.color = color;
      b.setAttribute('aria-label', color);
      els.swatches.appendChild(b);
    });

    const plus = document.createElement('label');

    plus.className = 'ptb-sw ptb-sw-plus';
    plus.title = t('res.custom');
    plus.innerHTML = '+<input type="color" aria-label="' + t('res.custom') + '">';

    const input = plus.querySelector('input');

    input.value = /^#[0-9a-f]{6}$/i.test(state.border) ? state.border : '#ffffff';
    input.addEventListener('input', () => setBorder(input.value));

    els.swatches.appendChild(plus);

    els.hex.textContent = state.border.toUpperCase();
    els.colorDot.style.background = state.border;
  }

  function setBorder(color) {
    state.border = color;
    renderSwatches();
    renderOut();
  }

  function renderFrameList() {
    els.frames.innerHTML = '';

    const none = document.createElement('button');

    none.type = 'button';
    none.className = 'ptb-frame is-none' + (state.frameIdx === -1 ? ' is-active' : '');
    none.dataset.frame = '-1';
    none.innerHTML =
      '<span class="ptb-thumb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg></span>' +
      `<span>${t('res.none')}</span>`;

    els.frames.appendChild(none);

    CFG.frames.forEach((fr, i) => {
      const b = document.createElement('button');

      b.type = 'button';
      b.className = 'ptb-frame' + (state.frameIdx === i ? ' is-active' : '');
      b.dataset.frame = String(i);
      b.setAttribute('aria-label', fr.name || `Frame ${i + 1}`);

      const th = document.createElement('span');
      th.className = 'ptb-thumb';

      const im = document.createElement('img');
      im.alt = '';
      im.loading = 'lazy';
      im.src = fr.src;
      im.onerror = async () => {
        /* lần lỗi đầu: thử dùng khung nhúng sẵn trong ptb-frames.js */
        if (!im.dataset.fallback) {
          im.dataset.fallback = '1';

          const data = await loadEmbeddedFrames();

          if (data && data[fr.src]) {
            im.src = data[fr.src];
            return;
          }
        }

        b.remove();
        console.warn('[PTB] Không tải được khung:', fr.src, '→ kiểm tra thư mục "Frames" nằm cạnh ptb.html (GitHub Pages phân biệt chữ hoa/thường).');
        checkNoFrames();
      };

      th.appendChild(im);
      b.appendChild(th);
      els.frames.appendChild(b);
    });
  }

  /* nếu tất cả khung đều lỗi -> hiện dòng nhắc ngay trong thẻ để dễ tìm nguyên nhân */
  function checkNoFrames() {
    const left = els.frames.querySelectorAll('.ptb-frame:not(.is-none)').length;
    let note = els.frames.querySelector('.ptb-frames-note');

    if (left > 0) {
      if (note) note.remove();
      return;
    }

    if (!CFG.frames.length) return;

    if (!note) {
      note = document.createElement('p');
      note.className = 'ptb-frames-note';
      els.frames.appendChild(note);
    }

    note.textContent = t('res.noFrames');
  }

  async function selectFrame(i) {
    state.frameIdx = i;

    els.frames.querySelectorAll('.ptb-frame').forEach((b) => {
      b.classList.toggle('is-active', Number(b.dataset.frame) === i);
    });

    await renderOut();
  }

  async function goResult() {
    state.wasCamOn = state.cam === 'on' || state.wasCamOn;
    stopCamera();
    setView('result');

    renderSwatches();
    renderFrameList();

    await renderOut();
  }

  function download() {
    els.out.toBlob((blob) => {
      if (!blob) return;

      const d = new Date();
      const p = (n) => String(n).padStart(2, '0');
      const name = `ptb-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}.png`;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');

      a.href = url;
      a.download = name;
      a.click();

      setTimeout(() => URL.revokeObjectURL(url), 5000);
    }, 'image/png');
  }

  /* =======================================================
     STICKER (để trống thì chỉ chừa chỗ)
  ======================================================= */
  function mountSticker(el, src) {
    el.innerHTML = '';

    if (!src) return;

    const img = document.createElement('img');

    img.alt = '';
    img.src = src;
    img.draggable = false;
    img.onerror = () => img.remove();
    el.appendChild(img);
  }

  /* =======================================================
     SỰ KIỆN
  ======================================================= */
  root.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) {
      const v = go.dataset.go;

      if (v === 'capture') goCapture();
      else setView('home');

      return;
    }

    const lang = e.target.closest('.ptb-lang button');
    if (lang) { setLang(lang.dataset.lang); return; }

    const lay = e.target.closest('.ptb-lay');
    if (lay && !state.busy) { setLayout(lay.dataset.layout); return; }

    const chip = e.target.closest('.ptb-chipbtn');
    if (chip) {
      if (chip.dataset.filter) state.filter = chip.dataset.filter;
      if (chip.dataset.timer) state.timer = Number(chip.dataset.timer);
      if (chip.dataset.mirror) state.mirror = chip.dataset.mirror === '1';

      applyPreviewFilter();
      renderSide();
      return;
    }

    const fr = e.target.closest('.ptb-frame');
    if (fr) { selectFrame(Number(fr.dataset.frame)); return; }

    const sw = e.target.closest('.ptb-sw[data-color]');
    if (sw) { setBorder(sw.dataset.color); }
  });

  els.main.addEventListener('click', () => {
    if (state.cam === 'on') shoot();
    else startCamera();
  });

  els.errRetry.addEventListener('click', () => {
    state.cam = 'off';
    startCamera();
  });

  const pickFile = () => els.file.click();
  els.upload.addEventListener('click', pickFile);
  els.errUpload.addEventListener('click', pickFile);

  els.file.addEventListener('change', () => {
    useUploaded(els.file.files);
    els.file.value = '';
  });

  els.off.addEventListener('click', turnOffByUser);
  els.download.addEventListener('click', download);

  els.retake.addEventListener('click', () => {
    els.thumbs.innerHTML = '';
    state.shots = [];
    goCapture();

    if (!state.wasCamOn) return;
  });

  const onKey = (e) => {
    if (!alive() || state.view !== 'capture') return;

    if (e.key === 'Escape' && state.busy) {
      abortShooting();
      return;
    }

    if ((e.key === ' ' || e.code === 'Space') && state.cam === 'on' && !state.busy) {
      const tag = (e.target && e.target.tagName) || '';

      if (tag === 'INPUT' || tag === 'BUTTON' || tag === 'TEXTAREA') return;

      e.preventDefault();
      shoot();
    }
  };

  document.addEventListener('keydown', onKey);

  /* ----- dọn dẹp khi rời trang (trang chuyển kiểu SPA không tải lại) ----- */
  const watch = setInterval(() => {
    if (!alive()) cleanup();
  }, 800);

  function cleanup() {
    clearInterval(watch);
    state.run++;
    state.busy = false;

    if (state.stream) state.stream.getTracks().forEach((tr) => tr.stop());

    state.stream = null;
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('pagehide', cleanup);

    if (window.__ptbCleanup === cleanup) window.__ptbCleanup = null;
  }

  window.__ptbCleanup = cleanup;
  window.addEventListener('pagehide', cleanup);

  /* =======================================================
     KHỞI ĐỘNG
  ======================================================= */
  mountSticker($('ptbStickerHero'), CFG.stickerHero);
  mountSticker($('ptbStickerSide'), CFG.stickerSide);

  let startLang = 'vi';

  try {
    const saved = localStorage.getItem(CFG.langKey);
    if (saved === 'vi' || saved === 'en') startLang = saved;
  } catch (e) {}

  state.lang = startLang;
  setLayout('single');
  applyLang();
  setView('home');

  /* nạp sẵn font tiêu đề để chữ ở cuối dải ảnh đúng font */
  if (document.fonts && document.fonts.load) {
    document.fonts.load("800 20px 'Baloo 2'").catch(() => {});
  }
})();
