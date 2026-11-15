/**
 * AS MAKİNA OTOMASYON - MERKEZİ VERİ VE İÇERİK YAPISI
 * Tüm projeler, hizmetler, sektörler ve iletişim bilgileri buradan kolayca güncellenebilir.
 */

export const SITE_CONFIG = {
  brandName: "As Makina Otomasyon",
  mainSlogan: "Üretimin Olduğu Her Yerde Otomasyon Mümkün.",
  supportSlogan: "Fikrinizden Üretime, Doğru Adres As Makina Otomasyon.",
  alternativeMessages: [
    "Her Üretim Hattına Akıllı Çözümler.",
    "Geleceğin Üretimini Birlikte Tasarlıyoruz.",
    "Hayal Edin, Tasarlayalım, Üretime Kazandıralım.",
    "Otomasyonun Sınırlarını Birlikte Genişletelim."
  ],
  contact: {
    phoneDisplay: "+90 (212) 000 00 00 (Placeholder)",
    phoneHref: "+902120000000",
    whatsappNumber: "905000000000",
    email: "info@asmakinaotomasyon.com",
    address: "Organize Sanayi Bölgesi, Teknoloji Bulvarı No: 10, Türkiye (Placeholder)",
    workingHours: "Pazartesi – Cuma: 08:30 – 18:00"
  }
};

