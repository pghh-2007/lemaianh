let isTransitioning = false;

const washiColors = [
  'rgba(255, 184, 206, 0.96)',
  'rgba(124, 224, 234, 0.96)',
  'rgba(255, 236, 153, 0.96)',
  'rgba(187, 247, 208, 0.96)',
  'rgba(221, 214, 254, 0.96)'
];

function fetchFreshPage(url) {
  const cacheBusterUrl =
    url + (url.includes('?') ? '&' : '?') + 't=' + Date.now();

  return fetch(cacheBusterUrl, {
    cache: 'no-cache',
    headers: {
      'Pragma': 'no-cache',
      'Cache-Control': 'no-cache'
    }
  })
    .then(res => res.text())
    .catch(() => null);
}

function isMainPage(url) {
  if (!url) return false;

  const pageName = url
    .split('/')
    .pop()
    .split('?')[0]
    .split('#')[0];

  return (
    pageName === '' ||
    pageName === 'index.html' ||
    pageName === 'main.html'
  );
}

function getTargetUrl(targetLink) {
  const href = targetLink.getAttribute('href');

  if (
    href &&
    (
      href.includes('album.html') ||
      href.includes('diary.html') ||
      href.includes('ptb.html') ||
      href.includes('wishlist.html') ||
      isMainPage(href)
    )
  ) {
    return href;
  }

  const className = targetLink.className || '';
  const idName = targetLink.id || '';
  const textContent =
    (targetLink.textContent || '').toLowerCase();

  if (
    className.includes('faceid') ||
    idName.includes('faceid') ||
    textContent.includes('face id') ||
    textContent.includes('faceid')
  ) {
    return 'album.html';
  }

  if (
    className.includes('lovebook') ||
    idName.includes('lovebook') ||
    textContent.includes('lovebook')
  ) {
    return 'diary.html';
  }

  if (
    className.includes('photobooth') ||
    idName.includes('photobooth') ||
    textContent.includes('photobooth')
  ) {
    return 'ptb.html';
  }

  if (
    className.includes('sketchpad') ||
    idName.includes('sketchpad') ||
    textContent.includes('sketchpad')
  ) {
    return 'wishlist.html';
  }

  return href;
}

function normalizeHref(href) {
  try {
    const u = new URL(href, window.location.href);

    /* File cùng domain: chỉ so pathname (bỏ ?v=... cache-buster).
       File ngoài domain (Google Fonts...): phải so TOÀN BỘ URL gồm cả
       query. Trước đây chỉ so pathname nên mọi link Google Fonts đều có
       pathname "/css2" và bị coi là "giống nhau" -> link font của trang
       diary (có Noto Serif) không bao giờ được nạp khi đi từ index sang. */
    return u.origin === window.location.origin ? u.pathname : u.href;
  } catch (e) {
    return href;
  }
}

function syncHeadStylesheets(newDoc) {
  const currentLinks = Array.from(
    document.querySelectorAll('link[rel="stylesheet"]')
  );

  const newLinks = Array.from(
    newDoc.querySelectorAll('link[rel="stylesheet"]')
  );

  const newHrefs = newLinks
    .map(l => normalizeHref(l.getAttribute('href')))
    .filter(Boolean);

  const currentHrefs = currentLinks
    .map(l => normalizeHref(l.getAttribute('href')))
    .filter(Boolean);

  const cssPromises = [];

  currentLinks.forEach(link => {
    /* link có data-keep (music.css) luôn được giữ lại */
    if (link.hasAttribute('data-keep')) return;

    const hrefAttr = link.getAttribute('href');

    if (!hrefAttr) return;

    const href = normalizeHref(hrefAttr);

    if (!newHrefs.includes(href)) {
      link.remove();
    }
  });

  newLinks.forEach(link => {
    const hrefAttr = link.getAttribute('href');

    if (!hrefAttr) return;

    const href = normalizeHref(hrefAttr);

    if (!currentHrefs.includes(href)) {
      const newLink = document.createElement('link');

      newLink.rel = 'stylesheet';
      newLink.href = hrefAttr;

      cssPromises.push(
        new Promise(resolve => {
          newLink.onload = resolve;
          newLink.onerror = resolve;
        })
      );

      document.head.appendChild(newLink);
    }
  });

  const safetyTimeout =
    new Promise(resolve => setTimeout(resolve, 900));

  return Promise.race([
    Promise.all(cssPromises),
    safetyTimeout
  ]);
}

async function executePageScripts() {
  const scripts = Array.from(
    document.body.querySelectorAll('script')
  );

  for (const script of scripts) {
    if (script.src) {
      const fileName = script.src
        .split('/')
        .pop()
        .split('?')[0]
        .split('#')[0];

      if (fileName === 'script.js' || fileName === 'music.js') {
        script.remove();
        continue;
      }
    }

    const newScript = document.createElement('script');

    Array.from(script.attributes).forEach(attr => {
      if (attr.name !== 'src') {
        newScript.setAttribute(
          attr.name,
          attr.value
        );
      }
    });

    newScript.async = false;

    const loadPromise = script.src
      ? new Promise(resolve => {
          newScript.onload = resolve;
          newScript.onerror = resolve;
        })
      : Promise.resolve();

    if (script.src) {
      newScript.src =
        script.src +
        (script.src.includes('?') ? '&' : '?') +
        'v=' +
        Date.now();
    }

    script.parentNode.replaceChild(
      newScript,
      script
    );

    if (script.src) {
      await Promise.race([
        loadPromise,
        new Promise(r => setTimeout(r, 600))
      ]);
    }
  }

  window.dispatchEvent(
    new Event('DOMContentLoaded')
  );

  window.dispatchEvent(
    new Event('load')
  );
}

