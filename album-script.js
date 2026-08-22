// album-script.js
function initAlbum() {
  const photosData = Array.from({ length: 60 }, (_, i) => ({
    url: `image${i + 1}.jpg`,
    caption: ``
  }));

  const envelopeWrapper = document.getElementById('envelopeWrapper');
  const photoStage = document.getElementById('photoStage');
  const backdrop = document.getElementById('backdrop');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const pageCounter = document.getElementById('pageCounter');

  if (!envelopeWrapper || !photoStage) return;

  let currentIndex = -1;
  let isOpen = false;
  let isAnimating = false;
  const cards = [];

  const stickersList = ['🌸', '✨', '🎀', '🧸', '💖', '🌼', '⭐', '🍓', '🐣', '🍭'];
  const washiColors = [
    'rgba(255, 184, 206, 0.9)',
    'rgba(124, 224, 234, 0.9)',
    'rgba(255, 236, 153, 0.9)',
    'rgba(187, 247, 208, 0.9)',
    'rgba(221, 214, 254, 0.9)'
  ];

  function getRandomArbitrary(min, max) {
    return Math.random() * (max - min) + min;
  }

  function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  const tapePositions = [
    { top: '-14px', left: '-20px', angle: -30 },
    { top: '-14px', right: '-20px', angle: 30 },
    { bottom: '15px', left: '-20px', angle: 25 },
    { bottom: '15px', right: '-20px', angle: -25 }
  ];

  photoStage.innerHTML = '';
  photosData.forEach((data, index) => {
    const card = document.createElement('div');
    card.className = 'photo-card';

    const usedPositions = [...tapePositions].sort(() => 0.5 - Math.random());
    const washiCount = Math.random() > 0.4 ? 2 : 1;
    let washiHTML = '';

    for (let w = 0; w < washiCount; w++) {
      const pos = usedPositions[w];
      const width = getRandomArbitrary(85, 105);
      const angle = pos.angle + getRandomArbitrary(-8, 8);
      const bg = getRandomElement(washiColors);

      let styleStr = `width: ${width}px; background: ${bg}; transform: rotate(${angle}deg);`;
      if (pos.top) styleStr += ` top: ${pos.top};`;
      if (pos.bottom) styleStr += ` bottom: ${pos.bottom};`;
      if (pos.left) styleStr += ` left: ${pos.left};`;
      if (pos.right) styleStr += ` right: ${pos.right};`;

      washiHTML += `<div class="washi-tape" style="${styleStr}"></div>`;
    }

    const stickerIcon = getRandomElement(stickersList);
    const stickerIsTop = Math.random() > 0.5;
    const stickerIsLeft = Math.random() > 0.5;
    const stickerPos = `${stickerIsTop ? 'top: -10px;' : 'bottom: 8px;'} ${stickerIsLeft ? 'left: -10px;' : 'right: -10px;'}`;
    const stickerAngle = getRandomArbitrary(-20, 20);
    const stickerHTML = `<span class="sticker" style="${stickerPos} transform: rotate(${stickerAngle}deg); font-size: 2rem;">${stickerIcon}</span>`;

    card.innerHTML = `
      ${washiHTML}
      ${stickerHTML}
      <img src="${data.url}" alt="Memory ${index + 1}" loading="lazy" />
      ${data.caption ? `<p class="caption">${data.caption}</p>` : ''}
    `;
    photoStage.appendChild(card);
    cards.push(card);
  });

  envelopeWrapper.addEventListener('click', () => {
    if (isAnimating) return;

    if (!isOpen) {
      isAnimating = true;
      isOpen = true;

      envelopeWrapper.classList.add('open');
      if (backdrop) backdrop.classList.add('active');

      setTimeout(() => {
        currentIndex = 0;
        updateGallery();
        if (prevBtn) prevBtn.classList.add('visible');
        if (nextBtn) nextBtn.classList.add('visible');
        if (pageCounter) pageCounter.classList.add('visible');

        setTimeout(() => {
          envelopeWrapper.classList.remove('open');
          envelopeWrapper.classList.add('minimized');
          isAnimating = false;
        }, 400);
      }, 600);
    } else if (envelopeWrapper.classList.contains('minimized')) {
      isAnimating = true;

      if (prevBtn) {
        prevBtn.classList.remove('visible');
        prevBtn.disabled = true;
      }
      if (nextBtn) {
        nextBtn.classList.remove('visible');
        nextBtn.disabled = true;
      }
      if (pageCounter) pageCounter.classList.remove('visible');

      cards.forEach((card) => {
        card.classList.remove('active', 'pushed-left', 'pushed-right');
      });

      envelopeWrapper.classList.remove('minimized');

      setTimeout(() => {
        if (backdrop) backdrop.classList.remove('active');
        currentIndex = -1;
        isOpen = false;
        isAnimating = false;
      }, 800);
    }
  });

  function updateGallery() {
    cards.forEach((card, index) => {
      card.classList.remove('active', 'pushed-left', 'pushed-right');

      if (index === currentIndex) {
        card.classList.add('active');
      } else if (index < currentIndex) {
        card.classList.add('pushed-left');
      } else {
        card.classList.add('pushed-right');
      }
    });

    if (pageCounter && currentIndex >= 0) {
      pageCounter.textContent = `${currentIndex + 1} / ${cards.length}`;
    }

    if (prevBtn) prevBtn.disabled = currentIndex <= 0;
    if (nextBtn) nextBtn.disabled = currentIndex >= cards.length - 1;
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (currentIndex < cards.length - 1) {
        currentIndex++;
        updateGallery();
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (currentIndex > 0) {
        currentIndex--;
        updateGallery();
      }
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAlbum);
} else {
  initAlbum();
}