// script.js
document.addEventListener('DOMContentLoaded', () => {

  let isTransitioning = false;

  function fetchFreshPage(url) {
    const cacheBusterUrl = url + (url.includes('?') ? '&' : '?') + 't=' + Date.now();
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
    const pageName = url.split('/').pop().split('?')[0].split('#')[0];
    return pageName === '' || pageName === 'index.html' || pageName === 'main.html';
  }

  function getTargetUrl(targetLink) {
    const href = targetLink.getAttribute('href');
    if (href && (href.includes('album.html') || href.includes('diary.html') || href.includes('ptb.html') || href.includes('sktpd.html'))) {
      return href;
    }

    const className = targetLink.className || '';
    const idName = targetLink.id || '';
    const textContent = (targetLink.textContent || '').toLowerCase();

    if (className.includes('faceid') || idName.includes('faceid') || textContent.includes('face id') || textContent.includes('faceid')) {
      return 'album.html';
    }
    if (className.includes('lovebook') || idName.includes('lovebook') || textContent.includes('lovebook')) {
      return 'diary.html';
    }
    if (className.includes('photobooth') || idName.includes('photobooth') || textContent.includes('photobooth')) {
      return 'ptb.html';
    }
    if (className.includes('sketchpad') || idName.includes('sketchpad') || textContent.includes('sketchpad')) {
      return 'sktpd.html';
    }

    return href;
  }

  document.addEventListener('click', (e) => {
    if (isTransitioning) {
      e.preventDefault();
      return;
    }

    const targetLink = e.target.closest('.tile, a, .btn-back');
    if (targetLink) {
      const targetUrl = getTargetUrl(targetLink);

      if (!targetUrl || targetUrl.startsWith('#') || targetUrl.startsWith('javascript:')) return;

      e.preventDefault();
      isTransitioning = true;

      if (isMainPage(targetUrl)) {
        playPaperTearTransition(targetUrl);
      } else {
        playDoodleEraseTransition(targetUrl);
      }
    }
  });

  window.addEventListener('popstate', () => {
    window.location.reload();
  });

  function syncHeadStylesheets(newDoc) {
    const currentLinks = Array.from(document.querySelectorAll('link[rel="stylesheet"]'));
    const newLinks = Array.from(newDoc.querySelectorAll('link[rel="stylesheet"]'));

    const normalize = (href) => {
      try {
        return new URL(href, window.location.href).pathname;
      } catch (e) {
        return href;
      }
    };

    const newHrefs = newLinks.map(l => normalize(l.getAttribute('href')));
    const currentHrefs = currentLinks.map(l => normalize(l.getAttribute('href')));

    currentLinks.forEach(link => {
      const href = normalize(link.getAttribute('href'));
      if (!newHrefs.includes(href)) {
        link.remove();
      }
    });

    newLinks.forEach(link => {
      const href = normalize(link.getAttribute('href'));
      if (!currentHrefs.includes(href)) {
        const newLink = document.createElement('link');
        newLink.rel = 'stylesheet';
        newLink.href = link.getAttribute('href');
        document.head.appendChild(newLink);
      }
    });
  }

  function executePageScripts() {
    const scripts = document.querySelectorAll('script');
    scripts.forEach(oldScript => {
      const fileName = oldScript.src
        ? oldScript.src.split('/').pop().split('?')[0]
        : '';
      if (fileName === 'script.js') return;
      const newScript = document.createElement('script');
      Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
      newScript.appendChild(document.createTextNode(oldScript.innerHTML));
      oldScript.parentNode.replaceChild(newScript, oldScript);
    });
  }

  function playPaperTearTransition(targetUrl) {
    const pagePromise = fetchFreshPage(targetUrl);

    const w = window.innerWidth;
    const h = window.innerHeight;

    const points = [];
    const segments = 24;
    const stepY = h / segments;
    const centerX = w / 2;

    points.push({ x: centerX, y: 0 });
    for (let i = 1; i < segments; i++) {
      const randomOffset = (Math.random() - 0.5) * 36;
      points.push({ x: centerX + randomOffset, y: i * stepY });
    }
    points.push({ x: centerX, y: h });

    let pathLeft = `M 0,0 L ${points[0].x},${points[0].y} `;
    let pathRight = `M ${w},0 L ${points[0].x},${points[0].y} `;

    for (let i = 1; i < points.length; i++) {
      pathLeft += `L ${points[i].x},${points[i].y} `;
      pathRight += `L ${points[i].x},${points[i].y} `;
    }

    pathLeft += `L 0,${h} Z`;
    pathRight += `L ${w},${h} Z`;

    const overlay = document.createElement('div');
    overlay.className = 'paper-tear-overlay';
    overlay.innerHTML = `
      <svg class="paper-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
        <defs>
          <linearGradient id="doodleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ff7ea5" />
            <stop offset="30%" stop-color="#7ce0ea" />
            <stop offset="65%" stop-color="#ffb8ce" />
            <stop offset="100%" stop-color="#ffe066" />
          </linearGradient>
          <filter id="paper-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="8" flood-color="#000000" flood-opacity="0.35" />
          </filter>
        </defs>
        <path class="paper-piece piece-left" d="${pathLeft}" fill="url(#doodleGrad)" filter="url(#paper-shadow)"/>
        <path class="paper-piece piece-right" d="${pathRight}" fill="url(#doodleGrad)" filter="url(#paper-shadow)"/>
        <path class="rip-line" d="M ${points.map(p => `${p.x},${p.y}`).join(' L ')}" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="6,6"/>
      </svg>
      <div class="rip-icon">✂️</div>
    `;

    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
      overlay.classList.add('cutting');
    });

    setTimeout(async () => {
      const htmlText = await pagePromise;
      if (htmlText) {
        const parser = new DOMParser();
        const newDoc = parser.parseFromString(htmlText, 'text/html');

        document.title = newDoc.title;
        syncHeadStylesheets(newDoc);
        document.body.innerHTML = newDoc.body.innerHTML;
        document.body.appendChild(overlay);
        history.pushState({}, '', targetUrl);
        executePageScripts();
      } else {
        window.location.href = targetUrl;
        return;
      }

      requestAnimationFrame(() => {
        overlay.classList.remove('cutting');
        overlay.classList.add('tearing');
      });

      setTimeout(() => {
        overlay.remove();
        isTransitioning = false;
      }, 1000);
    }, 1250);
  }

  function playDoodleEraseTransition(targetUrl) {
    const pagePromise = fetchFreshPage(targetUrl);

    const canvas = document.createElement('canvas');
    canvas.className = 'doodle-canvas';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const path = [];
    const strokeCount = 10;
    const strokeHeight = (height + 250) / strokeCount;

    for (let i = 0; i <= strokeCount; i++) {
      const y = i * strokeHeight - 120;
      const isEven = i % 2 === 0;
      const xStart = isEven ? -200 : width + 200;
      const xEnd = isEven ? width + 200 : -200;

      const pointsPerStroke = 10;
      for (let j = 0; j <= pointsPerStroke; j++) {
        const ratio = j / pointsPerStroke;
        const currentX = xStart + (xEnd - xStart) * ratio;
        const currentY = y + (Math.random() * 20 - 10);
        path.push({ x: currentX, y: currentY });
      }
    }

    const offCanvas = document.createElement('canvas');
    offCanvas.width = width;
    offCanvas.height = height;
    const offCtx = offCanvas.getContext('2d');

    const grad = offCtx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#ff7ea5');
    grad.addColorStop(0.3, '#7ce0ea');
    grad.addColorStop(0.65, '#ffb8ce');
    grad.addColorStop(1, '#ffe066');

    offCtx.strokeStyle = grad;
    offCtx.lineWidth = 350;
    offCtx.lineCap = 'round';
    offCtx.lineJoin = 'round';

    offCtx.beginPath();
    offCtx.moveTo(path[0].x, path[0].y);
    for (let i = 1; i < path.length; i++) {
      offCtx.lineTo(path[i].x, path[i].y);
    }
    offCtx.stroke();

    let startTime = null;
    let pageSwapped = false;

    const doodleTime = 1600; 
    const eraseTime = 1200;  

    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;

      ctx.clearRect(0, 0, width, height);

      if (elapsed < doodleTime) {
        const progress = elapsed / doodleTime;
        const count = Math.max(1, Math.floor(progress * path.length));

        ctx.strokeStyle = grad;
        ctx.lineWidth = 350;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(path[0].x, path[0].y);
        for (let i = 1; i < count; i++) {
          ctx.lineTo(path[i].x, path[i].y);
        }
        ctx.stroke();

        const tip = path[count - 1];
        ctx.font = '54px sans-serif';
        ctx.fillText('✏️', tip.x - 25, tip.y - 25);

        requestAnimationFrame(animate);
      } 
      else {
        if (!pageSwapped) {
          pageSwapped = true;
          
          pagePromise.then(htmlText => {
            if (htmlText) {
              const parser = new DOMParser();
              const newDoc = parser.parseFromString(htmlText, 'text/html');

              document.title = newDoc.title;
              syncHeadStylesheets(newDoc);
              document.body.innerHTML = newDoc.body.innerHTML;
              history.pushState({}, '', targetUrl);
              executePageScripts();
            } else {
              window.location.href = targetUrl;
            }
          });
        }

        const eraseElapsed = elapsed - doodleTime;
        if (eraseElapsed < eraseTime) {
          const eraseProgress = eraseElapsed / eraseTime;

          ctx.globalCompositeOperation = 'source-over';
          ctx.drawImage(offCanvas, 0, 0);

          ctx.globalCompositeOperation = 'destination-out';
          ctx.lineWidth = 380; 
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          const eraseCount = Math.max(1, Math.floor(eraseProgress * path.length));

          ctx.beginPath();
          ctx.moveTo(path[0].x, path[0].y);
          for (let i = 1; i < eraseCount; i++) {
            ctx.lineTo(path[i].x, path[i].y);
          }
          ctx.stroke();

          ctx.globalCompositeOperation = 'source-over';
          const eraseTip = path[eraseCount - 1];
          ctx.font = '58px sans-serif';
          ctx.fillText('🧽', eraseTip.x - 25, eraseTip.y - 25);

          requestAnimationFrame(animate);
        } else {
          canvas.remove();
          isTransitioning = false;
        }
      }
    }

    requestAnimationFrame(animate);
  }
});