function initApp() {
  const path = window.location.pathname;

  if (
    path.includes('album') ||
    document.getElementById('photoStage')
  ) {
    if (
      typeof window.initAlbumApp === 'function'
    ) {
      window.initAlbumApp();
    } else {
      const stage =
        document.getElementById('photoStage');

      if (
        stage &&
        !stage.dataset.bound
      ) {
        stage.dataset.bound = 'true';

        stage.addEventListener(
          'click',
          e => {
            const card =
              e.target.closest('.photo-card');

            if (card) {
              card.classList.toggle(
                'flipped'
              );
            }
          }
        );
      }
    }
  }
}

/* =========================================================
   VÀO ALBUM / PHOTOBOOTH / SKETCHPAD — BĂNG WASHI DÁN KÍN MÀN HÌNH
   (một phần của bộ hiệu ứng "sổ lưu niệm", xem khối SCRAPBOOK bên dưới)
========================================================= */
function playWashiTapeCoverTransition(targetUrl) {
  const pagePromise = fetchFreshPage(targetUrl);

  let newDoc = null;

  const parsedPromise = pagePromise.then(htmlText => {
    if (!htmlText) return null;

    newDoc = new DOMParser().parseFromString(htmlText, 'text/html');

    return htmlText;
  });

  const tape = buildTapeOverlay();

  document.body.appendChild(tape.overlay);
  scrapActivate(tape);

  setTimeout(async () => {
    try {
      const htmlText = await parsedPromise;

      if (htmlText && newDoc) {
        tape.overlay.classList.add('is-full');

        await syncHeadStylesheets(newDoc);

        document.title = newDoc.title;
        document.body.innerHTML = newDoc.body.innerHTML;
        document.body.appendChild(tape.overlay);

        history.pushState({}, '', targetUrl);

        await executePageScripts();

        initApp();
      } else {
        window.location.href = targetUrl;
        return;
      }

      scrapPeel(tape, () => {
        tape.overlay.remove();
        isTransitioning = false;
      });
    } catch (err) {
      isTransitioning = false;
      window.location.href = targetUrl;
    }
  }, tape.coverMs + 100);
}

/* =========================================================
   HIỆU ỨNG CŨ KHI CÁC TRANG KHÁC QUAY VỀ TRANG CHÍNH
   Giữ nguyên để không làm hỏng các transition cũ.
========================================================= */