export const PROJECTS_DATA = [
  {
    id: "medikal-kateter-montaj-hatti",
    title: "Steril Medikal Sarf Malzeme Montaj ve Paketleme Hattı",
    category: "medikal",
    categoryLabel: "Medikal Otomasyon",
    image: "assets/images/medical-automation.jpg",
    alt: "Steril temiz oda ortamında çalışan robotik medikal montaj ve otomasyon hattı",
    shortDesc: "ISO 7 temiz oda standartlarına uyumlu, yüksek hassasiyetli robotik medikal bileşen dizgi, birleştirme ve %100 sızdırmazlık kontrol sistemi.",
    fullDesc: "Medikal cihaz üreticileri için geliştirilen bu tam otomatik montaj hücresi; insan temasını sıfıra indirerek steril ortamda mikro-parça besleme, ultrasonik birleştirme, sızdırmazlık testi ve kameralı doğrulama süreçlerini tek bir senkronize hatta birleştirir.",
    applicationArea: "Medikal Cihaz ve Tek Kullanımlık Steril Sarf Üretimi",
    technologies: [
      "Cleanroom Uyumlu 6 Eksen Robotik Kollar",
      "Yüksek Hızlı PLC & Motion Kontrol Mimarisi",
      "21 CFR Part 11 Uyumlu İzlenebilirlik ve HMI",
      "Hassas Basınç/Akış Sızdırmazlık Test Ünitesi"
    ],
    highlights: "Sıfır el değmeden steril üretim ve %100 parça bazlı kalite doğrulama.",
    featuredOnHome: true
  },
  {
    id: "optik-kalite-kontrol-istasyonu",
    title: "Lazer ve Görüntü İşleme Tabanlı Medikal Kalite Kontrol Hücresi",
    category: "medikal",
    categoryLabel: "Medikal Otomasyon",
    image: "assets/images/quality-vision-system.jpg",
    alt: "Medikal parçaların lazer ve yüksek çözünürlüklü optik kameralarla kalite kontrol otomasyonu",
    shortDesc: "Mikron düzeyinde boyutsal ölçüm, yüzey hatası tespiti ve hatalı ürünlerin otomatik ayrıştırılmasını sağlayan optik denetim istasyonu.",
    fullDesc: "Medikal implant ve hassas enjeksiyon parçalarının üretim sonrası kontrolü için tasarlanan sistem; çok açılı telecentric lensli kameralar ve lazer profilometre sensörleri ile saniyeler içinde 360 derece geometrik doğrulama gerçekleştirir.",
    applicationArea: "Medikal İmplant, Cerrahi Ekipman ve Hassas Plastik/Metal Denetimi",
    technologies: [
      "Endüstriyel Görüntü İşleme (Machine Vision) & Lazer Tarama",
      "Mikron Hassasiyetli Lineer Servo Eksenler",
      "Gerçek Zamanlı SPC İstatistiksel Proses Kontrolü",
      "Otomatik Red/Kabul Ayrıştırma Mekanizması"
    ],
    highlights: "Mikron altı tekrarlanabilir ölçüm doğruluğu ve dijital kalite raporlama.",
    featuredOnHome: true
  },
  {
    id: "robotik-uretim-ve-transfer-hatti",
    title: "Çok İstasyonlu Robotik Üretim ve Endüstriyel Transfer Sistemi",
    category: "endustriyel",
    categoryLabel: "Üretim Hattı Otomasyonu",
    image: "assets/images/industrial-line.jpg",
    alt: "Çoklu endüstriyel robot kollarının senkronize çalıştığı yüksek kapasiteli üretim hattı",
    shortDesc: "Ağır ve orta ölçekli üretim tesisleri için 7/24 kesintisiz çalışan, tam senkronize çoklu robotik birleştirme ve hat otomasyonu.",
    fullDesc: "Yüksek hacimli üretim yapan tesislerde çevrim sürelerini düşürmek ve iş güvenliğini maksimuma çıkarmak üzere kurgulanan sistem; robotların, konveyör hatlarının ve fikstür istasyonlarının tek bir merkezi kontrol mimarisiyle haberleşmesini sağlar.",
    applicationArea: "Otomotiv Yan Sanayi, Metal İşleme ve Seri İmalat Hatları",
    technologies: [
      "Çoklu Endüstriyel Robot Senkronizasyonu",
      "PROFINET / EtherCAT Endüstriyel Haberleşme Ağı",
      "Safety PLC ve Lazer Alan Tarayıcı Güvenlik Sistemi",
      "Merkezi SCADA ve OEE Verimlilik İzleme"
    ],
    highlights: "Üretim çevrim süresinde yüksek optimizasyon ve kesintisiz vardiya performansı.",
    featuredOnHome: true
  },
  {
    id: "ozel-amacli-montaj-makinesi",
    title: "Özel Amaçlı (SPM) Çok Eksenli Hassas Montaj Hücresi",
    category: "ozel-makine",
    categoryLabel: "Özel Makine Çözümleri",
    image: "assets/images/custom-machine-design.jpg",
    alt: "Siyah eloksal şaseli, servo eksenli özel tasarım endüstriyel otomasyon makinesi",
    shortDesc: "Standart makinelerin karşılayamadığı spesifik üretim prosesleri için sıfırdan tasarlanan anahtar teslim özel otomasyon makinesi.",
    fullDesc: "Müşterinin ürün geometrisine ve proses gereksinimlerine özel olarak 3D mekanik tasarımı, elektrik projelendirmesi ve yazılımı geliştirilen bu hücre; titreşimli çanak besleyiciler, servo presleme ve tork kontrollü vidalama istasyonlarını barındırır.",
    applicationArea: "Özel Makine İmalatı, Elektronik ve Elektromekanik Cihaz Üretimi",
    technologies: [
      "Özel Mekanik Tasarım & Sonlu Elemanlar Analizi",
      "Çok Eksenli Servo Senkron Hareket Kontrolü",
      "Tork ve Kuvvet/Mesafe İzlemeli Presleme",
      "Reçete Yönetimli Dokunmatik HMI Arayüzü"
    ],
    highlights: "Farklı ürün tiplerine dakikalar içinde geçiş sağlayan esnek reçete yapısı.",
    featuredOnHome: false
  },
  {
    id: "mikro-mekanik-dizgi-robotu",
    title: "Yüksek Hızlı Mikro-Mekanik ve Elektronik Dizgi Otomasyonu",
    category: "robotik",
    categoryLabel: "Robotik Sistemler",
    image: "assets/images/precision-robotics.jpg",
    alt: "Hassas elektronik ve mekanik parçaları işleyen çok uçlu endüstriyel robot kolu",
    shortDesc: "Hassas elektronik kart ve mikro-mekanik komponentlerin yüksek hızda dizilmesi, lehimlenmesi ve fonksiyonel test otomasyonu.",
    fullDesc: "Küçük toleranslarla çalışan elektronik ve hassas mekanik üretim hatları için geliştirilen robotik hücre; özel tasarım çoklu tutucu (gripper) mekanizması ve kameralı konum doğrulama sistemiyle hatasız operasyon sunar.",
    applicationArea: "Elektronik Üretimi, Sensör Teknolojileri ve Hassas Mekanik",
    technologies: [
      "Kamera Güdümlü (Vision Guided) Robotik Konumlama",
      "Özel Tasarım Çoklu Pnömatik/Vakum Gripper",
      "ESD Korumalı Çalışma Hücresi",
      "Otomatik Fonksiyonel Devre Test Entegrasyonu"
    ],
    highlights: "Yüksek dizgi doğruluğu ve minimum fire oranı.",
    featuredOnHome: false
  },
  {
    id: "merkezi-plc-scada-modernizasyonu",
    title: "Endüstriyel Tesis PLC, HMI ve SCADA Kontrol Sistemi Modernizasyonu",
    category: "kontrol",
    categoryLabel: "Kontrol & Test Sistemleri",
    image: "assets/images/plc-hmi-control.jpg",
    alt: "Modern endüstriyel PLC panosu ve gerçek zamanlı üretim verilerini gösteren dokunmatik HMI ekranı",
    shortDesc: "Mevcut üretim hatlarının yeni nesil PLC, dokunmatik HMI paneller ve gerçek zamanlı veri izleme altyapısıyla dijitalleştirilmesi.",
    fullDesc: "Eski nesil kontrol sistemleriyle çalışan üretim tesislerinin duruş sürelerini azaltmak ve Endüstri 4.0 uyumluluğu sağlamak amacıyla gerçekleştirilen pano tasarımı, PLC yazılım revizyonu ve merkezi enerji/üretim izleme projesidir.",
    applicationArea: "Gıda, Ambalaj, Kimya ve Genel Endüstriyel Üretim Tesisleri",
    technologies: [
      "Yeni Nesil Endüstriyel PLC ve Dağıtık I/O Sistemleri",
      "Kullanıcı Dostu Koyu Tema Endüstriyel HMI Tasarımı",
      "Uzaktan Erişim, Alarm Yönetimi ve Veri Kaydı (Data Logging)",
      "ERP / MES Sistemleri ile OPC-UA Veri Entegrasyonu"
    ],
    highlights: "Planlanmamış arıza duruşlarında azalma ve gerçek zamanlı üretim şeffaflığı.",
    featuredOnHome: false
  }
];
