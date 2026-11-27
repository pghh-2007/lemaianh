(() => {
  const photos = [
    { src: 'Img/image1.jpg' },
    { src: 'Img/image2.jpg' },
    { src: 'Img/image3.jpg' },
    { src: 'Img/image4.jpg' },
    { src: 'Img/image5.jpg' },
    { src: 'Img/image6.jpg' },
    { src: 'Img/image7.jpg' },
    { src: 'Img/image8.jpg' },
    { src: 'Img/image9.jpg' },
    { src: 'Img/image10.jpg' },
    { src: 'Img/image11.jpg' },
    { src: 'Img/image12.jpg' },
    { src: 'Img/image13.jpg' },
    { src: 'Img/image14.jpg' },
    { src: 'Img/image15.jpg' },
    { src: 'Img/image16.jpg' },
    { src: 'Img/image17.jpg' },
    { src: 'Img/image18.jpg' },
    { src: 'Img/image19.jpg' },
    { src: 'Img/image20.jpg' },
    { src: 'Img/image21.jpg' },
    { src: 'Img/image22.jpg' },
    { src: 'Img/image23.jpg' },
    { src: 'Img/image24.jpg' },
    { src: 'Img/image25.jpg' },
    { src: 'Img/image26.jpg' },
    { src: 'Img/image27.jpg' },
    { src: 'Img/image28.jpg' },
    { src: 'Img/image29.jpg' },
    { src: 'Img/image30.jpg' },
    { src: 'Img/image31.jpg' },
    { src: 'Img/image32.jpg' },
    { src: 'Img/image33.jpg' },
    { src: 'Img/image34.jpg' },
    { src: 'Img/image35.jpg' },
    { src: 'Img/image36.jpg' },
    { src: 'Img/image37.jpg' },
    { src: 'Img/image38.jpg' },
    { src: 'Img/image39.jpg' },
    { src: 'Img/image40.jpg' },
    { src: 'Img/image41.jpg' },
    { src: 'Img/image42.jpg' },
    { src: 'Img/image43.jpg' },
    { src: 'Img/image44.jpg' },
    { src: 'Img/image45.jpg' },
    { src: 'Img/image46.jpg' },
    { src: 'Img/image47.jpg' },
    { src: 'Img/image48.jpg' },
    { src: 'Img/image49.jpg' },
    { src: 'Img/image50.jpg' },
    { src: 'Img/image51.jpg' },
    { src: 'Img/image52.jpg' },
    { src: 'Img/image53.jpg' },
    { src: 'Img/image54.jpg' },
    { src: 'Img/image55.jpg' },
    { src: 'Img/image56.jpg' },
    { src: 'Img/image57.jpg' },
    { src: 'Img/image58.jpg' },
    { src: 'Img/image59.jpg' },
    { src: 'Img/image60.jpg' },
    { src: 'Img/image61.jpg' },
    { src: 'Img/image62.jpg' },
    { src: 'Img/image63.jpg' },
    { src: 'Img/image64.jpg' },
    { src: 'Img/image65.jpg' },
    { src: 'Img/image66.jpg' },
    { src: 'Img/image67.jpg' },
    { src: 'Img/image68.jpg' },
    { src: 'Img/image69.jpg' },
    { src: 'Img/image70.jpg' },
    { src: 'Img/image71.jpg' },
    { src: 'Img/image72.jpg' },
    { src: 'Img/image73.jpg' },
    { src: 'Img/image74.jpg' },
    { src: 'Img/image75.jpg' },
    { src: 'Img/image76.jpg' },
    { src: 'Img/image77.jpg' },
    { src: 'Img/image78.jpg' },
    { src: 'Img/image79.jpg' },
    { src: 'Img/image80.jpg' },
    { src: 'Img/image81.jpg' },
    { src: 'Img/image82.jpg' },
    { src: 'Img/image83.jpg' },
    { src: 'Img/image84.jpg' },
    { src: 'Img/image85.jpg' },
    { src: 'Img/image86.jpg' },
    { src: 'Img/image87.jpg' },
    { src: 'Img/image88.jpg' },
    { src: 'Img/image89.jpg' },
    { src: 'Img/image90.jpg' },
    { src: 'Img/image91.jpg' },
    { src: 'Img/image92.jpg' },
    { src: 'Img/image93.jpg' },
    { src: 'Img/image94.jpg' },
    { src: 'Img/image95.jpg' },
    { src: 'Img/image96.jpg' },
    { src: 'Img/image97.jpg' },
    { src: 'Img/image98.jpg' },
    { src: 'Img/image99.jpg' },
    { src: 'Img/image100.jpg' },
    { src: 'Img/image101.jpg' },
    { src: 'Img/image102.jpg' },
    { src: 'Img/image103.jpg' },
    { src: 'Img/image104.jpg' },
    { src: 'Img/image105.jpg' },
    { src: 'Img/image106.jpg' },
    { src: 'Img/image107.jpg' },
    { src: 'Img/image108.jpg' },
    { src: 'Img/image109.jpg' },
    { src: 'Img/image110.jpg' },
    { src: 'Img/image111.jpg' },
    { src: 'Img/image112.jpg' },
    { src: 'Img/image113.jpg' },
    { src: 'Img/image114.jpg' },
    { src: 'Img/image115.jpg' },
    { src: 'Img/image116.jpg' }
  ];

  function initAlbumApp() {
    // 1. Force Cleanup: Dọn dẹp timer và cờ animation cũ trên window nếu SPA re-init
    if (window.__albumTimeout) clearTimeout(window.__albumTimeout);
    
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const darkOverlay = document.getElementById('darkOverlay');
    const photoStage = document.getElementById('photoStage');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pageCounter = document.getElementById('pageCounter');
    const backBtn = document.querySelector('.btn-back-link');
    let filmBtn = null; // nút "Chiếu phim" (tạo trong initFilm)

    if (!envelopeWrapper || !photoStage || !prevBtn || !nextBtn || !pageCounter) return;

    let currentIndex = 0;
    let isAnimating = false;

    function safeSetTimeout(fn, delay) {
      if (window.__albumTimeout) clearTimeout(window.__albumTimeout);
      window.__albumTimeout = setTimeout(() => {
        fn();
        isAnimating = false; // Luôn xả cờ khóa sau khi timer chạy xong
      }, delay);
    }

    function hideAlbumUI() {
      if (filmBtn) filmBtn.classList.remove('is-viewing');
      // Bắt buộc scope tìm kiếm bên trong photoStage
      const cards = photoStage.querySelectorAll('.photo-card');
      cards.forEach(card => card.classList.remove('active', 'pushed-left', 'pushed-right'));

      pageCounter.classList.remove('visible');
      pageCounter.style.display = 'none';

      prevBtn.classList.remove('visible');
      prevBtn.style.display = 'none';
      prevBtn.disabled = true;

      nextBtn.classList.remove('visible');
      nextBtn.style.display = 'none';
      nextBtn.disabled = true;

      if (backBtn) {
        backBtn.classList.remove('hidden');
        backBtn.style.display = '';
      }
    }

    function initAlbum() {
      photoStage.innerHTML = '';
      photos.forEach((photo, index) => {
        const card = document.createElement('div');
        card.classList.add('photo-card');
        card.dataset.index = index;

        const img = document.createElement('img');
        img.src = photo.src;

        const caption = document.createElement('p');
        caption.classList.add('caption');
        caption.textContent = photo.caption || '';

        card.appendChild(img);
        card.appendChild(caption);
        photoStage.appendChild(card);
      });

      hideAlbumUI();
    }

    function showPhoto(index) {
      if (filmBtn) filmBtn.classList.add('is-viewing');
      const cards = photoStage.querySelectorAll('.photo-card');
      cards.forEach((card, i) => {
        card.classList.remove('active', 'pushed-left', 'pushed-right');
        if (i === index) {
          card.classList.add('active');
        } else if (i < index) {
          card.classList.add('pushed-left');
        } else {
          card.classList.add('pushed-right');
        }
      });

      pageCounter.textContent = `${index + 1} / ${photos.length}`;
      pageCounter.classList.add('visible');
      pageCounter.style.display = '';

      prevBtn.classList.add('visible');
      prevBtn.style.display = '';
      prevBtn.disabled = (index === 0);
      prevBtn.classList.toggle('disabled', index === 0);

      nextBtn.classList.add('visible');
      nextBtn.style.display = '';
      nextBtn.disabled = (index === photos.length - 1);
      nextBtn.classList.toggle('disabled', index === photos.length - 1);

      if (backBtn) {
        backBtn.classList.add('hidden');
        backBtn.style.display = 'none';
      }
    }

    function openEnvelope() {
      if (isAnimating) return;
      isAnimating = true;

      envelopeWrapper.classList.add('open');
      if (darkOverlay) darkOverlay.classList.add('active');

      safeSetTimeout(() => {
        envelopeWrapper.classList.add('minimized');
        showPhoto(currentIndex);
      }, 600);
    }

    function closeEnvelope() {
      if (isAnimating) return;
      isAnimating = true;

      hideAlbumUI();
      envelopeWrapper.classList.remove('minimized');

      safeSetTimeout(() => {
        envelopeWrapper.classList.remove('open');
        if (darkOverlay) darkOverlay.classList.remove('active');
      }, 500);
    }

    envelopeWrapper.onclick = (e) => {
      e.stopPropagation();
      if (!envelopeWrapper.classList.contains('open')) {
        openEnvelope();
      } else if (envelopeWrapper.classList.contains('minimized')) {
        closeEnvelope();
      }
    };

    photoStage.onclick = (e) => e.stopPropagation();
    if (pageCounter) pageCounter.onclick = (e) => e.stopPropagation();

    if (darkOverlay) {
      darkOverlay.onclick = () => {
        if (envelopeWrapper.classList.contains('open')) closeEnvelope();
      };
    }

    prevBtn.onclick = (e) => {
      e.stopPropagation();
      if (currentIndex > 0) {
        currentIndex--;
        showPhoto(currentIndex);
      }
    };

    nextBtn.onclick = (e) => {
      e.stopPropagation();
      if (currentIndex < photos.length - 1) {
        currentIndex++;
        showPhoto(currentIndex);
      }
    };

    initAlbum();

    filmBtn = initFilm({
      photos,
      albumContainer: document.getElementById('albumContainer'),
      envelopeWrapper
    });

    initHelp();
  }

  /* =========================================================
     CHIẾU PHIM — thước phim tự chạy hết album

     Bấm "Chiếu phim": cuộn phim thò ra từ phong bì, đếm ngược 3-2-1,
     rồi từng khung ảnh được kéo qua "cửa chiếu" ở giữa (khung đang
     chiếu phóng to và sáng lên) cho tới ảnh cuối -> màn "THE END".

     Chỉ dựng khoảng vài chục khung quanh vị trí hiện tại và tải trước
     vài ảnh phía trước, nên 100+ ảnh vẫn nhẹ.
  ========================================================= */
  function initFilm(ctx) {
    const { photos, albumContainer, envelopeWrapper } = ctx;
    const N = photos.length;

    /* ----- Chỉnh nhanh ----- */
    const HOLD = 760;              // ms giữ mỗi khung đứng yên (tốc độ 1×)
    const MOVE = 330;              // ms kéo sang khung kế tiếp (tốc độ 1×)
    const SPEEDS = [1, 2, 3];      // các mức tốc độ
    const OPEN_MS = 720;           // chờ cuộn phim thò ra trước khi đếm ngược
    const LEADER_MS = 1000;         // mỗi số đếm ngược
    const FILM_ICON_SRC = 'Img/iight.jpg'; // ảnh trên nút bật/tắt hiệu ứng phim cũ (đổi đường dẫn nếu cần, vd 'Img/iight.jpg')
    const END_TITLE = '';
    const END_TEXT = '';

    const HB = 36;                 // bề dày dải lỗ đục
    const GAP = 16;                // khoảng tối giữa hai khung

    /* dọn bản cũ nếu trang album được khởi tạo lại */
    if (window.__albumFilmDestroy) window.__albumFilmDestroy();

    const oldBtn = document.getElementById('filmLaunchBtn');
    if (oldBtn) oldBtn.remove();

    const launch = document.createElement('button');
    launch.type = 'button';
    launch.id = 'filmLaunchBtn';
    launch.className = 'film-launch';
    launch.innerHTML = '<span aria-hidden="true">🎞️</span> Film';
    launch.setAttribute('aria-label', 'Chiếu phim tự động');
    albumContainer.appendChild(launch);

    let overlay = null;
    let track, holesTop, holesBottom, leaderEl, leaderNum, badgeEl;
    let counterEl, playBtn, speedBtn, progressEl, progFill, endEl;

    const frames = new Map();
    const pre = new Map();
    let timers = [];

    let state = 'idle';            // idle | leader | playing | paused | end | closing
    let phase = 'hold';            // hold | move
    let t = 0;
    let waitMs = 0;
    let idx = 0;
    let pos = 0;
    let speedI = 0;
    let last = 0;
    let raf = 0;
    let dims = {};

    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const easeInOutCubic = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

    function later(fn, ms) {
      timers.push(setTimeout(fn, ms));
    }

    /* ----- Kích thước theo màn hình ----- */
    function computeDims() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const fw = clamp(Math.round(vw * 0.15), 112, 190);
      const fh = Math.round(fw * 1.28);
      const S = Math.max(1.15, Math.min(1.9, (vh * 0.56) / fh, (vw * 0.72) / fw));
      const pitch = fw + GAP;

      dims = { vw, vh, fw, fh, S, pitch, hole: pitch / 3, band: fh + HB * 2 };

      if (overlay) {
        overlay.style.setProperty('--fw', `${fw}px`);
        overlay.style.setProperty('--fh', `${fh}px`);
        overlay.style.setProperty('--band', `${dims.band}px`);
        overlay.style.setProperty('--hb', `${HB}px`);
        overlay.style.setProperty('--pitch', `${pitch}px`);
        overlay.style.setProperty('--holeP', `${dims.hole}px`);
      }
    }

    /* ----- Tải trước ảnh ----- */
    function preload(i) {
      if (i < 0 || i >= N) return null;

      let im = pre.get(i);

      if (!im) {
        im = new Image();
        im.onerror = () => { im._err = true; };
        im.src = photos[i].src;
        pre.set(i, im);
      }

      return im;
    }

    function isReady(i) {
      const im = preload(i);
      return !im || im._err || (im.complete && im.naturalWidth > 0);
    }

    function preloadAhead() {
      for (let k = 0; k <= 5; k++) preload(idx + k);

      for (const key of [...pre.keys()]) {
        if (key < idx - 3) pre.delete(key);
      }
    }

    /* ----- Dựng giao diện ----- */
    function buildOverlay() {
      overlay = document.createElement('div');
      overlay.className = 'film';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-label', 'Chiếu phim ảnh');

      overlay.innerHTML = `
        <div class="film-backdrop"></div>
        <div class="film-glow"></div>
        <div class="film-strip">
          <div class="film-holes top"></div>
          <div class="film-holes bottom"></div>
          <div class="film-track"></div>
        </div>
        <div class="film-grain"></div>
        <div class="film-vignette"></div>
        <div class="film-leader">
          <div class="film-leader-ring"></div>
          <div class="film-leader-cross"></div>
          <span class="film-leader-num"></span>
        </div>
        <div class="film-bar">
          <div class="film-ctrls">
            <span class="film-counter"></span>
            <button type="button" class="film-btn film-btn-main" data-act="play" aria-label="Phát hoặc tạm dừng">⏸</button>
            <button type="button" class="film-btn" data-act="speed" aria-label="Đổi tốc độ">1×</button>
            <button type="button" class="film-btn film-btn-icon" data-act="grain" aria-label="Bật tắt hiệu ứng phim cũ"><img class="film-btn-img" src="${FILM_ICON_SRC}" alt="" draggable="false"></button>
          </div>
          <div class="film-progress" role="slider" aria-label="Tiến trình" aria-valuemin="1" aria-valuemax="${N}"><i></i></div>
        </div>
        <button type="button" class="film-btn film-close" data-act="close" aria-label="Đóng">✕</button>
        <div class="film-badge"></div>
        <div class="film-end">
          <h2>${END_TITLE} <span>♡</span></h2>
          <p>${END_TEXT}</p>
          <div class="film-end-btns">
            
          </div>
        </div>`;

      const q = (sel) => overlay.querySelector(sel);

      track = q('.film-track');
      holesTop = q('.film-holes.top');
      holesBottom = q('.film-holes.bottom');
      leaderEl = q('.film-leader');
      leaderNum = q('.film-leader-num');
      badgeEl = q('.film-badge');
      counterEl = q('.film-counter');
      playBtn = q('[data-act="play"]');
      speedBtn = q('[data-act="speed"]');
      progressEl = q('.film-progress');
      progFill = q('.film-progress i');
      endEl = q('.film-end');

      /* nếu không tìm thấy ảnh thì quay về biểu tượng ✨ */
      const iconImg = q('.film-btn-img');

      if (iconImg) {
        iconImg.onerror = () => {
          if (iconImg.parentNode) iconImg.parentNode.textContent = '✨';
        };
      }

      overlay.addEventListener('click', onOverlayClick);
    }

    function makeFrame(i) {
      const el = document.createElement('div');
      el.className = 'film-frame';

      const img = document.createElement('img');
      img.decoding = 'async';
      img.alt = '';
      img.draggable = false;
      img.onerror = () => el.classList.add('is-broken');
      img.src = photos[i].src;

      const no = document.createElement('span');
      no.className = 'film-no';
      no.textContent = `${i + 1}A`;

      el.appendChild(img);
      el.appendChild(no);

      return el;
    }

    /* ----- Vẽ mỗi khung hình ----- */
    function render() {
      const { vw, fw, pitch, S } = dims;
      const half = Math.ceil(vw / 2 / pitch) + 2;
      const lo = Math.max(0, Math.floor(pos) - half);
      const hi = Math.min(N - 1, Math.ceil(pos) + half);

      for (const [i, el] of frames) {
        if (i < lo || i > hi) {
          el.remove();
          frames.delete(i);
        }
      }

      for (let i = lo; i <= hi; i++) {
        let el = frames.get(i);

        if (!el) {
          el = makeFrame(i);
          frames.set(i, el);
          track.appendChild(el);
        }

        const d = i - pos;
        const k = Math.max(0, 1 - Math.abs(d));
        const b = k * k * (3 - 2 * k);
        const x = vw / 2 + d * pitch - fw / 2;

        el.style.transform = `translate3d(${x.toFixed(1)}px,0,0) scale(${(1 + (S - 1) * b).toFixed(3)})`;
        el.style.opacity = (0.42 + 0.58 * b).toFixed(2);
        el.style.zIndex = String(Math.round(b * 10));
        el.classList.toggle('is-lit', b > 0.55);
      }

      const off = (pos * pitch) % dims.hole;
      const holeT = `translate3d(${(-off).toFixed(1)}px,0,0)`;

      holesTop.style.transform = holeT;
      holesBottom.style.transform = holeT;

      progFill.style.width = `${N > 1 ? (pos / (N - 1)) * 100 : 100}%`;
    }

    function setCounter() {
      counterEl.textContent = `${idx + 1} / ${N}`;
      progressEl.setAttribute('aria-valuenow', String(idx + 1));
    }

    function syncPlayBtn() {
      playBtn.textContent = state === 'paused' ? '▶' : state === 'end' ? '↺' : '⏸';
    }

    function flashBadge(text) {
      badgeEl.textContent = text;
      badgeEl.classList.remove('pop');
      void badgeEl.offsetWidth;
      badgeEl.classList.add('pop');
    }

    /* ----- Vòng lặp ----- */
    function tick(now) {
      if (!overlay) return;

      /* trang bị thay (chuyển trang) -> tự dọn */
      if (!overlay.isConnected) {
        teardown();
        return;
      }

      const dt = Math.min(100, now - last);
      last = now;

      if (state === 'playing') {
        const sp = SPEEDS[speedI];

        if (phase === 'hold') {
          t += dt * sp;

          if (t >= HOLD) {
            if (idx >= N - 1) {
              finish();
            } else if (isReady(idx + 1) || waitMs > 2500) {
              phase = 'move';
              t = 0;
              waitMs = 0;
            } else {
              waitMs += dt;
            }
          }
        } else {
          t += dt * sp;

          const k = Math.min(1, t / MOVE);
          pos = idx + easeInOutCubic(k);

          if (k >= 1) {
            idx += 1;
            pos = idx;
            phase = 'hold';
            t = 0;
            setCounter();
            preloadAhead();
          }
        }
      }

      render();
      raf = requestAnimationFrame(tick);
    }

    /* ----- Đếm ngược 3-2-1 ----- */
    function startLeader(done) {
      state = 'leader';
      syncPlayBtn();
      leaderEl.classList.add('on');

      let n = 3;

      const step = () => {
        if (!overlay) return;

        if (n === 0) {
          leaderEl.classList.remove('on');
          done();
          return;
        }

        leaderNum.textContent = n;
        leaderEl.classList.remove('tick');
        void leaderEl.offsetWidth;
        leaderEl.classList.add('tick');

        n--;
        later(step, LEADER_MS);
      };

      step();
    }

    /* ----- Điều khiển ----- */
    function jump(i) {
      idx = clamp(i, 0, N - 1);
      pos = idx;
      phase = 'hold';
      t = 0;
      waitMs = 0;

      if (state === 'end') {
        endEl.classList.remove('on');
        overlay.classList.remove('is-end');
        state = 'paused';
        syncPlayBtn();
      }

      setCounter();
      preloadAhead();
    }

    function finish() {
      state = 'end';
      overlay.classList.add('is-end');
      endEl.classList.add('on');
      syncPlayBtn();
    }

    function replay() {
      endEl.classList.remove('on');
      overlay.classList.remove('is-end');
      jump(0);

      startLeader(() => {
        state = 'playing';
        syncPlayBtn();
      });
    }

    function togglePause() {
      if (state === 'playing') {
        state = 'paused';
        flashBadge('⏸');
      } else if (state === 'paused') {
        state = 'playing';
        flashBadge('▶');
      }

      syncPlayBtn();
    }

    function act(name) {
      if (name === 'play') {
        if (state === 'end') replay();
        else togglePause();
      } else if (name === 'speed') {
        speedI = (speedI + 1) % SPEEDS.length;
        speedBtn.textContent = `${SPEEDS[speedI]}×`;
      } else if (name === 'grain') {
        overlay.classList.toggle('no-grain');
      } else if (name === 'replay') {
        replay();
      } else if (name === 'close') {
        close();
      }
    }

    function onOverlayClick(e) {
      const btn = e.target.closest('[data-act]');

      if (btn) {
        e.stopPropagation();
        act(btn.dataset.act);
        return;
      }

      if (e.target.closest('.film-progress')) {
        const r = progressEl.getBoundingClientRect();
        const ratio = clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);

        if (state !== 'leader' && state !== 'closing') jump(Math.round(ratio * (N - 1)));
        return;
      }

      if (e.target.closest('.film-bar, .film-end')) return;

      if (state === 'playing' || state === 'paused') togglePause();
    }

    function onKey(e) {
      if (!overlay) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        close();
      } else if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        e.stopPropagation();
        act('play');
      } else if (e.key === 'ArrowRight' && (state === 'playing' || state === 'paused')) {
        jump(idx + 1);
      } else if (e.key === 'ArrowLeft' && (state === 'playing' || state === 'paused')) {
        jump(idx - 1);
      }
    }

    function onResize() {
      computeDims();
    }

    /* ----- Mở / đóng ----- */
    function open() {
      if (overlay) return;

      buildOverlay();
      computeDims();

      idx = 0;
      pos = 0;
      phase = 'hold';
      t = 0;
      waitMs = 0;

      /* cuộn phim thò ra từ vị trí phong bì */
      const r = envelopeWrapper.getBoundingClientRect();

      overlay.style.setProperty('--ox', `${Math.round(r.left + r.width / 2 - dims.vw / 2)}px`);
      overlay.style.setProperty('--oy', `${Math.round(r.top + r.height / 2 - dims.vh / 2)}px`);

      document.body.appendChild(overlay);

      setCounter();
      preloadAhead();
      syncPlayBtn();
      render();

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (overlay) overlay.classList.add('is-open');
        });
      });

      state = 'leader';
      last = performance.now();
      raf = requestAnimationFrame(tick);

      later(() => {
        startLeader(() => {
          state = 'playing';
          syncPlayBtn();
        });
      }, OPEN_MS);

      document.addEventListener('keydown', onKey, true);
      window.addEventListener('resize', onResize);
    }

    function close() {
      if (!overlay || state === 'closing') return;

      state = 'closing';
      overlay.classList.remove('is-open', 'is-end');
      overlay.classList.add('is-closing');

      later(teardown, 560);
    }

    function teardown() {
      timers.forEach(clearTimeout);
      timers = [];

      cancelAnimationFrame(raf);

      document.removeEventListener('keydown', onKey, true);
      window.removeEventListener('resize', onResize);

      if (overlay) overlay.remove();

      overlay = null;
      frames.clear();
      pre.clear();
      state = 'idle';
    }

    launch.addEventListener('click', (e) => {
      e.stopPropagation();
      open();
    });

    window.__albumFilmDestroy = () => {
      teardown();
      launch.remove();
    };

    return launch;
  }

  /* =========================================================
     NÚT "?" — bảng lời nhắn / hướng dẫn (có chế độ "lần đầu vào")

     • Lần ĐẦU một người vào trang album: cả trang bị khóa, chỉ riêng dấu "?"
       sáng nổi bật. Phải bấm "?" thì mới dùng được các nút khác.
     • Trình duyệt của người đó ghi nhớ "đã bấm rồi" (localStorage) nên
       những lần sau KHÔNG còn hiệu ứng này nữa.
     • Không cần máy chủ: dữ liệu chỉ nằm trong trình duyệt của người xem,
       không gửi đi đâu cả (phù hợp để đưa lên GitHub Pages).
  ========================================================= */
  function initHelp() {
    /* ======= SỬA LỜI NHẮN Ở ĐÂY =======
       - Mỗi chuỗi trong HELP_LINES là một đoạn.
       - Chuỗi bắt đầu bằng "# " sẽ thành dòng tiêu đề nhỏ có gạch hồng.
       - Viết dài bao nhiêu cũng được: bảng tự có thanh cuộn. */
    const HELP_TITLE = 'Send to youuu';
    const HELP_LINES = [
      '# ĐIỂM DỪNG CHÂN 1',
      '- Những tấm ảnh này là anh giữ hết từ lúc mới gặp embe á, ảnh nào embe cũng dyeuu, mà ở trong đây cũng xen lẫn cả ảnh mình di chơi vứi nhau á, nma ít lắm, embe cứ từ từ xiem nha!',
      '- Nếu mà embe lười bấm chuyển ảnh mới thì embe cóa thể dùng cái nút "Film" kia nha, còn nó hoạt động nnao thì thử dùng di thì biết=))'
    ];
    const HELP_OK = 'OK';
    const HELP_ALIGN = 'left';                    // 'center' hoặc 'left' (viết dài thì nên để 'left')
    const HELP_HINT = 'bấm vào đây trước nhaa';     // lời nhắc cạnh dấu "?" lần đầu ('' = tắt)
    const FIRST_VISIT_GATE = true;                  // true: lần đầu vào thì khóa trang tới khi bấm "?"
    const HELP_VERSION = 'v1';                      // đổi thành 'v2', 'v3'... để TẤT CẢ mọi người thấy lại hướng dẫn
    /* =================================== */

    /* Khóa lưu trữ riêng. Trên GitHub Pages mọi repo của cùng một tài khoản dùng chung
       một "origin" nên localStorage bị dùng chung -> phải đặt tên khóa thật riêng. */
    const KEY = `guiem-album-help-seen-${HELP_VERSION}`;

    const esc = (str) => String(str).replace(/[&<>"]/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]
    ));

    /* mở album.html?resethelp để xóa dấu "đã xem" trên máy bạn (dùng khi thử) */
    if (/[?&]resethelp\b/.test(window.location.search)) {
      try { localStorage.removeItem(KEY); } catch (e) {}
      try { sessionStorage.removeItem(KEY); } catch (e) {}
      window.__albumHelpSeen = false;
    }

    function readSeen() {
      try { if (localStorage.getItem(KEY) === '1') return true; } catch (e) {}
      try { if (sessionStorage.getItem(KEY) === '1') return true; } catch (e) {}
      return window.__albumHelpSeen === true;
    }

    function writeSeen() {
      window.__albumHelpSeen = true;
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    }

    ['albumHelpBtn', 'albumHelp', 'albumHelpGate'].forEach((id) => {
      const old = document.getElementById(id);
      if (old) old.remove();
    });

    const container = document.getElementById('albumContainer');
    const backLink = document.querySelector('.btn-back-link');
    const lockEls = [container, backLink].filter(Boolean);

    lockEls.forEach((el) => el.removeAttribute('inert'));

    const seen = readSeen();
    const useGate = FIRST_VISIT_GATE && !seen;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'albumHelpBtn';
    btn.className = 'help-btn' + (!seen && !useGate ? ' is-new' : '');
    btn.textContent = '?';
    btn.setAttribute('aria-label', 'Mở lời nhắn');
    document.body.appendChild(btn);

    /* ----- Chế độ lần đầu: khóa trang, chỉ "?" sáng ----- */
    let gate = null;
    let ring = null;
    let hint = null;
    let nudgeTimer = null;

    function placeGate() {
      if (!gate) return;

      const r = btn.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;

      ring.style.left = `${cx}px`;
      ring.style.top = `${cy}px`;

      if (hint) {
        hint.style.top = `${cy}px`;
        hint.style.right = `${Math.max(12, window.innerWidth - cx + 60)}px`;
      }
    }

    function nudge() {
      btn.classList.remove('is-nudge');
      void btn.offsetWidth;
      btn.classList.add('is-nudge');

      if (hint) {
        hint.classList.remove('is-nudge');
        void hint.offsetWidth;
        hint.classList.add('is-nudge');
      }

      clearTimeout(nudgeTimer);
      nudgeTimer = setTimeout(() => {
        btn.classList.remove('is-nudge');
        if (hint) hint.classList.remove('is-nudge');
      }, 600);
    }

    function startGate() {
      gate = document.createElement('div');
      gate.id = 'albumHelpGate';
      gate.className = 'help-gate';

      gate.innerHTML = `
        <div class="help-gate-ring"></div>
        ${HELP_HINT ? `<div class="help-gate-hint">${esc(HELP_HINT)}</div>` : ''}`;

      ring = gate.querySelector('.help-gate-ring');
      hint = gate.querySelector('.help-gate-hint');

      /* bấm vào bất cứ chỗ nào khác -> không làm gì, chỉ nhắc nhẹ */
      gate.addEventListener('click', (e) => {
        e.stopPropagation();
        nudge();
      });

      document.body.appendChild(gate);

      lockEls.forEach((el) => el.setAttribute('inert', ''));
      btn.classList.add('is-spot');

      placeGate();
      window.addEventListener('resize', placeGate);

      requestAnimationFrame(() => {
        if (gate) gate.classList.add('is-on');
      });
    }

    function endGate() {
      if (!gate) return;

      const el = gate;
      gate = null;

      window.removeEventListener('resize', placeGate);
      lockEls.forEach((x) => x.removeAttribute('inert'));
      btn.classList.remove('is-spot', 'is-nudge');

      el.classList.remove('is-on');
      setTimeout(() => el.remove(), 480);
    }

    if (useGate) startGate();

    /* ----- Bảng lời nhắn ----- */
    let board = null;
    let onKey = null;

    function close() {
      if (!board) return;

      const el = board;
      board = null;

      if (onKey) document.removeEventListener('keydown', onKey, true);
      onKey = null;

      el.classList.remove('is-on');
      setTimeout(() => el.remove(), 260);
      btn.focus({ preventScroll: true });
    }

    function renderLines() {
      return HELP_LINES.map((line) => {
        const text = String(line);

        return /^#\s+/.test(text)
          ? `<h3 class="help-heading">${esc(text.replace(/^#\s+/, ''))}</h3>`
          : `<p>${esc(text)}</p>`;
      }).join('');
    }

    function open() {
      if (board) return;

      writeSeen();
      btn.classList.remove('is-new');
      endGate();

      board = document.createElement('div');
      board.id = 'albumHelp';
      board.className = 'help-board';
      board.setAttribute('role', 'dialog');
      board.setAttribute('aria-modal', 'true');
      board.setAttribute('aria-labelledby', 'albumHelpTitle');

      board.innerHTML = `
        <div class="help-card${HELP_ALIGN === 'left' ? ' align-left' : ''}">
          <span class="help-washi" aria-hidden="true"></span>
          <span class="help-doodle help-d1" aria-hidden="true">♪</span>
          <span class="help-doodle help-d2" aria-hidden="true">♡</span>
          <span class="help-doodle help-d3" aria-hidden="true">✦</span>
          <div class="help-icon" aria-hidden="true">
            <svg viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="29" fill="#ffd1dc" stroke="#4a3e3d" stroke-width="3"/>
              <rect x="14" y="21" width="36" height="25" rx="4" fill="#fff" stroke="#4a3e3d" stroke-width="3" stroke-linejoin="round"/>
              <path d="M15 23L32 36L49 23" fill="none" stroke="#4a3e3d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M32 44C26 40 26 35.5 29 34.5C30.7 34 31.7 35 32 36C32.3 35 33.3 34 35 34.5C38 35.5 38 40 32 44Z" fill="#ff5277" stroke="#4a3e3d" stroke-width="1.6" stroke-linejoin="round"/>
            </svg>
          </div>
          <h2 class="help-title" id="albumHelpTitle">${esc(HELP_TITLE)}</h2>
          <div class="help-text" tabindex="0">${renderLines()}</div>
          <button type="button" class="help-ok">${esc(HELP_OK)}</button>
        </div>`;

      document.body.appendChild(board);

      const ok = board.querySelector('.help-ok');

      ok.addEventListener('click', close);

      board.addEventListener('click', (e) => {
        if (e.target === board) close();
      });

      onKey = (e) => {
        if (!board || !board.isConnected) {
          document.removeEventListener('keydown', onKey, true);
          return;
        }

        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          close();
        }
      };

      document.addEventListener('keydown', onKey, true);

      requestAnimationFrame(() => {
        board.classList.add('is-on');
        ok.focus({ preventScroll: true });
      });
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      open();
    });
  }

  window.initAlbumApp = initAlbumApp;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAlbumApp);
  } else {
    initAlbumApp();
  }
})();