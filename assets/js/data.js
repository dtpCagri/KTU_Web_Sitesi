/* =========================================================
   KTÜ — Ortak veri katmanı (tüm sayfalar kullanır)
   Kaynak: https://www.ktu.edu.tr/ (gerçek sayfa bağlantılarıyla)
   ========================================================= */
window.KTU = {
  stats: {
    ogrenci: 31873, mezun: 267294, akademik: 2153, idari: 3467,
    program: 264, kutuphane: 1578775
  },

  places: {
    kanuni:  'Kanuni Kampüsü · Ortahisar, Trabzon',
    trabzon: 'Trabzon Merkez Yerleşkesi',
    macka:   'Maçka · Sümela Vadisi Hattı',
    arsin:   'Arsin · Sahil Yerleşkesi',
    arakli:  'Araklı · Sahil Yerleşkesi',
    surmene: 'Çamburnu Yerleşkesi · Sürmene',
    of:      'Of Yerleşkesi · Doğu Kıyı Hattı',
    caykara: 'Çaykara · Uzungöl Vadisi'
  },
  shortPlace: { kanuni: 'Kanuni', trabzon: 'Trabzon', macka: 'Maçka', arsin: 'Arsin', arakli: 'Araklı', surmene: 'Sürmene', of: 'Of', caykara: 'Çaykara' },

  // [birim adı, yerleşke anahtarı, gerçek KTÜ URL]
  units: {
    fakulte: [
      ['Diş Hekimliği Fakültesi', 'kanuni', 'https://www.ktu.edu.tr/dents'],
      ['Eczacılık Fakültesi', 'kanuni', 'https://www.ktu.edu.tr/eczacilik'],
      ['Edebiyat Fakültesi', 'kanuni', 'https://www.ktu.edu.tr/edebiyat'],
      ['Fen Fakültesi', 'kanuni', 'https://www.ktu.edu.tr/fen'],
      ['İktisadi ve İdari Bilimler Fakültesi', 'kanuni', 'https://www.ktu.edu.tr/iibf'],
      ['Mimarlık Fakültesi', 'kanuni', 'https://www.ktu.edu.tr/mimfakulte'],
      ['Mühendislik Fakültesi', 'kanuni', 'https://www.ktu.edu.tr/muhendislik'],
      ['Of Teknoloji Fakültesi', 'of', 'https://www.ktu.edu.tr/ofteknoloji'],
      ['Orman Fakültesi', 'kanuni', 'https://www.ktu.edu.tr/orman'],
      ['Sağlık Bilimleri Fakültesi', 'kanuni', 'https://www.ktu.edu.tr/sbf'],
      ['Sürmene Deniz Bilimleri Fakültesi', 'surmene', 'https://www.ktu.edu.tr/deniz'],
      ['Tıp Fakültesi', 'kanuni', 'https://www.ktu.edu.tr/med']
    ],
    enstitu: [
      ['Adli Bilimler Enstitüsü', 'kanuni', 'https://www.ktu.edu.tr/adlibilim'],
      ['Afet Araştırma Enstitüsü', 'kanuni', 'https://www.ktu.edu.tr/afet'],
      ['Deniz Bilimleri ve Teknolojisi Enstitüsü', 'kanuni', 'https://www.ktu.edu.tr/dbte'],
      ['Fen Bilimleri Enstitüsü', 'kanuni', 'https://www.ktu.edu.tr/fbe'],
      ['Karadeniz Araştırmaları Enstitüsü', 'kanuni', 'https://www.ktu.edu.tr/kae'],
      ['Sağlık Bilimleri Enstitüsü', 'kanuni', 'https://www.ktu.edu.tr/sabe'],
      ['Sosyal Bilimler Enstitüsü', 'kanuni', 'https://www.ktu.edu.tr/sbe']
    ],
    myo: [
      ['Yabancı Diller Yüksekokulu', 'kanuni', 'https://www.ktu.edu.tr/ydyo'],
      ['Araklı Ali Cevat Özyurt MYO', 'arakli', 'https://www.ktu.edu.tr/aacomyo'],
      ['Arsin MYO', 'arsin', 'https://www.ktu.edu.tr/arsinmyo'],
      ['Çaykara MYO', 'caykara', 'https://www.ktu.edu.tr/caykaramyo'],
      ['Maçka MYO', 'macka', 'https://www.ktu.edu.tr/mackamyo'],
      ['Of MYO', 'of', 'https://www.ktu.edu.tr/ofmyo'],
      ['Sağlık Hizmetleri MYO', 'kanuni', 'https://www.ktu.edu.tr/shmyo'],
      ['Sürmene Abdullah Kanca MYO', 'surmene', 'https://www.ktu.edu.tr/akmyo'],
      ['Trabzon MYO', 'trabzon', 'https://www.ktu.edu.tr/trabzonmyo']
    ]
  },

  news: [
    { id: 'enerji-arge', cat: 'arastirma', catLabel: 'Araştırma', date: '02 Aralık 2026', img: 'assets/img/haber-enerji.jpg',
      url: 'https://www.ktu.edu.tr/tr/haber/universitemizden-enerji-dagitim-sektorune-yerli-ve-milli-teknoloji-katkisi-saglayacak-stratejik-ar-ge-projesi',
      title: 'Enerji dağıtım sektörüne yerli ve millî teknoloji katkısı sağlayacak stratejik Ar-Ge projesi',
      excerpt: 'Üniversitemiz koordinasyonunda yürütülecek, enerji dağıtım sektörünün dijital dönüşümünü hedefleyen stratejik Ar-Ge projesi destek almaya hak kazandı.' },
    { id: 'libya-azerbaycan', cat: 'kampus', catLabel: 'Konferans', date: '02 Aralık 2026', img: 'assets/img/haber-libya.jpg',
      url: 'https://www.ktu.edu.tr/tr/haber/universitemizde-turkiye-libya-deniz-yetki-alanlari-mutabakati-ve-turkiye-azerbaycan-iliskileri-konusuldu',
      title: 'Türkiye–Libya Deniz Yetki Alanları Mutabakatı ve Türkiye–Azerbaycan ilişkileri konuşuldu',
      excerpt: '“Güncel Bölgesel Gelişmeler Işığında Türkiye-Libya Deniz Yetki Alanları Mutabakatı ve Türkiye-Azerbaycan İlişkileri” başlıklı konferans düzenlendi.' },
    { id: 'rusya-ukrayna', cat: 'kampus', catLabel: 'Panel', date: '26 Kasım 2026', img: 'assets/img/haber-panel.jpg',
      url: 'https://www.ktu.edu.tr/tr/haber/rusya-ukrayna-savasinin-kuresel-deniz-ticaretine-etkileri-universitemizde-ele-alindi',
      title: 'Rusya–Ukrayna Savaşının küresel deniz ticaretine etkileri ele alındı',
      excerpt: '“Rusya-Ukrayna Savaşının Küresel Deniz Ticaretine Etkileri” konulu panel, Üniversitemizde gerçekleşti.' },
    { id: 'erasmus-akm', cat: 'uluslararasi', catLabel: 'Uluslararası', date: '23 Kasım 2026', img: 'assets/img/akm-erasmus.jpg',
      url: 'https://www.ktu.edu.tr/ofinaf/haber/15-ulke-32-universite-ve-172-ogrenci-en-genis-katilimli-uluslararasi-erasmus-etkinligi-universitemizde-gerceklestirildi',
      title: '15 ülke, 32 üniversite ve 172 öğrenci: En geniş katılımlı Erasmus+ etkinliği KTÜ’de',
      excerpt: 'Erasmus+ Karma Yoğun Program, 16-20 Kasım 2026 tarihleri arasında Atatürk Kültür Merkezi’nde düzenlendi.' },
    { id: 'unides', cat: 'kampus', catLabel: 'Öğrenci', date: '20 Kasım 2026', img: 'assets/img/haber-unides.jpg',
      url: 'https://www.ktu.edu.tr/tr/haber/ogrenci-kuluplerimizin-yuruttugu-10-projeye-unides-destegi',
      title: 'Öğrenci kulüplerimizin yürüttüğü 10 projeye ÜNİDES desteği',
      excerpt: 'Üniversite Öğrenci Toplulukları İş Birliği ve Destekleme Programı (ÜNİDES) 7. Dönemi kapsamında destek almaya hak kazanan projeler açıklandı.' },
    { id: 'fizyoterapi', cat: 'kampus', catLabel: 'Sempozyum', date: '18 Kasım 2026', img: 'assets/img/haber-fizyoterapi.jpg',
      url: 'https://www.ktu.edu.tr/tr/haber/universitemizde-3-dogu-karadeniz-fizyoterapi-gunleri-gerceklestirildi',
      title: '3. Doğu Karadeniz Fizyoterapi Günleri gerçekleştirildi',
      excerpt: '“3. Doğu Karadeniz Fizyoterapi Günleri – Mental Sağlık ve Rehabilitasyon Sempozyumu” Üniversitemiz ev sahipliğinde düzenlendi.' },
    { id: 'cop31', cat: 'uluslararasi', catLabel: 'Uluslararası', date: '17 Kasım 2026', img: 'assets/img/haber-cop31.jpg',
      url: 'https://www.ktu.edu.tr/tr/haber/cop31de-karadeniz-is-birligi-icin-yeni-proje-firsatlari-ele-alindi',
      title: 'COP31’de Karadeniz iş birliği için yeni proje fırsatları ele alındı',
      excerpt: 'COP31 kapsamında “Network to Projects: Next Steps for Black Sea Cooperation” başlıklı uluslararası yuvarlak masa toplantısı gerçekleştirildi.' },
    { id: 'mimarlik', cat: 'kampus', catLabel: 'Kampüs', date: '11 Kasım 2026', img: 'assets/img/haber-mimarlik.jpg',
      url: 'https://www.ktu.edu.tr/tr/haber/universitemiz-ulusal-katilimli-mimarlik-tasarim-gunlerine-ev-sahipligi-yapti',
      title: 'Ulusal katılımlı “Mimarlık Tasarım” günlerine ev sahipliği yaptık',
      excerpt: 'Üç üniversiteden 120 öğrenci ve 22 atölye yürütücüsü, “Mimarlık ve Adaptasyon” temasıyla düzenlenen etkinlikte bir araya geldi.' },
    { id: 'staff-week', cat: 'uluslararasi', catLabel: 'Uluslararası', date: '11 Kasım 2026', img: 'assets/img/haber-staffweek.jpg',
      url: 'https://www.ktu.edu.tr/ofinaf/haber/11th-international-erasmus-staff-week-on-sustainability-universitemiz-ev-sahipliginde-duzenlendi',
      title: '“11th International Erasmus+ Staff Week on Sustainability” düzenlendi',
      excerpt: '15 farklı ülkeden ve 27 farklı üniversiteden 45 temsilcinin katıldığı etkinlikte Üniversitemiz ve şehrimiz tanıtıldı.' },
    { id: 'bilim-odulu', cat: 'arastirma', catLabel: 'Ödül', date: '10 Kasım 2026', img: 'assets/img/haber-odul.jpg',
      url: 'https://www.ktu.edu.tr/tr/haber/universitemiz-akademisyeni-prof-dr-nazmi-ozer-bilim-odulune-layik-goruldu',
      title: 'Akademisyenimiz Prof. Dr. Nazmi Özer Bilim Ödülü’ne layık görüldü',
      excerpt: 'Arş. Gör. Gökçe Seyhan, fotodinamik terapi alanındaki çalışmalarıyla 2026 Prof. Dr. Nazmi Özer Bilim Ödülü’ne layık görüldü.' },
    { id: 'tribosurf', cat: 'arastirma', catLabel: 'Araştırma', date: '04 Kasım 2026', img: 'assets/img/haber-tribosurf.jpg',
      url: 'https://www.ktu.edu.tr/tr/haber/triboloji-ve-yuzey-biliminin-gelecegi-universitemizde-ele-alindi',
      title: 'Triboloji ve yüzey biliminin geleceği TRiboSurf’26’da ele alındı',
      excerpt: 'TRiboSurf’26 Uluslararası Triboloji ve Yüzey Bilimi Konferansı, mühendislik araştırmalarını sanayi uygulamalarıyla buluşturdu.' },
    { id: 'taoms', cat: 'arastirma', catLabel: 'Sempozyum', date: '21 Ekim 2026', img: 'assets/img/haber-taoms.jpg',
      url: 'https://www.ktu.edu.tr/tr/haber/taoms-15-bilimsel-sempozyumu-universitemiz-ev-sahipliginde-gerceklestirildi',
      title: 'TAOMS 15. Bilimsel Sempozyumu Üniversitemiz ev sahipliğinde gerçekleştirildi',
      excerpt: 'Sempozyum, Türkiye’nin farklı illerinden akademisyenleri, diş hekimlerini ve sektör temsilcilerini bir araya getirdi.' },
    { id: 'siyaset-kongresi', cat: 'uluslararasi', catLabel: 'Kongre', date: '21 Ekim 2026', img: 'assets/img/haber-kongre.jpg',
      url: 'https://www.ktu.edu.tr/tr/haber/universitemiz-uluslararasi-siyaset-bilimi-ve-uluslararasi-iliskiler-kongresine-ev-sahipligi-yapti',
      title: '9. Uluslararası Siyaset Bilimi ve Uluslararası İlişkiler Kongresi’ne ev sahipliği yaptık',
      excerpt: '9. Uluslararası Siyaset Bilimi ve Uluslararası İlişkiler Kongresi, Üniversitemiz ev sahipliğinde gerçekleştirildi.' },
    { id: 'lab-fen', cat: 'kampus', catLabel: 'Kampüs', date: '20 Ekim 2026', img: 'assets/img/haber-lab.jpg',
      url: 'https://www.ktu.edu.tr/tr/haber/fen-fakultemizde-modern-bilgisayar-laboratuvarlari-hizmete-acildi',
      title: 'Fen Fakültemizde modern bilgisayar laboratuvarları hizmete açıldı',
      excerpt: 'Bilgisayar Bilimleri Bölümü bünyesinde yenilenen 96 öğrenci kapasiteli D203 ve D204 Bilgisayar Laboratuvarı hizmete açıldı.' }
  ],

  // [tarih, saat, başlık, alt bilgi, yer, tür, gerçek KTÜ URL]
  events: [
    ['2026-12-07', '11:00', 'Hemşirelik Perspektifinden Palyatif Bakım', 'Konuk: Doç. Dr. Seçil Gülhan Güner', 'KTÜ Radyo/TV', 'yayin', 'https://www.ktu.edu.tr/radyotv/etkinlik/hemsirelik-perspektifinden-palyatif-bakim'],
    ['2026-12-07', '13:00', 'Şairler Mezarlığı’ndan Şiire Bakmak', 'Şairin dünyasında şiirin doğuş hikâyesi', 'Edebiyat Fak. Hikmet Öksüz Salonu', 'konferans', 'https://www.ktu.edu.tr/batidilleri/etkinlik/sairler-mezarligindan-siire-bakmaksairin-dunyasinda-siirin-dogus-hikayesi'],
    ['2026-12-08', '11:00', 'İklim Değişikliği ve Arktik Seyir', 'Gemi trafik rotalarındaki değişimler · Prof. Dr. Ersan Başar', 'KTÜ Radyo/TV', 'yayin', 'https://www.ktu.edu.tr/radyotv/etkinlik/iklim-degisikligi-sonucunda-gemi-trafik-rotalarinda-degisimler-ve-arktik-seyir'],
    ['2026-12-09', '11:00', 'İleri Yaşta Beyin Sağlığı ve Cerrahi Çözümler', 'Konuk: Dr. Öğr. Üyesi Mehmet Ali Demirci', 'KTÜ Radyo/TV', 'yayin', 'https://www.ktu.edu.tr/radyotv/etkinlik/ileri-yasta-beyin-sagligi-ve-cerrahi-cozumler-normal-basincli-hidrosefali-ve-hareket-bozukluklari'],
    ['2026-12-10', '10:30', 'Dijital Etik ve Veri Gizliliği', 'Memur Akademisi eğitim serisi', 'Nazım Terzioğlu Amfisi', 'egitim', 'https://www.ktu.edu.tr/akademi/etkinlik/dijital-etik-ve-veri-gizliligi'],
    ['2026-12-15', '13:00', 'Türk Kültür Havzası ve Türkçemiz', 'Konuşmacı: Prof. Dr. Kemal Üçüncü', 'Hikmet Öksüz Konferans Salonu', 'konferans', 'https://www.ktu.edu.tr/tdedebiyat/etkinlik/turk-kultur-havzasi-ve-turkcemiz'],
    ['2026-12-17', '15:00', 'Teknoloji Transfer Süreçlerinde İyi Uygulamalar', 'STEIDA Projesi çalıştayı', 'Çevrim içi', 'egitim', 'https://www.ktu.edu.tr/tto/etkinlik/teknoloji-transfer-sureclerinde-iyi-uygulamalar-calistayi'],
    ['2026-12-23', '14:00', 'Fikrî ve Sınaî Mülkiyet Hakları, Yazılım Patentleri', 'Eğitim ve patent randevu görüşmeleri', 'KTÜ TTM', 'egitim', 'https://www.ktu.edu.tr/tto/etkinlik/fikri-ve-sinai-mulkiyet-haklari-ve-yazilim-patentleri-egitimi-ile-patent-randevu-gorusmeleri-etkinligi'],
    ['2026-12-24', '10:30', 'Power BI ile Veri Analizi ve Raporlama', 'Memur Akademisi eğitim serisi', 'KTÜ Uzaktan Eğitim Sistemi', 'egitim', 'https://www.ktu.edu.tr/akademi/etkinlik/power-bi-ile-veri-analizi-ve-raporlama']
  ],
  eventTypes: { yayin: 'Radyo/TV', konferans: 'Konferans', egitim: 'Eğitim' },

  notices: [
    ['04.12', '04.12.2026 Tarihli Öğretim Üyesi Alım İlanı', 'Personel Daire Başkanlığı', 'https://www.ktu.edu.tr/personel/duyuru/04122026-tarihli-ogretim-uyesi-alim-ilani'],
    ['04.12', 'İUP 2026/2 Sonuç Ekranı', 'Personel Daire Başkanlığı', 'https://www.ktu.edu.tr/personel/duyuru/iup-2026-2-sonuc-ekrani'],
    ['30.11', '09.11.2026 Tarihli Öğretim Görevlisi Alım İlanı Ön Değerlendirme Sonuçları', 'Personel Daire Başkanlığı', 'https://www.ktu.edu.tr/personel/duyuru/09112026-tarihli-ogretim-gorevlisi-alim-ilani-on-degerlendirme-sonuclari'],
    ['30.11', '266. Dönem Konut Dağıtım İlanı', 'İdari ve Mali İşler Daire Başkanlığı', 'https://www.ktu.edu.tr/idarimali/duyuru/266donem-konut-dagitim-ilani'],
    ['26.11', '04.09.2026 Tarihli Alım İlanı Neticesinde Göreve Başlatılacak 4/B Sözleşmeli Personel Duyurusu', 'Personel Daire Başkanlığı', 'https://www.ktu.edu.tr/personel/duyuru/04092026-tarihli-alim-ilani-neticesinde-goreve-baslatilacak-4-b-sozlesmeli-personel-duyurusu'],
    ['23.11', '2026 Yılı Kasım Dönemi İşgücü Uyum Programı (İUP) Alım Duyurusu', 'Personel Daire Başkanlığı', 'https://www.ktu.edu.tr/personel/duyuru/2026-yili-kasim-donemi-isgucu-uyum-programi-iup-alim-duyurusu'],
    ['13.11', '2026/II. Dönem Nihai Muvafakat Sonuçları', 'Personel Daire Başkanlığı', 'https://www.ktu.edu.tr/personel/duyuru/2026-ii-donem-nihai-muvafakat-sonuclari'],
    ['Ekim', 'Siber Vatan Programı 2027 Başvuruları', 'Karadeniz Teknik Üniversitesi', 'https://www.ktu.edu.tr/tr/duyuru/siber-vatan-programi-2027-basvurulari'],
    ['Ekim', 'Dijital Üniversite Platformu Başvuruları', 'Karadeniz Teknik Üniversitesi', 'https://www.ktu.edu.tr/tr/duyuru/dijital-universite-platformu-basvurulari'],
    ['Ekim', 'Erasmus+ KA131 Kısa Dönem Doktora Staj Hareketliliği Başvuruları', 'Değişim Programları Koordinatörlüğü', 'https://www.ktu.edu.tr/ofinaf/duyuru/erasmus-ka131-2025-projesi-kapsaminda-kisa-donem-doktora-staj-hareketliligi-basvurulari']
  ],

  pages: [
    { title: 'Ana Sayfa', url: 'index.html', sub: 'Karadeniz Teknik Üniversitesi' },
    { title: 'Kurumsal', url: 'kurumsal.html', sub: 'Tarihçe, sayılarla KTÜ, yönetim, iletişim' },
    { title: 'Akademik', url: 'akademik.html', sub: 'Fakülteler, enstitüler, yüksekokullar' },
    { title: 'Araştırma', url: 'arastirma.html', sub: 'UYGAR merkezleri, CERN FCC, proje çağrıları' },
    { title: 'Haberler', url: 'haberler.html', sub: 'Kampüsten güncel haberler' },
    { title: 'Etkinlikler ve Duyurular', url: 'etkinlikler.html', sub: 'Aralık tarifesi ve resmî duyurular' },
    { title: 'Aday Öğrenci', url: 'aday.html', sub: 'Kampüs yaşamı, değişim programları, SSS' },
    { title: 'İletişim', url: 'kurumsal.html#iletisim', sub: '+90 462 377 3000 · kik@ktu.edu.tr' }
  ]
};
