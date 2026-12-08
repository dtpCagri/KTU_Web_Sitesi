/* =========================================================
   KTÜ — Çok sayfalı front-end motoru
   Lenis · GSAP 3 + ScrollTrigger · Three.js · Sayfa geçişleri
   Her modül yalnızca ilgili öğe sayfada varsa çalışır.
   ========================================================= */
(() => {
  const D = window.KTU || {};
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const hasLenis = typeof window.Lenis !== 'undefined';
  const hasThree = typeof window.THREE !== 'undefined';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const page = document.body.dataset.page || 'home';
  const motion = hasGSAP && !reduce;

  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  /* ---------- 1. Lenis yumuşak kaydırma (yalnızca fare/trackpad; mobilde doğal dokunmatik akış) ---------- */
  let lenis = null;
  if (hasLenis && finePointer && !reduce) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    if (hasGSAP) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(time => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  const scrollToTarget = target => {
    if (lenis) lenis.scrollTo(target, { offset: -80 });
    else if (typeof target === 'number') window.scrollTo({ top: target, behavior: reduce ? 'auto' : 'smooth' });
    else $(target)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };
  const lockScroll = on => {
    if (on) { lenis?.stop(); document.documentElement.style.overflow = 'hidden'; }
    else { lenis?.start(); document.documentElement.style.overflow = ''; }
  };

  /* ---------- 2. Sayfa geçiş perdesi ---------- */
  const curtain = $('[data-curtain]');
  const currentFile = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  const liftCurtain = () => {
    if (!curtain) return;
    if (reduce) { curtain.style.display = 'none'; return; }
    curtain.classList.add('is-up');
  };
  const navigate = url => {
    if (!curtain || reduce) { location.href = url; return; }
    curtain.classList.remove('is-up');
    curtain.classList.add('is-below');
    void curtain.offsetWidth; // yeniden akış: geçiş başlangıcını sabitle
    curtain.classList.remove('is-below');
    curtain.classList.add('is-cover');
    setTimeout(() => { location.href = url; }, 620);
  };
  window.addEventListener('pageshow', e => {
    if (e.persisted && curtain) { curtain.classList.remove('is-cover'); curtain.classList.add('is-up'); }
  });

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const href = a.getAttribute('href');
    if (!href || /^(https?:|mailto:|tel:)/i.test(href)) return;
    if (href === '#') {
      e.preventDefault();
      if (a.matches('[data-totop]')) scrollToTarget(0);
      return;
    }
    const [file, hash] = href.split('#');
    const samePage = !file || file.toLowerCase() === currentFile;
    if (samePage && hash) {
      const target = document.getElementById(hash);
      if (target) { e.preventDefault(); closeOverlays(); scrollToTarget(target); history.replaceState(null, '', '#' + hash); }
      return;
    }
    if (/\.html$/i.test(file)) { e.preventDefault(); closeOverlays(); navigate(href); }
  });

  /* ---------- 3. Saat & yıl ---------- */
  const clockEl = $('[data-clock]');
  const fmtClock = new Intl.DateTimeFormat('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' });
  const tick = () => { if (clockEl) clockEl.textContent = fmtClock.format(new Date()); };
  tick(); setInterval(tick, 15000);
  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ---------- 4. Akıllı başlık + yapışkan alt gezinti (.subnav) ---------- */
  const header = $('[data-header]');
  const progressBar = $('[data-progress]');
  const darkHero = $('[data-dark-hero]');
  const heroStage = $('[data-hero-stage]');
  const subnav = $('.subnav');
  const subnavLinks = subnav ? $$('a[href^="#"]', subnav) : [];
  const subnavSections = subnavLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  let lastY = window.scrollY;

  const darkLimit = () => {
    if (heroStage) return heroStage.offsetHeight - window.innerHeight * 0.45;
    if (darkHero) return darkHero.offsetTop + darkHero.offsetHeight - 90;
    return -1;
  };
  const updateHeader = () => {
    if (!header) return;
    const sy = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.transform = `scaleX(${max > 0 ? sy / max : 0})`;
    const limit = darkLimit();
    const overDark = sy < limit;
    header.classList.toggle('is-over-video', overDark);
    header.classList.toggle('is-compact', sy > 90);
    if (!menu?.classList.contains('is-open')) {
      if (sy > Math.max(limit, 200) + 160 && sy > lastY + 4) header.classList.add('is-hidden');
      else if (sy < lastY - 4 || overDark) header.classList.remove('is-hidden');
    }

    // .subnav: header gizliyken ekranın en tepesine (0px) oturur, görünürken header'ın hemen altına kayar
    if (subnav) {
      const headerH = header.offsetHeight;
      const headerVisible = !header.classList.contains('is-hidden');
      subnav.style.setProperty('--subnav-top', headerVisible ? headerH + 'px' : '0px');
      const heroBottom = darkHero ? darkHero.offsetTop + darkHero.offsetHeight : 0;
      subnav.classList.toggle('is-stuck', sy >= heroBottom - headerH);

      // Aktif bölüm vurgusu (scroll spy)
      if (subnavSections.length) {
        let activeId = subnavSections[0].id;
        const probe = sy + headerH + 140;
        for (const sec of subnavSections) {
          if (sec.offsetTop <= probe) activeId = sec.id;
        }
        subnavLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + activeId));
      }
    }
    lastY = sy;
  };
  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('resize', updateHeader);

  /* ---------- 5. Tam ekran menü ---------- */
  const menu = $('[data-menu]');
  const openMenuBtns = $$('[data-menu-open]');
  const closeMenuBtn = $('[data-menu-close]');
  $$('.menu__col').forEach(col => $$(':scope > a', col).forEach((a, i) => a.style.setProperty('--i', i)));
  const setMenu = open => {
    if (!menu) return;
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    openMenuBtns.forEach(b => b.setAttribute('aria-expanded', String(open)));
    lockScroll(open);
    if (open) setTimeout(() => closeMenuBtn?.focus(), 250);
  };
  openMenuBtns.forEach(b => b.addEventListener('click', () => setMenu(true)));
  closeMenuBtn?.addEventListener('click', () => setMenu(false));
  updateHeader();

  /* ---------- 6. Haber çekmecesi ---------- */
  const drawer = $('[data-drawer]');
  const openDrawer = item => {
    if (!drawer || !item) return;
    $('[data-drawer-meta]').textContent = `${item.date} · ${item.catLabel}`;
    $('[data-drawer-img]').src = item.img;
    $('[data-drawer-img]').alt = item.title;
    $('[data-drawer-title]').textContent = item.title;
    $('[data-drawer-text]').innerHTML = `<p>${item.excerpt}</p><p class="muted">Haberin tam metni, fotoğraf galerisi ve ilgili bağlantılar KTÜ Kurumsal İletişim Koordinatörlüğü sayfasında yer almaktadır.</p>`;
    const dLink = $('[data-drawer-link]');
    if (dLink) dLink.href = item.url || 'https://www.ktu.edu.tr/tr/haberler';
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    lockScroll(true);
  };
  const closeDrawer = () => {
    if (!drawer?.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    lockScroll(false);
  };
  $$('[data-drawer-close]').forEach(el => el.addEventListener('click', closeDrawer));

  /* ---------- 7. Komut paleti ---------- */
  const cmd = $('[data-cmd]');
  const cmdInput = $('[data-cmd-input]');
  const cmdResults = $('[data-cmd-results]');
  const setCmd = open => {
    if (!cmd) return;
    cmd.classList.toggle('is-open', open);
    cmd.setAttribute('aria-hidden', String(!open));
    lockScroll(open);
    if (open) { cmdInput.value = ''; renderCmd(''); setTimeout(() => cmdInput.focus(), 50); }
  };
  function closeOverlays() {
    if (menu?.classList.contains('is-open')) setMenu(false);
    if (cmd?.classList.contains('is-open')) setCmd(false);
    closeDrawer();
  }

  const goNews = n => (page === 'haberler' || page === 'home') ? openDrawer(n) : navigate('haberler.html#' + n.id);
  const searchIndex = [
    ...(D.pages || []).map(p => ({ title: p.title, sub: p.sub, cat: 'Sayfa', action: () => navigate(p.url) })),
    ...Object.entries(D.units || {}).flatMap(([type, list]) => list.map(([t, l]) => ({
      title: t, sub: D.places[l], cat: type === 'fakulte' ? 'Fakülte' : type === 'enstitu' ? 'Enstitü' : 'Yüksekokul',
      action: () => page === 'akademik' ? (scrollToTarget('#birimler'), activatePlace(l)) : navigate('akademik.html#birimler')
    }))),
    ...(D.news || []).map(n => ({ title: n.title, sub: n.date, cat: 'Haber', action: () => goNews(n) })),
    ...(D.events || []).map(ev => ({ title: ev[2], sub: `${ev[0].split('-').reverse().join('.')} · ${ev[4]}`, cat: 'Etkinlik', action: () => navigate('etkinlikler.html') }))
  ];
  let cmdList = [], cmdIdx = 0;
  function renderCmd(q) {
    const term = q.trim().toLocaleLowerCase('tr');
    cmdList = term
      ? searchIndex.filter(x => (x.title + ' ' + x.sub + ' ' + x.cat).toLocaleLowerCase('tr').includes(term)).slice(0, 9)
      : searchIndex.filter(x => x.cat === 'Sayfa');
    cmdIdx = 0;
    cmdResults.innerHTML = cmdList.length
      ? cmdList.map((it, i) => `<button class="cmd__item ${i === 0 ? 'is-selected' : ''}" data-cmd-idx="${i}"><span><strong>${it.title}</strong><small>${it.sub}</small></span><span class="cmd__cat mono">${it.cat}</span></button>`).join('')
      : '<p class="cmd__empty">Sonuç bulunamadı.</p>';
  }
  const markCmd = () => $$('.cmd__item', cmdResults).forEach((el, i) => el.classList.toggle('is-selected', i === cmdIdx));
  $$('[data-cmd-open]').forEach(b => b.addEventListener('click', () => setCmd(true)));
  $$('[data-cmd-close]').forEach(el => el.addEventListener('click', () => setCmd(false)));
  cmdInput?.addEventListener('input', e => renderCmd(e.target.value));
  cmdResults?.addEventListener('click', e => {
    const b = e.target.closest('[data-cmd-idx]');
    if (!b) return;
    const it = cmdList[+b.dataset.cmdIdx];
    setCmd(false); it?.action();
  });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setCmd(!cmd.classList.contains('is-open')); return; }
    if (e.key === 'Escape') closeOverlays();
    if (cmd?.classList.contains('is-open') && cmdList.length) {
      if (e.key === 'ArrowDown') { e.preventDefault(); cmdIdx = (cmdIdx + 1) % cmdList.length; markCmd(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); cmdIdx = (cmdIdx - 1 + cmdList.length) % cmdList.length; markCmd(); }
      if (e.key === 'Enter') { e.preventDefault(); const it = cmdList[cmdIdx]; setCmd(false); it?.action(); }
    }
  });

  /* ---------- 8. Ana sayfa: tam ekran video + kaybolma ---------- */
  const heroVideo = $('[data-hero-video]');
  if (heroStage) {
    const wrap = $('[data-hero-video-wrap]');
    const content = $('[data-hero-content]');
    const cue = $('[data-scroll-cue]');
    let userPaused = false;
    heroVideo?.play().catch(() => {});
    $('[data-video-toggle]')?.addEventListener('click', () => {
      const icon = $('[data-video-icon]'), text = $('[data-video-text]');
      if (heroVideo.paused) { userPaused = false; heroVideo.play().catch(() => {}); icon.textContent = '❚❚'; text.textContent = 'Duraklat'; }
      else { userPaused = true; heroVideo.pause(); icon.textContent = '▶'; text.textContent = 'Oynat'; }
    });
    $('[data-video-mute]')?.addEventListener('click', () => {
      heroVideo.muted = !heroVideo.muted;
      $('[data-mute-text]').textContent = heroVideo.muted ? 'Ses: Kapalı' : 'Ses: Açık';
    });
    if (motion) {
      gsap.from('.hero-kicker', { y: 18, opacity: 0, duration: .9, ease: 'power3.out', delay: .45 });
      gsap.from('.hero-title .mask > span', { y: '108%', duration: 1.15, stagger: .12, ease: 'power4.out', delay: .55 });
      gsap.from('.hero-bottom', { y: 24, opacity: 0, duration: .95, ease: 'power3.out', delay: .85 });
      gsap.from(cue, { opacity: 0, duration: .8, delay: 1.2 });
      gsap.timeline({
        scrollTrigger: {
          trigger: heroStage, start: 'top top', end: 'bottom top', scrub: 0.75,
          onLeave: () => { if (!userPaused) heroVideo?.pause(); },
          onEnterBack: () => { if (!userPaused) heroVideo?.play().catch(() => {}); }
        }
      })
        .to(cue, { opacity: 0, y: 14, duration: .2 }, 0)
        .to(content, { y: -90, opacity: 0, duration: .45, ease: 'power2.in' }, .05)
        .to(wrap, { scale: .84, borderRadius: '32px', opacity: 0, duration: .9, ease: 'power2.inOut' }, .08);
    }
  }

  /* ---------- 9. Alt sayfa kahramanı ---------- */
  const pageHero = $('[data-page-hero]');
  if (pageHero && motion) {
    gsap.from($$('.page-hero__title .mask > span', pageHero), { y: '108%', duration: 1.1, stagger: .1, ease: 'power4.out', delay: .45 });
    gsap.from($$('.page-hero__crumbs, .page-hero__lead, .page-hero__meta', pageHero), { y: 18, opacity: 0, duration: .9, stagger: .08, ease: 'power3.out', delay: .7 });
    const bg = $('.page-hero__bg', pageHero);
    if (bg) {
      gsap.fromTo(bg, { scale: 1.12 }, { scale: 1, duration: 1.8, ease: 'power3.out', delay: .3 });
      gsap.to(bg, { yPercent: 18, ease: 'none', scrollTrigger: { trigger: pageHero, start: 'top top', end: 'bottom top', scrub: true } });
    }
  }

  /* ---------- 10. Haberler ---------- */
  const newsCard = (n, featured) => `
    <article class="ncard ${featured ? 'ncard--featured' : ''}" data-news-id="${n.id}" data-cursor-text="Oku" tabindex="0" role="button" aria-label="${n.title}">
      <div class="ncard__media"><img src="${n.img}" alt="" loading="lazy" width="600" height="450"></div>
      <div class="ncard__body">
        <p class="ncard__meta mono">${n.date} · ${n.catLabel}</p>
        <h3 class="ncard__title">${n.title}</h3>
        <p class="ncard__ex">${n.excerpt}</p>
        <span class="ncard__more">Haberi oku <span aria-hidden="true">→</span></span>
      </div>
    </article>`;
  const bindNews = grid => {
    grid.addEventListener('click', e => {
      const c = e.target.closest('[data-news-id]');
      if (c) openDrawer(D.news.find(n => n.id === c.dataset.newsId));
    });
    grid.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-news-id]')) { e.preventDefault(); e.target.closest('[data-news-id]').click(); }
    });
  };

  const newsGrid = $('[data-news-grid]');
  if (newsGrid && D.news) {
    const limit = +newsGrid.dataset.limit || D.news.length;
    const render = cat => {
      const items = (cat === 'all' ? D.news : D.news.filter(n => n.cat === cat)).slice(0, limit);
      newsGrid.innerHTML = items.map((n, i) => newsCard(n, newsGrid.dataset.featured !== 'false' && cat === 'all' && i === 0)).join('');
      if (motion) gsap.fromTo($$('.ncard', newsGrid), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .6, stagger: .05, ease: 'power3.out' });
    };
    bindNews(newsGrid);
    $$('[data-news-filters] button').forEach(btn => btn.addEventListener('click', () => {
      $$('[data-news-filters] button').forEach(b => b.setAttribute('aria-selected', String(b === btn)));
      render(btn.dataset.cat);
    }));
    render('all');
    const hashItem = D.news.find(n => n.id === location.hash.slice(1));
    if (hashItem) setTimeout(() => openDrawer(hashItem), 900);
  }

  /* ---------- 11. Akademik birimler + harita ---------- */
  const unitsList = $('[data-units]');
  const pins = $$('.pin');
  const readout = $('[data-readout]');
  function activatePlace(key) {
    pins.forEach(p => p.classList.toggle('is-active', p.dataset.place === key));
    if (readout && D.places?.[key]) readout.textContent = D.places[key];
  }
  if (unitsList && D.units) {
    let currentTab = 'fakulte';
    const search = $('[data-unit-search]');
    const render = (tab, query = '') => {
      const q = query.trim().toLocaleLowerCase('tr');
      const all = [...D.units.fakulte, ...D.units.enstitu, ...D.units.myo];
      const src = q ? all.filter(([n]) => n.toLocaleLowerCase('tr').includes(q)) : D.units[tab];
      if (!src.length) { unitsList.innerHTML = `<li class="cmd__empty">“${query}” için eşleşen birim bulunamadı.</li>`; return; }
      unitsList.innerHTML = src.map(([n, l, u]) => `<li><a href="${u || 'https://www.ktu.edu.tr/tr/akademikyapi'}" target="_blank" rel="noopener" data-loc="${l}">${n}<small>${D.shortPlace[l]}</small></a></li>`).join('');
      activatePlace(src[0][1]);
    };
    unitsList.addEventListener('pointerover', e => { const a = e.target.closest('a'); if (a) activatePlace(a.dataset.loc); });
    unitsList.addEventListener('focusin', e => { const a = e.target.closest('a'); if (a) activatePlace(a.dataset.loc); });
    $$('[data-tab]').forEach(btn => btn.addEventListener('click', () => {
      currentTab = btn.dataset.tab;
      if (search) search.value = '';
      $$('[data-tab]').forEach(b => b.setAttribute('aria-selected', String(b === btn)));
      render(currentTab);
    }));
    search?.addEventListener('input', e => render(currentTab, e.target.value));
    render('fakulte');
  }

  /* ---------- 12. Etkinlikler (+ .ics) ---------- */
  const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const dayDiff = iso => Math.round((new Date(iso + 'T00:00:00') - today) / 864e5);
  const statusOf = n => n < 0 ? ['Tamamlandı', 'is-past'] : n === 0 ? ['Bugün', 'is-soon'] : n === 1 ? ['Yarın', 'is-soon'] : [`${n} gün sonra`, n <= 4 ? 'is-soon' : ''];
  const downloadICS = ev => {
    const [iso, time, title, sub, place] = ev;
    const d = iso.replace(/-/g, '');
    const [h, m] = time.split(':');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//KTU//Etkinlik//TR', 'BEGIN:VEVENT',
      `DTSTART:${d}T${h}${m}00`, `DTEND:${d}T${String(Math.min(23, +h + 1)).padStart(2, '0')}${m}00`,
      `SUMMARY:${title}`, `DESCRIPTION:${sub}`, `LOCATION:${place}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    a.download = `ktu-etkinlik-${iso}.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const board = $('[data-board]');
  if (board && D.events) {
    const render = type => {
      const list = D.events.map((ev, i) => [ev, i]).filter(([ev]) => type === 'all' || ev[5] === type);
      board.innerHTML = list.map(([ev, i]) => {
        const d = new Date(ev[0] + 'T00:00:00');
        const [st, cls] = statusOf(dayDiff(ev[0]));
        return `<div class="board__row" role="row">
          <span class="board__date" role="cell">${String(d.getDate()).padStart(2, '0')}<small>${months[d.getMonth()]}</small></span>
          <span class="board__time" role="cell">${ev[1]}</span>
          <span class="board__title" role="cell"><a href="${ev[6] || 'https://www.ktu.edu.tr/tr/etkinlikler'}" target="_blank" rel="noopener">${ev[2]}</a><small>${ev[3]}</small></span>
          <span class="board__place" role="cell">${ev[4]}</span>
          <span class="board__act" role="cell"><span class="board__status ${cls}">${st}</span><button class="ics-btn" data-ics="${i}" title="Takvime ekle (.ics)">+ Takvim</button></span>
        </div>`;
      }).join('');
      if (motion) gsap.fromTo($$('.board__row', board), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .5, stagger: .04, ease: 'power3.out' });
    };
    board.addEventListener('click', e => { const b = e.target.closest('[data-ics]'); if (b) downloadICS(D.events[+b.dataset.ics]); });
    $$('[data-event-filters] button').forEach(btn => btn.addEventListener('click', () => {
      $$('[data-event-filters] button').forEach(b => b.setAttribute('aria-selected', String(b === btn)));
      render(btn.dataset.type);
    }));
    render('all');
  }

  // Ana sayfa: sıradaki etkinlikler (kısa liste)
  const mini = $('[data-events-mini]');
  if (mini && D.events) {
    const upcoming = D.events.filter(ev => dayDiff(ev[0]) >= 0).slice(0, +mini.dataset.limit || 3);
    mini.innerHTML = upcoming.map(ev => {
      const d = new Date(ev[0] + 'T00:00:00');
      const [st, cls] = statusOf(dayDiff(ev[0]));
      return `<li><a href="etkinlikler.html" class="mini-ev">
        <span class="mini-ev__date"><b>${String(d.getDate()).padStart(2, '0')}</b><small class="mono">${months[d.getMonth()]} · ${ev[1]}</small></span>
        <span class="mini-ev__title">${ev[2]}<small>${ev[4]}</small></span>
        <span class="board__status ${cls}">${st}</span>
      </a></li>`;
    }).join('');
  }

  // Duyurular
  $$('[data-notices]').forEach(ul => {
    const limit = +ul.dataset.limit || D.notices.length;
    ul.innerHTML = D.notices.slice(0, limit).map(([t, title, unit, url]) =>
      `<li><a href="${url}" target="_blank" rel="noopener"><time class="mono">${t}</time><span>${title}<small>${unit}</small></span></a></li>`).join('');
  });

  /* ---------- 13. Sayaçlar, görünürlük, paralaks, yatay tarihçe ---------- */
  const nf = new Intl.NumberFormat('tr-TR');
  const countUp = el => {
    const target = +el.dataset.count;
    if (!motion) { el.textContent = nf.format(target); return; }
    const o = { v: 0 };
    gsap.to(o, { v: target, duration: 1.8, ease: 'power3.out', onUpdate: () => { el.textContent = nf.format(Math.round(o.v)); } });
  };

  if (motion) {
    $$('[data-reveal]').forEach(el => gsap.from(el, { y: 28, opacity: 0, duration: .95, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    $$('[data-reveal-stagger]').forEach(group => gsap.from(group.children, {
      y: 30, opacity: 0, duration: .85, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: group, start: 'top 85%', once: true }
    }));
    $$('[data-count]').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => countUp(el) }));
    $$('[data-parallax-media]').forEach(m => gsap.to(m, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: m.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));

    const hStage = $('[data-history-stage]');
    const hTrack = $('[data-history-track]');
    if (hStage && hTrack) {
      const hBar = $('[data-history-bar]'), hYear = $('[data-history-year]');
      const eras = $$('.era', hTrack);
      gsap.matchMedia().add('(min-width: 901px)', () => {
        const dist = () => Math.max(0, hTrack.scrollWidth - window.innerWidth + 40);
        gsap.to(hTrack, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: {
            trigger: hStage, pin: $('[data-history-pin]'), scrub: .85, start: 'top top',
            end: () => '+=' + (dist() + 240), invalidateOnRefresh: true,
            onUpdate: self => {
              if (hBar) hBar.style.transform = `scaleX(${self.progress})`;
              const idx = Math.min(eras.length - 1, Math.floor(self.progress * eras.length));
              if (hYear && eras[idx]) hYear.textContent = eras[idx].dataset.yearMark;
            }
          }
        });
      });
    }
    // Hash ile gelindiyse pin hesaplamalarından sonra hedefe kay
    if (location.hash && $(location.hash) && !D.news?.some(n => '#' + n.id === location.hash)) {
      window.addEventListener('load', () => { ScrollTrigger.refresh(); setTimeout(() => scrollToTarget(location.hash), 350); });
    }
  } else {
    $$('[data-count]').forEach(el => { el.textContent = nf.format(+el.dataset.count); });
  }

  /* ---------- 14. Kayan bant ---------- */
  $$('.marquee__row').forEach(row => { row.innerHTML += row.innerHTML; });

  /* ---------- 15. Akordeon: aynı anda tek soru açık ---------- */
  $$('[data-accordion]').forEach(group => {
    $$('details', group).forEach(d => d.addEventListener('toggle', () => {
      if (d.open) $$('details', group).forEach(o => { if (o !== d) o.open = false; });
    }));
  });

  /* ---------- 16. Three.js WebGL dalga alanı ---------- */
  $$('[data-webgl-sea]').forEach(canvas => {
    if (!hasThree || reduce) return;
    try {
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(46, 1, .1, 200);
      camera.position.set(0, 14, 28); camera.lookAt(0, 0, 0);
      const cols = 70, rows = 38, count = cols * rows;
      const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
      const c1 = new THREE.Color('#2c6e4f'), c2 = new THREE.Color('#4fa3e0');
      let i = 0;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        pos[i * 3] = (c - cols / 2) * .95; pos[i * 3 + 2] = (r - rows / 2) * .95;
        const m = c1.clone().lerp(c2, r / rows);
        col[i * 3] = m.r; col[i * 3 + 1] = m.g; col[i * 3 + 2] = m.b; i++;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      scene.add(new THREE.Points(geo, new THREE.PointsMaterial({ size: .17, vertexColors: true, transparent: true, opacity: .75 })));
      const resize = () => {
        const w = canvas.parentElement.clientWidth, h = canvas.parentElement.clientHeight;
        renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
      };
      resize(); window.addEventListener('resize', resize);
      let mx = 0, my = 0, visible = false;
      window.addEventListener('pointermove', e => { mx = (e.clientX / innerWidth - .5) * 2; my = (e.clientY / innerHeight - .5) * 2; }, { passive: true });
      new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(canvas.parentElement);
      const clock = new THREE.Clock();
      const loop = () => {
        requestAnimationFrame(loop);
        if (!visible) return;
        const t = clock.getElapsedTime() * .55, p = geo.attributes.position.array;
        for (let k = 0; k < count; k++) p[k * 3 + 1] = Math.sin(p[k * 3] * .24 + t) * 1.15 + Math.cos(p[k * 3 + 2] * .28 + t * .8) * .9;
        geo.attributes.position.needsUpdate = true;
        camera.position.x += (mx * 3.5 - camera.position.x) * .03;
        camera.position.y += (14 - my * 2 - camera.position.y) * .03;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      };
      loop();
    } catch (_) { /* WebGL desteklenmiyorsa sessizce geç */ }
  });

  /* ---------- 17. İmleç & manyetik butonlar ---------- */
  const cursor = $('[data-cursor]');
  const cursorLabel = $('[data-cursor-label]');
  if (cursor && finePointer && !reduce) {
    let cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY;
      cursor.classList.add('is-visible');
      const lbl = e.target.closest('[data-cursor-text]');
      const hov = e.target.closest('a, button, summary');
      cursor.classList.toggle('is-label', !!lbl);
      cursor.classList.toggle('is-hover', !lbl && !!hov);
      if (lbl) cursorLabel.textContent = lbl.dataset.cursorText;
    }, { passive: true });
    document.addEventListener('mouseleave', () => cursor.classList.remove('is-visible'));
    const move = () => { cx += (tx - cx) * .18; cy += (ty - cy) * .18; cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; requestAnimationFrame(move); };
    requestAnimationFrame(move);
    $$('[data-magnetic]').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate3d(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .22}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- Açılış ---------- */
  requestAnimationFrame(() => { liftCurtain(); document.body.classList.remove('is-loading'); });
})();
