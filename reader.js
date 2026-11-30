// Script reader on scriptwriting.html. Each [data-reader] steps through page
// images (data-src with {n} for the page number, data-count pages). Click the
// left or right half of the page, use the arrows, arrow keys or a swipe. The
// chapter bar fills like a video progress bar; clicking a segment jumps to the
// page its scene starts on.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('[data-reader]').forEach((reader) => {
    const count = Number(reader.dataset.count);
    const src = (n) => reader.dataset.src.replace('{n}', n);
    const title = reader.dataset.title;
    const img = reader.querySelector('.reader-page');
    const now = reader.querySelector('.reader-now');
    const counter = reader.querySelector('.reader-count');
    const chapters = [...reader.querySelectorAll('.chapters button')];
    const prevs = reader.querySelectorAll('.prev');
    const nexts = reader.querySelectorAll('.next');
    let page = 1;

    // Warm the cache so page turns are instant.
    const preload = (n) => {
      if (n >= 1 && n <= count) new Image().src = src(n);
    };

    // What's on this page: the scenes that start here, else the scene still
    // running from an earlier page. data-end names a closing page that sits
    // after every scene (e.g. alternate hooks).
    // Each scene reads like a video chapter: its start time, then its name.
    const chapter = (c, suffix = '') => {
      const span = document.createElement('span');
      const time = document.createElement('time');
      time.textContent = c.dataset.time;
      span.append(time, c.textContent + suffix);
      return span;
    };

    function label() {
      if (page === 1) return ['Overview'];
      if (page === count && reader.dataset.end) return [reader.dataset.end];
      const here = chapters.filter((c) => Number(c.dataset.page) === page);
      if (here.length) {
        return here.flatMap((c, i) => (i ? [' · ', chapter(c)] : [chapter(c)]));
      }
      const last = chapters.filter((c) => Number(c.dataset.page) < page).pop();
      return last ? [chapter(last, ', continued')] : [];
    }

    function go(n, from) {
      n = Math.min(count, Math.max(1, n));
      if (n === page && from !== 'init') return;
      const dir = n > page ? 1 : -1;
      page = n;

      img.src = src(page);
      img.alt = `${title} script, page ${page} of ${count}`;
      if (from !== 'init' && !still.matches) {
        img.animate(
          [
            { opacity: 0, transform: `translateX(${dir * 24}px) rotate(${dir * 0.6}deg)` },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)' }
        );
      }

      counter.textContent = `${page} / ${count}`;
      now.replaceChildren(...label());
      chapters.forEach((c) => {
        const p = Number(c.dataset.page);
        c.classList.toggle('done', p < page);
        c.classList.toggle('on', p === page);
      });
      prevs.forEach((b) => (b.disabled = page === 1));
      nexts.forEach((b) => (b.disabled = page === count));
      preload(page + 1);
      preload(page - 1);
    }

    prevs.forEach((b) => b.addEventListener('click', () => go(page - 1)));
    nexts.forEach((b) => b.addEventListener('click', () => go(page + 1)));
    chapters.forEach((c) =>
      c.addEventListener('click', () => go(Number(c.dataset.page)))
    );

    reader.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') go(page + 1);
      else if (e.key === 'ArrowLeft') go(page - 1);
      else return;
      e.preventDefault();
    });

    // Horizontal swipe on touch screens; vertical drags still scroll the page.
    let x0 = null;
    let y0 = null;
    const stage = reader.querySelector('.reader-stage');
    stage.addEventListener('touchstart', (e) => {
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
    }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(page + (dx < 0 ? 1 : -1));
      x0 = y0 = null;
    });

    go(1, 'init');
  });
})();