function playReturnMainTransition(targetUrl) {
  const pagePromise =
    fetchFreshPage(targetUrl);

  let newDoc = null;

  const parsedPromise =
    pagePromise.then(htmlText => {
      if (!htmlText) return null;

      const parser =
        new DOMParser();

      newDoc =
        parser.parseFromString(
          htmlText,
          'text/html'
        );

      return htmlText;
    });

  if (
    !document.getElementById(
      'return-transition-style'
    )
  ) {
    const style =
      document.createElement('style');

    style.id =
      'return-transition-style';

    style.innerHTML = `
      .dream-wipe-overlay {
        position: fixed;
        inset: 0;
        z-index: 999999;
        pointer-events: none;
        display: flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
      }

      .dream-wipe-panel {
        position: absolute;
        top: 0;
        width: 51vw;
        height: 100vh;
        background: #ffb8ce;
        background-image:
          radial-gradient(
            rgba(255,255,255,.4) 2.5px,
            transparent 2.5px
          );
        background-size: 20px 20px;
        transition:
          transform .7s
          cubic-bezier(.77,0,.175,1);
        will-change: transform;
        box-shadow:
          0 0 20px rgba(0,0,0,.1);
      }

      .dream-wipe-left {
        left: 0;
        transform:
          translateX(-100%);
        border-right:
          4px dashed rgba(255,255,255,.9);
      }

      .dream-wipe-right {
        right: 0;
        transform:
          translateX(100%);
        border-left:
          4px dashed rgba(255,255,255,.9);
      }

      .dream-wipe-overlay.closing
      .dream-wipe-left {
        transform:
          translateX(0);
      }

      .dream-wipe-overlay.closing
      .dream-wipe-right {
        transform:
          translateX(0);
      }

      .dream-wipe-heart {
        position: relative;
        z-index: 10;
        transform: scale(0);
        transition:
          transform .6s
          cubic-bezier(
            .175,.885,.32,1.275
          );
        filter:
          drop-shadow(
            0 8px 16px
            rgba(0,0,0,.15)
          );
      }

      .dream-wipe-overlay.closing
      .dream-wipe-heart {
        transform:
          scale(1)
          rotate(-8deg);
        transition-delay: .4s;
        animation:
          heartBeat .8s
          infinite alternate
          1s ease-in-out;
      }

      .dream-wipe-overlay.opening
      .dream-wipe-left {
        transform:
          translateX(-100%);
        transition-delay: .3s;
      }

      .dream-wipe-overlay.opening
      .dream-wipe-right {
        transform:
          translateX(100%);
        transition-delay: .3s;
      }

      .dream-wipe-overlay.opening
      .dream-wipe-heart {
        transform:
          scale(0)
          rotate(15deg);
        transition-delay: 0s;
        animation: none;
      }

      @keyframes heartBeat {
        0% {
          transform:
            scale(1)
            rotate(-8deg);
        }

        100% {
          transform:
            scale(1.15)
            rotate(-8deg);
        }
      }
    `;

    document.head.appendChild(
      style
    );
  }

  const overlay =
    document.createElement('div');

  overlay.className =
    'dream-wipe-overlay';

  const panelLeft =
    document.createElement('div');

  panelLeft.className =
    'dream-wipe-panel dream-wipe-left';

  const panelRight =
    document.createElement('div');

  panelRight.className =
    'dream-wipe-panel dream-wipe-right';

  const heart =
    document.createElement('div');

  heart.className =
    'dream-wipe-heart';

  heart.innerHTML = `
    <svg
      viewBox="0 0 32 32"
      width="140"
      height="140"
    >
      <path
        d="
          M16,28.261
          c0,0-14-7.926-14-17.046
          c0-4.005,3.245-7.25,
          7.25-7.25
          c2.253,0,4.265,1.037,
          5.556,2.657
          c.485,.612,1.903,.612,
          2.388,0
          c1.29-1.619,3.303-2.657,
          5.556-2.657
          c4.005,0,7.25,3.245,
          7.25,7.25
          C30,20.335,16,28.261,
          16,28.261z
        "
        fill="#ff7ea5"
        stroke="#ffffff"
        stroke-width="2"
        stroke-linejoin="round"
      />
    </svg>
  `;

  overlay.appendChild(
    panelLeft
  );

  overlay.appendChild(
    panelRight
  );

  overlay.appendChild(
    heart
  );

  document.body.appendChild(
    overlay
  );

  requestAnimationFrame(() => {
    overlay.classList.add(
      'closing'
    );
  });

  setTimeout(
    async () => {
      try {
        const htmlText =
          await parsedPromise;

        if (
          htmlText &&
          newDoc
        ) {
          await syncHeadStylesheets(
            newDoc
          );

          document.title =
            newDoc.title;

          document.body.innerHTML =
            newDoc.body.innerHTML;

          document.body.appendChild(
            overlay
          );

          history.pushState(
            {},
            '',
            targetUrl
          );

          await executePageScripts();

          initApp();

          requestAnimationFrame(
            () => {
              overlay.classList.remove(
                'closing'
              );

              overlay.classList.add(
                'opening'
              );
            }
          );

          setTimeout(() => {
            overlay.remove();
            isTransitioning = false;
          }, 1000);

        } else {
          window.location.href =
            targetUrl;
        }

      } catch (err) {
        isTransitioning = false;
        window.location.href =
          targetUrl;
      }

    },
    1100
  );
}

/* =========================================================
   TRANG INDEX — GIÓ THỔI LÁ BAY
========================================================= */

function playDiaryWindRevealOnMainPage() {
  if (
    sessionStorage.getItem(
      'diaryReturnWindReveal'
    ) !== '1'
  ) {
    return;
  }

  sessionStorage.removeItem(
    'diaryReturnWindReveal'
  );

  const style =
    document.createElement('style');

  style.id =
    'diary-wind-reveal-style';

  style.textContent = `
    .diary-wind-reveal-overlay {
      position: fixed;
      inset: 0;
      z-index: 2147483647;
      overflow: hidden;
      pointer-events: none;
      background: #cdb99d;
    }

    .diary-wind-reveal-leaf {
      position: absolute;
      left: var(--x);
      top: var(--y);
      width: var(--w);
      height: var(--h);

      border-radius:
        100% 0 100% 0;

      background:
        var(--color);

      box-shadow:
        0 2px 5px
        rgba(92,70,48,.15);

      transform:
        rotate(var(--r));

      opacity: 1;

      will-change:
        transform,
        opacity;
    }

    .diary-wind-reveal-leaf::before {
      content: "";
      position: absolute;
      left: 50%;
      top: 7%;
      width: 2px;
      height: 86%;

      border-radius: 999px;

      background:
        rgba(103,77,51,.18);

      transform:
        translateX(-50%)
        rotate(-30deg);
    }

    .diary-wind-reveal-overlay.is-blowing
    .diary-wind-reveal-leaf {
      animation:
        diaryWindReveal
        var(--duration)
        cubic-bezier(.12,.72,.18,1)
        var(--delay)
        forwards;
    }

    @keyframes diaryWindReveal {
      0% {
        opacity: 1;

        transform:
          translate3d(0,0,0)
          rotate(var(--r));
      }

      35% {
        opacity: 1;
      }

      100% {
        opacity: 0;

        transform:
          translate3d(
            var(--tx),
            var(--ty),
            0
          )
          rotate(var(--end-r));
      }
    }
  `;

  document.head.appendChild(
    style
  );

  const overlay =
    document.createElement('div');

  overlay.className =
    'diary-wind-reveal-overlay';

  const colors = [
    '#c7b093',
    '#ceb99e',
    '#d5c1a7',
    '#c3aa8c',
    '#dcc9ae',
    '#c9b497',
    '#d2bda0'
  ];

  const width =
    window.innerWidth;

  const height =
    window.innerHeight;

  const count =
    Math.max(
      190,
      Math.ceil(
        (width * height) / 4200
      )
    );

  for (
    let i = 0;
    i < count;
    i++
  ) {
    const leaf =
      document.createElement('div');

    leaf.className =
      'diary-wind-reveal-leaf';

    const w =
      42 + Math.random() * 30;

    const h =
      28 + Math.random() * 18;

    leaf.style.setProperty(
      '--x',
      `${Math.random() * width - w / 2}px`
    );

    leaf.style.setProperty(
      '--y',
      `${Math.random() * height - h / 2}px`
    );

    leaf.style.setProperty(
      '--w',
      `${w}px`
    );

    leaf.style.setProperty(
      '--h',
      `${h}px`
    );

    leaf.style.setProperty(
      '--color',
      colors[
        i % colors.length
      ]
    );

    leaf.style.setProperty(
      '--r',
      `${Math.random() * 360 - 180}deg`
    );

    leaf.style.setProperty(
      '--tx',
      `${
        width * .85 +
        220 +
        Math.random() * 520
      }px`
    );

    leaf.style.setProperty(
      '--ty',
      `${
        (Math.random() - .5) *
        height *
        .9
      }px`
    );

    leaf.style.setProperty(
      '--end-r',
      `${
        Math.random() * 1500 -
        750
      }deg`
    );

    leaf.style.setProperty(
      '--duration',
      `${.72 + Math.random() * .48}s`
    );

    leaf.style.setProperty(
      '--delay',
      `${Math.random() * .18}s`
    );

    overlay.appendChild(
      leaf
    );
  }

  document.body.appendChild(
    overlay
  );

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      overlay.classList.add(
        'is-blowing'
      );
    });
  });

  setTimeout(() => {
    overlay.remove();
    style.remove();
  }, 1550);
}

