/* =========================================================
   KTÜ — Ortak sayfa bileşenleri
   Başlık, menü, arama paleti, haber çekmecesi, altbilgi ve
   sayfa geçiş perdesi her sayfaya buradan eklenir.
   Tek bir yerden düzenlenir; tüm sayfalar güncellenir.
   ========================================================= */
(() => {
  const page = document.body.dataset.page || 'home';
  const ext = 'target="_blank" rel="noopener"';
  const navItems = [
    ['kurumsal', 'kurumsal.html', 'Kurumsal'],
    ['akademik', 'akademik.html', 'Akademik'],
    ['arastirma', 'arastirma.html', 'Araştırma'],
    ['haberler', 'haberler.html', 'Haberler'],
    ['etkinlikler', 'etkinlikler.html', 'Etkinlikler']
  ];
  const cur = key => (key === page ? ' aria-current="page" class="is-current"' : '');

  const header = `
  <header class="header is-over-video" data-header>
    <div class="header__top">
      <div class="wrap header__top-in">
        <p class="header__badge"><span class="pulse-dot" aria-hidden="true"></span><span>Araştırma Üniversitesi · 1955</span></p>
        <nav aria-label="Hızlı bağlantılar" class="header__util">
          <a href="http://tanitim.ktu.edu.tr/oynatici.htm?tour=tur.json" ${ext}>Sanal Kampüs</a>
          <a href="https://www.ktu.edu.tr/mezun" ${ext}>Mezun</a>
          <a href="https://bys.ktu.edu.tr/BYS/bys.aspx?giris=3" ${ext}>E-Öğrenci</a>
          <a href="https://www.ktu.edu.tr/oir" ${ext}>International</a>
          <a href="kurumsal.html#iletisim">İletişim</a>
        </nav>
        <p class="header__meta mono">Trabzon <span data-clock>--:--</span></p>
      </div>
    </div>
    <div class="wrap header__main">
      <a href="index.html" class="brand" aria-label="Karadeniz Teknik Üniversitesi ana sayfa">
        <img src="assets/img/logo-2.png" alt="Karadeniz Teknik Üniversitesi" class="brand__img brand__img--light" width="700" height="254">
        <img src="assets/img/logo.png" alt="" aria-hidden="true" class="brand__img brand__img--dark" width="350" height="127">
      </a>
      <nav class="nav" aria-label="Ana menü">
        ${navItems.map(([k, u, t]) => `<a href="${u}"${cur(k)}>${t}</a>`).join('')}
      </nav>
      <div class="header__actions">
        <button class="cmd-trigger" data-cmd-open aria-label="Site içi arama (Ctrl+K)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
          <span class="cmd-trigger__text">Ara</span><kbd class="mono">⌘K</kbd>
        </button>
        <a href="aday.html" class="header__cta${page === 'aday' ? ' is-current' : ''}" data-magnetic>Aday Öğrenci</a>
        <button class="menu-btn" data-menu-open aria-expanded="false" aria-controls="menu" aria-label="Menüyü aç">
          <span class="menu-btn__label">Menü</span><span class="menu-btn__bars" aria-hidden="true"><i></i><i></i></span>
        </button>
      </div>
    </div>
    <div class="progress" aria-hidden="true"><span data-progress></span></div>
  </header>`;

  const menu = `
  <div class="menu" id="menu" data-menu aria-hidden="true">
    <div class="menu__bg" aria-hidden="true"></div>
    <div class="wrap menu__in">
      <div class="menu__top">
        <img src="assets/img/logo-2.png" alt="" class="menu__logo" width="700" height="254">
        <button class="menu__close" data-menu-close><span>Kapat</span><span class="menu__x" aria-hidden="true">×</span></button>
      </div>
      <div class="menu__grid">
        <div class="menu__col">
          <p class="menu__h mono">01 · <a href="kurumsal.html">Kurumsal</a></p>
          <a href="kurumsal.html#hakkinda">Hakkımızda</a><a href="kurumsal.html#bakis">Sayılarla KTÜ</a><a href="kurumsal.html#tarihce">Tarihçe</a><a href="kurumsal.html#yonetim">Yönetim ve Kalite</a><a href="kurumsal.html#iletisim">İletişim</a>
        </div>
        <div class="menu__col">
          <p class="menu__h mono">02 · <a href="akademik.html">Akademik</a></p>
          <a href="akademik.html#birimler">Fakülteler</a><a href="akademik.html#birimler">Enstitüler</a><a href="akademik.html#birimler">Yüksekokullar</a><a href="akademik.html#kaynaklar">Akademik Takvim</a><a href="akademik.html#kaynaklar">Uzaktan Eğitim</a>
        </div>
        <div class="menu__col">
          <p class="menu__h mono">03 · <a href="arastirma.html">Araştırma</a></p>
          <a href="arastirma.html#cern">CERN FCC</a><a href="arastirma.html#merkezler">UYGAR Merkezleri</a><a href="arastirma.html#siralamalar">Sıralamalar</a><a href="arastirma.html#cagrilar">Proje Çağrıları</a><a href="arastirma.html#ekosistem">Teknokent ve KTÜLabs</a>
        </div>
        <div class="menu__col">
          <p class="menu__h mono">04 · Gündem ve Öğrenci</p>
          <a href="haberler.html">Haberler</a><a href="etkinlikler.html">Etkinlikler</a><a href="etkinlikler.html#duyurular">Duyurular</a><a href="aday.html">Aday Öğrenci</a><a href="aday.html#sss">Sık Sorulan Sorular</a>
        </div>
      </div>
      <div class="menu__foot mono">
        <span>Karadeniz Teknik Üniversitesi · 61080 Ortahisar / Trabzon</span>
        <span>+90 462 377 3000 · kik@ktu.edu.tr</span>
      </div>
    </div>
  </div>`;

  const cmd = `
  <div class="cmd" data-cmd aria-hidden="true" role="dialog" aria-modal="true" aria-label="Hızlı arama">
    <div class="cmd__backdrop" data-cmd-close></div>
    <div class="cmd__panel">
      <div class="cmd__bar">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
        <input type="search" class="cmd__input" data-cmd-input placeholder="Sayfa, fakülte, haber veya etkinlik ara..." autocomplete="off">
        <button class="cmd__esc mono" data-cmd-close>ESC</button>
      </div>
      <div class="cmd__results" data-cmd-results></div>
      <div class="cmd__foot mono"><span>↑↓ gezin</span><span>↵ git</span><span>ESC kapat</span></div>
    </div>
  </div>`;

  const drawer = `
  <aside class="drawer" data-drawer aria-hidden="true" role="dialog" aria-modal="true" aria-label="Haber detayı">
    <div class="drawer__backdrop" data-drawer-close></div>
    <div class="drawer__panel">
      <div class="drawer__head">
        <p class="mono" data-drawer-meta></p>
        <button class="drawer__close" data-drawer-close aria-label="Kapat">Kapat ×</button>
      </div>
      <div class="drawer__body" data-lenis-prevent>
        <img src="" alt="" class="drawer__img" data-drawer-img>
        <h2 class="drawer__title" data-drawer-title></h2>
        <div class="drawer__text" data-drawer-text></div>
        <a href="https://www.ktu.edu.tr/tr/haberler" ${ext} class="btn btn--solid" data-drawer-link>Haberin tamamı ktu.edu.tr’de <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </aside>`;

  const footer = `
  <footer class="footer">
    <div class="wrap">
      <div class="footer__top">
        <p class="footer__big">Karadeniz’in<br><em>kıyısında,</em> bilimin<br>yükseldiği yer.</p>
        <div class="footer__contact">
          <img src="assets/img/logo-2.png" alt="Karadeniz Teknik Üniversitesi" class="footer__logo" loading="lazy" width="700" height="254">
          <address>Karadeniz Teknik Üniversitesi<br>61080 Ortahisar / Trabzon, Türkiye</address>
          <p><a href="tel:+904623773000">+90 462 377 3000</a><br><span class="muted">Faks +90 462 325 3205</span></p>
          <p><a href="mailto:kik@ktu.edu.tr">kik@ktu.edu.tr</a></p>
        </div>
      </div>
      <div class="footer__cols">
        <div><p class="mono">Keşfet</p><a href="kurumsal.html">Kurumsal</a><a href="akademik.html">Akademik</a><a href="arastirma.html">Araştırma</a><a href="aday.html">Aday Öğrenci</a></div>
        <div><p class="mono">Gündem</p><a href="haberler.html">Haberler</a><a href="etkinlikler.html">Etkinlikler</a><a href="etkinlikler.html#duyurular">Duyurular</a><a href="kurumsal.html#iletisim">İletişim</a></div>
        <div><p class="mono">E-Hizmetler</p><a href="https://www.ktu.edu.tr/bilgiislem/eposta" ${ext}>KTÜ E-Posta</a><a href="https://avesis.ktu.edu.tr/" ${ext}>AVES</a><a href="https://kampuskart.ktu.edu.tr/User/Login" ${ext}>Kampüs Kart</a><a href="https://ebys.ktu.edu.tr/" ${ext}>EBYS</a></div>
        <div><p class="mono">Ekosistem</p><a href="https://www.ktu.edu.tr/farabi" ${ext}>Farabi Hastanesi</a><a href="https://www.trabzonteknokent.com.tr/" ${ext}>Trabzon Teknokent</a><a href="https://www.ktu.edu.tr/kik" ${ext}>KTÜ Radyo/TV</a><a href="https://www.ktu.edu.tr/kvkb/aydinlatmametni" ${ext}>KVKK</a></div>
      </div>
      <div class="footer__bottom mono">
        <span>© <span data-year>2026</span> Karadeniz Teknik Üniversitesi</span>
        <span>41.0015° K · 39.7178° D</span>
        <a href="#" class="totop" data-totop>Yukarı ↑</a>
      </div>
    </div>
  </footer>`;

  const chrome = `
  <div class="page-curtain" data-curtain aria-hidden="true">
    <img src="assets/img/logo-2.png" alt="" class="page-curtain__logo" width="700" height="254">
  </div>
  <div class="cursor" data-cursor aria-hidden="true"><span class="cursor__ring"></span><span class="cursor__label" data-cursor-label></span></div>`;

  const mobBar = `
  <nav class="mob-bar" aria-label="Mobil hızlı menü">
    <a href="index.html"${cur('home')}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/></svg>
      <span>Ana Sayfa</span>
    </a>
    <a href="akademik.html"${cur('akademik')}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3L2 8l10 5 10-5-10-5z"/><path d="M6 10.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5"/></svg>
      <span>Akademik</span>
    </a>
    <a href="haberler.html"${cur('haberler')}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h8"/></svg>
      <span>Haberler</span>
    </a>
    <button type="button" data-cmd-open>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
      <span>Ara</span>
    </button>
    <button type="button" data-menu-open>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>
      <span>Menü</span>
    </button>
  </nav>`;

  const put = (sel, html) => { const el = document.querySelector(sel); if (el) el.outerHTML = html; };
  put('[data-component="header"]', header);
  put('[data-component="footer"]', footer);
  document.body.insertAdjacentHTML('afterbegin', chrome);
  document.body.insertAdjacentHTML('beforeend', menu + cmd + drawer + mobBar);
  requestAnimationFrame(() => requestAnimationFrame(() => document.querySelector('[data-curtain]')?.classList.add('is-up')));
})();