/* =========================================================
   TRANSITION MỞ BÌA SỔ (index -> diary)
   1) Cuốn sổ đóng bật ra giữa màn hình.
   2) Phóng to dần tới khi bìa che kín màn hình.
   3) Lúc đó mới đổi trang (người dùng không thấy).
   4) Bìa lật mở quanh gáy bên trái, để lộ trang diary.
========================================================= */

function isDiaryUrl(url) {
  return !!url && url.includes('diary.html');
}

function bookOpenWait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* Chờ diary.js dựng xong sách + font nạp xong rồi mới mở bìa,
   để không lộ cảnh trang đang dựng dở hoặc chữ đổi font. */
async function waitForDiaryBook(timeout = 2600) {
  const start = Date.now();

  while (Date.now() - start < timeout) {
    if (document.querySelector('#book .page')) break;
    await bookOpenWait(60);
  }

  try {
    if (document.fonts && document.fonts.ready) {
      await Promise.race([document.fonts.ready, bookOpenWait(600)]);
    }
  } catch (_) {}

  await bookOpenWait(150);
}

function playBookOpenTransition(targetUrl) {
  const reduceMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Người bật "giảm chuyển động": dùng transition cũ, đơn giản hơn. */
  if (reduceMotion) {
    playWashiTapeCoverTransition(targetUrl);
    return;
  }

  let newDoc = null;

  const parsedPromise = fetchFreshPage(targetUrl).then(htmlText => {
    if (!htmlText) return null;
    newDoc = new DOMParser().parseFromString(htmlText, 'text/html');
    return htmlText;
  });

  /* Kích cỡ cuốn sổ "nhỏ" và hệ số phóng để bìa che kín màn hình. */
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const bh = Math.round(vh * 0.62);
  const bw = Math.min(Math.round(bh * 0.76), Math.round(vw * 0.8));
  const fullScale = Math.max(vw / bw, vh / bh) * 1.015;

  const overlay = document.createElement('div');
  overlay.className = 'bookopen-overlay';
  overlay.innerHTML = `
    <div class="bookopen-desk"></div>
    <div class="bookopen-shade"></div>
    <div class="bookopen-stage">
      <div class="bookopen-cover">
        <div class="bookopen-face bookopen-front">
          <div class="bo-stars">✦　⋆　✧</div>
          <div class="bo-ribbon"></div>
          <div class="bo-card">
            <div class="bo-small">MY LITTLE</div>
            <div class="bo-title">Diary</div>
            <div class="bo-heart">♡</div>
            <div class="bo-small">memories &amp; little things</div>
          </div>
          <span class="bo-flower bo-flower-a">✿</span>
          <span class="bo-flower bo-flower-b">✿</span>
        </div>
        <div class="bookopen-face bookopen-back"></div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const desk = overlay.querySelector('.bookopen-desk');
  const shade = overlay.querySelector('.bookopen-shade');
  const stage = overlay.querySelector('.bookopen-stage');
  const cover = overlay.querySelector('.bookopen-cover');

  stage.style.width = `${bw}px`;
  stage.style.height = `${bh}px`;
  stage.style.marginLeft = `${-bw / 2}px`;
  stage.style.marginTop = `${-bh / 2}px`;
  stage.style.fontSize = `${bh / 22}px`;

  /* Trạng thái đầu: sổ rất nhỏ, hơi nghiêng, chưa hiện. */
  stage.style.opacity = '0';
  stage.style.transform = 'scale(.15) rotate(-10deg)';
  void stage.offsetWidth;

  /* 1) Bàn gỗ mờ dần vào + sổ bật ra (nảy nhẹ kiểu hoạt hình). */
  desk.classList.add('in');
  stage.style.transition =
    'transform .46s cubic-bezier(.34,1.56,.64,1), opacity .2s ease';
  stage.style.opacity = '1';
  stage.style.transform = 'scale(1) rotate(0deg)';

  (async () => {
    try {
      await bookOpenWait(520);

      /* 2) Phóng to tới khi bìa che kín màn hình. */
      stage.style.transition = 'transform .68s cubic-bezier(.65,0,.3,1)';
      stage.style.transform = `scale(${fullScale}) rotate(0deg)`;
      await bookOpenWait(710);

      /* 3) Màn hình đang bị bìa che kín: đổi trang ở đây. */
      const htmlText = await parsedPromise;

      if (!htmlText || !newDoc) {
        window.location.href = targetUrl;
        return;
      }

      await syncHeadStylesheets(newDoc);

      document.title = newDoc.title;
      document.body.innerHTML = newDoc.body.innerHTML;
      document.body.appendChild(overlay);

      history.pushState({}, '', targetUrl);

      await executePageScripts();
      initApp();
      await waitForDiaryBook();

      /* 4) Mở bìa: bàn gỗ biến mất (bìa vẫn che), bóng đổ lên trang
            mờ dần theo nhịp bìa lật. */
      desk.style.display = 'none';

      shade.style.transition = 'none';
      shade.style.opacity = '1';
      void shade.offsetWidth;
      shade.style.transition = 'opacity 1.05s ease-in';
      shade.style.opacity = '0';

      cover.classList.add('open');
      await bookOpenWait(1100);

      overlay.remove();
      isTransitioning = false;
    } catch (err) {
      isTransitioning = false;
      window.location.href = targetUrl;
    }
  })();
}

function isDiaryBackLinkOnDiaryPage(
  targetLink
) {
  return !!(
    document.getElementById('book') &&
    targetLink &&
    targetLink.matches(
      '.btn-back, .btn-back-link'
    )
  );
}

/* =========================================================
   BỘ HIỆU ỨNG CHUYỂN TRANG
   • Vào album / photobooth / sketchpad : băng washi hoa văn dán kín
       màn hình + sticker, rồi bóc ra          (playWashiTapeCoverTransition)
   • Từ diary về trang chính            : GIÓ QUÉT TUYẾT
       một cơn gió mang tuyết quét từ trái sang phải, phủ trắng diary
       (playSnowWindCover, gọi từ diary.js), rồi cuốn đi để lộ trang chính
       (playDiaryReturnReveal)
   • Vào diary                          : mở bìa sổ (giữ nguyên)
========================================================= */

/* ---------------------------------------------------------
   BĂNG WASHI
--------------------------------------------------------- */

const SCRAP_HEART_TILE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28'%3E" +
  "%3Cpath d='M14 21C6 15 6 9 10 8C12 7.5 13.5 8.5 14 10C14.5 8.5 16 7.5 18 8C22 9 22 15 14 21Z' " +
  "fill='white' fill-opacity='.75'/%3E%3C/svg%3E\")";

/* Mỗi hoa văn là một giá trị CSS `background` hợp lệ */
const SCRAP_TAPES = [
  'repeating-linear-gradient(45deg, rgba(255,255,255,.55) 0 8px, transparent 8px 16px), #ffb8ce',
  'radial-gradient(rgba(255,255,255,.8) 3px, transparent 3.5px) 0 0 / 16px 16px, #7ce0ea',
  'conic-gradient(rgba(255,255,255,.5) 25%, transparent 0 50%, rgba(255,255,255,.5) 0 75%, transparent 0) 0 0 / 22px 22px, #ffe58f',
  SCRAP_HEART_TILE + ' 0 0 / 28px 28px, #ddd6fe',
  'linear-gradient(rgba(255,255,255,.65) 2px, transparent 2px) 0 0 / 18px 18px, linear-gradient(90deg, rgba(255,255,255,.65) 2px, transparent 2px) 0 0 / 18px 18px, #bbf7d0',
  'repeating-linear-gradient(90deg, rgba(255,255,255,.6) 0 6px, transparent 6px 14px), #ffcf9e'
];

function scrapRand(a, b) {
  return a + Math.random() * (b - a);
}

function ensureScrapStyle() {
  if (document.getElementById('scrapbook-style')) return;

  const style = document.createElement('style');
  style.id = 'scrapbook-style';

  style.textContent = `
    .scrap-overlay {
      position: fixed;
      inset: 0;
      z-index: 999999;
      pointer-events: none;
      overflow: hidden;
    }

    /* lớp nền: chỉ hiện khi đã phủ kín, để che các khe hở */
    .scrap-under {
      position: absolute;
      inset: 0;
      background: #ffe4ee;
      opacity: 0;
      transition: opacity .25s ease;
    }

    .scrap-overlay.is-full .scrap-under {
      opacity: 1;
    }

    .scrap-strip {
      position: absolute;
      left: -15vw;
      width: 130vw;
      top: var(--top);
      height: var(--h);
      background: var(--bg);
      clip-path: polygon(
        0 0, 100% 0, 99.4% 20%, 100% 40%, 99.4% 60%, 100% 80%, 99.4% 100%,
        0 100%, .6% 80%, 0 60%, .6% 40%, 0 20%
      );
      transform: translateX(var(--from)) rotate(var(--rot));
      transition: transform .42s cubic-bezier(.2,.9,.25,1.12);
      transition-delay: var(--d);
      will-change: transform;
    }

    .scrap-strip::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(
        180deg,
        rgba(255,255,255,.4),
        rgba(255,255,255,0) 45%,
        rgba(0,0,0,.06)
      );
    }

    .scrap-strip.is-on {
      transform: translateX(0) rotate(var(--rot));
    }

    .scrap-strip.is-off {
      transform: translateX(var(--to)) rotate(calc(var(--rot) + var(--peel)));
      transition: transform .55s cubic-bezier(.55,0,.9,.45);
      transition-delay: var(--pd);
    }

    .scrap-sticker {
      position: absolute;
      left: var(--x);
      top: var(--y);
      width: var(--z);
      height: var(--z);
      margin: calc(var(--z) / -2) 0 0 calc(var(--z) / -2);
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: #fff;
      color: var(--k);
      font-family: 'Fredoka', 'Quicksand', sans-serif;
      font-weight: 700;
      font-size: calc(var(--z) * .52);
      line-height: 1;
      box-shadow:
        0 5px 12px rgba(120,80,100,.22),
        0 0 0 3px rgba(255,255,255,.6);
      transform: scale(0) rotate(-40deg);
      transition: transform .32s cubic-bezier(.3,1.7,.5,1);
      transition-delay: var(--d);
    }

    .scrap-sticker.is-on {
      transform: scale(1) rotate(var(--r));
    }

    .scrap-sticker.is-off {
      transform: scale(0) rotate(40deg);
      transition: transform .25s ease-in;
      transition-delay: var(--pd);
    }
  `;

  document.head.appendChild(style);
}

function buildTapeOverlay() {
  ensureScrapStyle();

  const overlay = document.createElement('div');
  overlay.className = 'scrap-overlay scrap-tape';

  const under = document.createElement('div');
  under.className = 'scrap-under';
  overlay.appendChild(under);

  const H = window.innerHeight;
  const count = Math.max(8, Math.min(12, Math.round(H / 95)));
  const bandH = 100 / count;

  const items = [];

  for (let i = 0; i < count; i++) {
    const strip = document.createElement('div');
    strip.className = 'scrap-strip';

    const fromLeft = i % 2 === 0;

    strip.style.setProperty('--top', `${(i * bandH - 3).toFixed(2)}vh`);
    strip.style.setProperty('--h', `${(bandH + 6).toFixed(2)}vh`);
    strip.style.setProperty('--bg', SCRAP_TAPES[i % SCRAP_TAPES.length]);
    strip.style.setProperty('--rot', `${scrapRand(-2.6, 2.6).toFixed(2)}deg`);
    strip.style.setProperty('--from', fromLeft ? '-125%' : '125%');
    strip.style.setProperty('--to', fromLeft ? '125%' : '-125%');
    strip.style.setProperty('--peel', `${scrapRand(-6, 6).toFixed(1)}deg`);
    strip.style.setProperty('--d', `${i * 55}ms`);

    overlay.appendChild(strip);
    items.push(strip);
  }

  const stripsEnd = (count - 1) * 55 + 420;
  const stickerCount = 6;
  const stickerStart = (count - 1) * 55 + 200;
  const stickerGlyphs = ['♡', '★', '✿', '♪', '♡', '☺'];
  const stickerColors = ['#ff7ea5', '#4cc9d8', '#f5b700', '#9b87f5', '#ff7ea5', '#5fc77b'];

  for (let j = 0; j < stickerCount; j++) {
    const sticker = document.createElement('div');
    sticker.className = 'scrap-sticker';

    sticker.textContent = stickerGlyphs[j % stickerGlyphs.length];

    sticker.style.setProperty('--x', `${scrapRand(10, 90).toFixed(1)}vw`);
    sticker.style.setProperty('--y', `${scrapRand(12, 88).toFixed(1)}vh`);
    sticker.style.setProperty('--z', `${Math.round(scrapRand(64, 104))}px`);
    sticker.style.setProperty('--k', stickerColors[j % stickerColors.length]);
    sticker.style.setProperty('--r', `${Math.round(scrapRand(-18, 18))}deg`);
    sticker.style.setProperty('--d', `${stickerStart + j * 40}ms`);
    sticker.style.setProperty('--pd', `${j * 20}ms`);

    overlay.appendChild(sticker);
    items.push(sticker);
  }

  /* bóc: sticker bật đi trước, rồi các dải bóc từ dưới lên */
  const stripPeelBase = stickerCount * 20 + 100;

  items.slice(0, count).forEach((strip, i) => {
    strip.style.setProperty('--pd', `${stripPeelBase + (count - 1 - i) * 45}ms`);
  });

  return {
    overlay,
    items,
    coverMs: Math.max(stripsEnd, stickerStart + (stickerCount - 1) * 40 + 320),
    peelMs: stripPeelBase + (count - 1) * 45 + 600
  };
}

/* bật hiệu ứng "dán" */
function scrapActivate(obj) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      obj.items.forEach(el => el.classList.add('is-on'));
    });
  });
}

/* bật hiệu ứng "bóc" rồi gọi done() */
function scrapPeel(obj, done) {
  obj.overlay.classList.remove('is-full');

  obj.items.forEach(el => {
    el.classList.remove('is-on');
    el.classList.add('is-off');
  });

  setTimeout(() => {
    if (typeof done === 'function') done();
  }, obj.peelMs);
}

/* ---------------------------------------------------------
   GIÓ QUÉT TUYẾT  (diary -> trang chính)

   Một "tấm màn tuyết" có hai mép mờ chạy từ trái sang phải:
     pos 0 -> 1 : mép PHẢI quét qua màn hình, phủ trắng diary
     pos 1 -> 2 : mép TRÁI quét qua màn hình, để lộ trang chính
   Hai giai đoạn nằm ở hai trang khác nhau nhưng là MỘT cơn gió liên tục.
   Dọc theo mép đang chạy, tuyết bị thổi bay thành các vệt (canvas).
--------------------------------------------------------- */

const WIND_VEIL = '238,247,255';

function windEase(t) {
  return 0.5 - 0.5 * Math.cos(Math.PI * t);
}

function ensureWindStyle() {
  if (document.getElementById('snowwind-style')) return;

  const style = document.createElement('style');
  style.id = 'snowwind-style';

  style.textContent = `
    .wind-overlay {
      position: fixed;
      inset: 0;
      z-index: 999999;
      pointer-events: none;
      overflow: hidden;
    }

    .wind-veil {
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      will-change: transform;
    }

    .wind-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
  `;

  document.head.appendChild(style);
}

function buildWindOverlay() {
  ensureWindStyle();

  const overlay = document.createElement('div');
  overlay.className = 'wind-overlay';

  const veil = document.createElement('div');
  veil.className = 'wind-veil';

  const canvas = document.createElement('canvas');
  canvas.className = 'wind-canvas';

  overlay.appendChild(veil);
  overlay.appendChild(canvas);

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const dpr = Math.min(2, window.devicePixelRatio || 1);

  canvas.width = Math.round(vw * dpr);
  canvas.height = Math.round(vh * dpr);

  let ctx = null;

  try {
    ctx = canvas.getContext('2d');
  } catch (e) {}

  if (ctx) ctx.scale(dpr, dpr);

  const E = vw * 0.3;          /* độ rộng mỗi mép mờ */
  const VW = vw + E * 2;       /* bề rộng tấm màn */

  veil.style.width = `${VW}px`;
  veil.style.background =
    `linear-gradient(90deg,
      rgba(${WIND_VEIL},0) 0,
      rgba(${WIND_VEIL},.85) ${E * 0.45}px,
      rgb(${WIND_VEIL}) ${E}px,
      rgb(${WIND_VEIL}) ${VW - E}px,
      rgba(${WIND_VEIL},.85) ${VW - E * 0.45}px,
      rgba(${WIND_VEIL},0) ${VW}px)`;

  const wind = {
    overlay, veil, canvas, ctx,
    vw, vh, E, VW,
    pos: 0,
    flakes: [],
    anim: null,
    last: 0,
    raf: 0,
    dead: false
  };

  overlay._wind = wind;

  veil.style.transform = `translate3d(${windTx(wind)}px,0,0)`;

  return wind;
}

function windTx(w) {
  const p = w.pos;

  return p <= 1
    ? -w.VW + (w.VW - w.E) * p
    : -w.E + (w.vw + w.E) * (p - 1);
}

/* vị trí tâm của mép đang quét */
function windFront(w) {
  const tx = windTx(w);

  return w.pos <= 1
    ? tx + w.VW - w.E * 0.5
    : tx + w.E * 0.5;
}

function windSpawn(w, moving) {
  const count = moving ? 20 : 2;

  for (let i = 0; i < count; i++) {
    if (w.flakes.length > 520) return;

    const front = windFront(w);

    w.flakes.push({
      x: moving
        ? front + scrapRand(-w.E * 0.6, w.E * 0.4)
        : scrapRand(0, w.vw),
      y: scrapRand(0, w.vh),
      vx: moving ? scrapRand(520, 1050) : scrapRand(120, 320),
      vy: scrapRand(-70, 110),
      r: scrapRand(1.4, 4.2),
      ph: scrapRand(0, 6.28),
      life: scrapRand(0.45, 0.95),
      age: 0,
      blue: Math.random() < 0.4
    });
  }
}

function windDraw(w, dt) {
  const ctx = w.ctx;

  if (ctx) ctx.clearRect(0, 0, w.vw, w.vh);

  const flakes = w.flakes;

  for (let i = flakes.length - 1; i >= 0; i--) {
    const f = flakes[i];

    f.age += dt;

    if (f.age >= f.life) {
      flakes.splice(i, 1);
      continue;
    }

    f.x += f.vx * dt;
    f.y += (f.vy + Math.sin(f.age * 7 + f.ph) * 55) * dt;

    if (!ctx) continue;

    const fade = Math.min(1, (f.life - f.age) / 0.25, f.age / 0.06);

    ctx.globalAlpha = 0.95 * fade;
    ctx.strokeStyle = f.blue ? '#b9def4' : '#ffffff';
    ctx.lineWidth = f.r;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.moveTo(f.x - f.vx * 0.035, f.y - f.vy * 0.035);
    ctx.lineTo(f.x, f.y);
    ctx.stroke();
  }

  if (ctx) ctx.globalAlpha = 1;
}

function windFrame(w, now) {
  if (w.dead) return;

  const dt = Math.min(0.05, Math.max(0, (now - (w.last || now)) / 1000));

  w.last = now;

  if (w.anim) {
    const a = w.anim;
    const t = Math.min(1, (now - a.t0) / a.ms);

    w.pos = a.from + (a.to - a.from) * windEase(t);

    if (t >= 1) {
      const done = a.done;

      w.anim = null;
      w.pos = a.to;

      if (typeof done === 'function') done();
    }
  }

  w.veil.style.transform = `translate3d(${windTx(w)}px,0,0)`;

  windSpawn(w, !!w.anim);
  windDraw(w, dt);

  w.raf = requestAnimationFrame(t => windFrame(w, t));
}

function windStart(w) {
  if (!w.raf) {
    w.raf = requestAnimationFrame(t => windFrame(w, t));
  }
}

function windStop(w) {
  w.dead = true;
  cancelAnimationFrame(w.raf);
}

function windTween(w, to, ms, done) {
  w.anim = {
    from: w.pos,
    to,
    ms,
    t0: performance.now(),
    done
  };
}

/* Giai đoạn 1 — chạy ở diary: gió quét tới và phủ trắng màn hình.
   onCovered() được gọi khi màn hình đã bị che kín. */
function playSnowWindCover(onCovered) {
  const w = buildWindOverlay();

  document.body.appendChild(w.overlay);
  windStart(w);

  windTween(w, 1, 1050, () => {
    setTimeout(() => {
      if (typeof onCovered === 'function') onCovered();
    }, 120);
  });

  return w.overlay;
}

/* Giai đoạn 2 — chạy ở trang chính: gió cuốn đi, để lộ trang.
   - Đổi trang "mềm": tấm màn cũ được giữ lại, chỉ việc quét tiếp.
   - Tải lại trang cứng: dựng lại tấm màn đã phủ kín rồi quét. */
function playDiaryReturnReveal() {
  let flag = null;

  try {
    flag = sessionStorage.getItem('diaryReturnSnowWind');
  } catch (e) {}

  if (flag !== '1') return;

  try {
    sessionStorage.removeItem('diaryReturnSnowWind');
  } catch (e) {}

  let overlay = document.querySelector('.wind-overlay');
  let w = overlay && overlay._wind;

  if (!overlay || !w) {
    if (overlay) overlay.remove();

    w = buildWindOverlay();
    overlay = w.overlay;
    w.pos = 1;

    w.veil.style.transform = `translate3d(${windTx(w)}px,0,0)`;
    document.body.appendChild(overlay);
    windStart(w);
  } else if (overlay.parentNode !== document.body) {
    document.body.appendChild(overlay);
  }

  /* an toàn: không để lớp phủ kẹt lại */
  setTimeout(() => {
    windStop(w);
    overlay.remove();
  }, 8000);

  setTimeout(() => {
    windTween(w, 2, 1100, () => {
      windStop(w);
      overlay.remove();
    });
  }, 300);
}

/* =========================================================
   CHẠY HIỆU ỨNG GIÓ CUỐN KHI VỪA QUAY VỀ INDEX (từ diary)
========================================================= */

playDiaryReturnReveal();

/* =========================================================
   CLICK GLOBAL
========================================================= */

document.addEventListener(
  'click',
  e => {
    if (isTransitioning) {
      e.preventDefault();
      return;
    }

    const targetLink =
      e.target.closest(
        '.tile, a, .btn-back, .btn-back-link, .btn-album'
      );

    /*
     * Nút Back của diary đã được
     * diary.js xử lý riêng ở capture phase.
     */
    if (
      isDiaryBackLinkOnDiaryPage(
        targetLink
      )
    ) {
      return;
    }

    if (targetLink) {
      const targetUrl =
        getTargetUrl(targetLink);

      if (
        !targetUrl ||
        targetUrl.startsWith('#') ||
        targetUrl.startsWith('javascript:')
      ) {
        return;
      }

      e.preventDefault();

      isTransitioning = true;

      if (
        isMainPage(targetUrl)
      ) {
        playReturnMainTransition(
          targetUrl
        );
      } else if (isDiaryUrl(targetUrl)) {
        playBookOpenTransition(
          targetUrl
        );
      } else {
        playWashiTapeCoverTransition(
          targetUrl
        );
      }
    }
  }
);

/* Back/Forward: thay nội dung trang tại chỗ, KHÔNG reload -> nhạc không bị ngắt.
   Nếu có lỗi thì mới quay về cách cũ (reload). */
let softNavBusy = false;

async function softNavigate(url) {
  if (softNavBusy) return;
  softNavBusy = true;
  isTransitioning = false;

  try {
    const htmlText = await fetchFreshPage(url);

    if (!htmlText) {
      window.location.reload();
      return;
    }

    const newDoc = new DOMParser().parseFromString(htmlText, 'text/html');

    /* giữ lại lớp gió tuyết đang che màn hình (nếu có) qua lần thay body */
    const keepOverlay = document.querySelector('.wind-overlay');

    await syncHeadStylesheets(newDoc);

    document.title = newDoc.title;
    document.body.innerHTML = newDoc.body.innerHTML;

    if (keepOverlay) document.body.appendChild(keepOverlay);

    await executePageScripts();
    initApp();

    if (isMainPage(url)) {
      playDiaryReturnReveal();
    }
  } catch (err) {
    window.location.reload();
  } finally {
    softNavBusy = false;
  }
}

window.addEventListener(
  'popstate',
  () => {
    softNavigate(window.location.pathname + window.location.search);
  }
);

if (
  document.readyState ===
  'loading'
) {
  document.addEventListener(
    'DOMContentLoaded',
    initApp
  );
} else {
  initApp();
}