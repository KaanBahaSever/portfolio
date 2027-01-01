/**
 * The console's longer copy: the boot banner, `whoami`, about.txt, skills/*.txt and the
 * captions of secret.txt, contact.txt and the project files. Read at build time only; the page
 * passes the current language's copy to buildConsoleData() (src/lib/console/data.ts), so each
 * page ships its own language as data.
 *
 * Lines are rich-text data (src/lib/console/rich.ts), not HTML. Links use locale-free page paths
 * ('/games/'); the builder localizes them. File names and commands stay English in both languages.
 * Every fact here comes from the CV: do not add roles, dates or numbers that are not there. The
 * exceptions are the owner's own words on why he made Battleship (he played it with his father as
 * a child) and on what crowd.inc was (a site for sharing ideas and finding help for them, with
 * hundreds of users, many projects, ideas and goals, and a later turn towards private ideas):
 * keep them as he told them, without added details.
 * The owner is a software developer: nothing here calls him an engineer ("mühendis"); other
 * people keep their own titles (tests/console-data.test.ts enforces it).
 */
import type { Localized } from '../config.ts';
import { common } from '../messages/common.ts';
import { projectsMessages } from '../messages/projects.ts';
import type { ConsoleCopy } from '../../lib/console/data.ts';
import { blank, dim, heading, indented, link, pair, run, text } from '../../lib/console/rich.ts';

const en = {
  user: 'guest',
  banner: [
    heading('kbs-os 1.0 (tty1)'),
    text('Kaan Baha Sever — software developer. Mathematics, systems, C++ and Go.'),
    blank(),
    text("Type 'help' to begin, or try: ", run('whoami'), '  ', run('projects'), '  ', run('ls')),
  ],
  whoami: [
    heading('Kaan Baha Sever'),
    text(dim('Software Developer | Math-Driven Solutions & Algorithms · Istanbul')),
    blank(),
    text(
      'I write systems software with a pure-mathematics background. I study mathematics at Istanbul University and work day to day in modern C++ and Go: system tools, telemetry and device-management software, algorithm-driven applications. Around the code I build one-click pipelines that test it, package it and deploy multi-platform builds.',
    ),
    blank(),
    text(
      'Before that: software developer at crowd.inc (2021–2024), an idea-sharing platform with hundreds of users; and Vice President of the Istanbul University Rocket and Space Club (2019–2022), where our team built three rockets and I wrote the flight avionics firmware.',
    ),
    blank(),
    text(dim('Next: '), run('cat about.txt'), '  ', run('projects'), '  ', run('ls skills')),
  ],
  about: [
    heading('Kaan Baha Sever'),
    text(dim('Software Developer | Math-Driven Solutions & Algorithms')),
    text(dim('Istanbul, Turkey · born 2000')),
    blank(),
    heading('Mathematics'),
    indented(
      2,
      'BSc Mathematics, Faculty of Science, Istanbul University, since November 2019. Preparing to graduate, with a Master’s in Computer Science planned next.',
    ),
    indented(
      2,
      'A pure-maths grounding in real analysis, abstract algebra and topology: state the assumptions, then prove what follows from them.',
    ),
    blank(),
    heading('Work'),
    indented(2, 'crowd.inc — Software Developer, July 2021 – March 2024.'),
    indented(
      2,
      'crowd.inc was a website where people shared their ideas and found help for them. It had hundreds of users and was home to many projects, ideas and goals. Later we turned towards private ideas.',
    ),
    indented(
      2,
      'I owned the software lifecycle end to end: PostgreSQL schema design, REST APIs in Python/Flask with jQuery on the client, Linux server provisioning and automated testing. I designed granular role-based access control (RBAC) with strict public and private boundaries, built scalable feed pagination and dynamic data loading, and kept it all reliable with unit and integration tests.',
    ),
    indented(
      2,
      'Today, next to the code: GitHub Actions pipelines with cross-compilation runners that test, package, produce multi-platform artifacts and deploy in one click, notably for the Asion ecosystem. More: ',
      run('cat ~/skills/devops.txt'),
    ),
    blank(),
    heading('Rockets'),
    indented(
      2,
      'Istanbul University Rocket and Space Club — Vice President, 2019–2022. Our team designed and built three rockets: one low-altitude (5,000 ft) and two high-altitude (10,000 ft).',
    ),
    indented(
      2,
      'Wrote the flight avionics firmware and the parachute deployment control system on my own, using onboard sensor fusion of orientation, gyroscope and altimeter data. Designed the SD-card telemetry logging protocols, alongside the RF telemetry transmission modules, and built a desktop dashboard that parses flight data and plots the trajectory after each flight.',
    ),
    indented(
      2,
      'With the team, researched passing the noisy sensor data through a Kalman filter, then wrote the algorithms and tested them again and again. Used PID controllers in experiments such as vertical landing.',
    ),
    blank(),
    heading('Research'),
    indented(
      2,
      'An autonomous parachute steering algorithm: linear algebra and atmospheric descent dynamics guide the payload to a chosen landing coordinate. Source: ',
      link('github.com/KaanBahaSever/AutonomousParachute', 'https://github.com/KaanBahaSever/AutonomousParachute'),
    ),
    indented(
      2,
      'Rocket flight simulation, one project that keeps evolving: a narrow, purpose-built Python prototype from 2020, now being rewritten from scratch as Rocket-Up, an open-source aerodynamic simulation engine in modern C++ with a cleaner architecture and higher performance: ',
      link('rocket-up', '/projects/rocket-up/'),
      '.',
    ),
    blank(),
    heading('Where it started'),
    indented(
      2,
      'Space came first. As a small child, the film “Contact” got me reading about the Moon and Mars missions and the space race, and in 2015 I started building small space-related projects of my own.',
    ),
    indented(
      2,
      '2016: programming fundamentals in C# at a vocational high school, then data structures and algorithmic problem-solving. 2019: database applications backed by MS SQL, and a TÜBİTAK high school research project on cryptography and visual programming logic, with an early prototype of a flowchart-based visual coding tool.',
    ),
    indented(
      2,
      'My high school graduation projects were desktop Tic-Tac-Toe (“XOX”) and Battleship (“Amiral Battı”). Battleship was the game I played with my father as a child, which is why I wanted to design my own; the computer opponent’s Hunt & Target algorithm came later. Both games now run in the browser: ',
      link('games', '/games/'),
      '.',
    ),
    blank(),
    heading('Also'),
    indented(
      2,
      'Google Developer Student Clubs core team, 2023: hosted workshops and live streams on Flask, HTML and Git/GitHub, and organised Cyber Security Week, including a live-streamed technical interview with a CCIE-certified network security engineer.',
    ),
    indented(
      2,
      'Mathematics Club, in my upper years: organised and facilitated academic events, seminars and logic and mathematics competitions.',
    ),
    indented(2, 'YetGen “21st Century Competencies” certificate, Mehmet Zorlu Foundation, 2020.'),
    indented(2, 'Erasmus+ Youth Exchange in Arrecife, Spain, 2017–2018.'),
    blank(),
    text(dim('More: '), run('ls skills'), '  ', run('cat contact.txt'), '  ', run('projects')),
  ],
  skills: {
    languages: [
      heading('Programming languages'),
      blank(),
      pair('C++', 'modern C++, day to day: system tools, NeoSMBIOS (C++23), i18n-cpp, Rocket-Up and Rocket-Up-Filters'),
      pair('Go', 'day to day: Karecik, Novacast’s server, Pangolin, bleen and Asion’s server'),
      pair('Rust', 'Evre’s core and media engine, MathRix, Novacast’s screen player and Evre Panda'),
      pair('C', 'the native layer of Asion'),
      pair('Objective-C', 'Asion on macOS'),
      pair('Python', 'Flask APIs at crowd.inc; the 2020 flight-simulation prototype; parachute guidance research; build scripts'),
      pair('C#', 'where it started in 2016, plus desktop apps today: Panda (.NET 10), Poppy (WPF) and Çilek (WinForms)'),
      pair('TypeScript, JavaScript', 'this site and its in-browser tools'),
      pair('SQL', 'PostgreSQL schemas; database applications on MS SQL (2019)'),
      pair('Bash, Batch', 'build, packaging and release scripts'),
    ],
    systems: [
      heading('Systems and protocols'),
      blank(),
      pair('gRPC, Protobuf', 'how Asion’s agent, runner, UI and native host talk to each other'),
      pair('MQTT', 'how Novacast’s server and screens talk to each other, through a broker'),
      pair('WebRTC, LiveKit', 'voice and hardware-accelerated screen sharing in Evre'),
      pair('OS event hooks', 'activity tracking in Asion on macOS, Linux and Windows, behind a lightweight daemon'),
      pair('Linux servers', 'provisioning and automated testing at crowd.inc'),
      pair('Telemetry', 'rocket avionics: RF transmission, SD-card logging, a desktop dashboard for the data'),
    ],
    devops: [
      heading('DevOps and automation'),
      blank(),
      pair('GitHub Actions', 'multi-platform CI/CD workflows'),
      pair('Cross-compilation', 'runners that build for several platforms from one pipeline'),
      pair('Scripting', 'Bash, Batch and Python for building, packaging and releasing'),
      pair('One click', 'test, package, produce multi-platform artifacts and deploy, notably for the Asion ecosystem'),
    ],
    data: [
      heading('Databases'),
      blank(),
      pair('PostgreSQL', 'relational schema design at crowd.inc; Karecik'),
      pair('SQLite, SQLCipher', 'Asion’s local encrypted store'),
      pair('MySQL, MS SQL'),
    ],
    web: [
      heading('Web'),
      blank(),
      pair('Flask', 'REST APIs at crowd.inc'),
      pair('jQuery', 'dynamic data loading at crowd.inc'),
      pair('TypeScript', 'this site: static pages and tools that run entirely in the browser'),
      pair('Cloudflare', 'where Karecik runs'),
    ],
    math: [
      heading('Mathematics'),
      blank(),
      pair('Pure', 'real analysis, abstract algebra, topology'),
      pair(
        'Applied',
        'linear algebra and descent dynamics for parachute steering; aerodynamic simulation of rocket flight; probability densities and Hunt & Target search (Battleship); game trees and minimax (Tic-Tac-Toe)',
      ),
      pair('Writing', 'Açık Matematik: open Turkish textbooks for undergraduate mathematics'),
    ],
    tools: [
      heading('Tools'),
      blank(),
      pair('Git, GitHub', 'version control; public work at ', link('github.com/KaanBahaSever', 'https://github.com/KaanBahaSever')),
      pair('GitHub Actions', 'CI/CD; see ', run('cat ~/skills/devops.txt')),
      pair('MATLAB, Mathematica, R', 'numerical and symbolic computation'),
      pair('Quarto', 'publishing Açık Matematik'),
    ],
    spoken: [heading('Spoken languages'), blank(), text('Turkish (native)'), text('English')],
  },
  secret: {
    artLabel:
      'ASCII drawing of the unit circle in the complex plane: e to the i pi sits at −1, half a turn from 1. Below it, Euler’s identity: e to the i pi, plus 1, equals 0.',
    caption: [
      text(
        'Euler’s identity. Half a turn around the unit circle takes 1 to −1, so e^(iπ) + 1 = 0: five constants, e, i, π, 1 and 0, in one line.',
      ),
    ],
    gamesIntro: 'If you would rather play your mathematics than read it:',
  },
  contact: {
    heading: 'Contact',
    email: 'email',
    location: 'location',
    cv: 'cv',
    /** After the CV's path in contact.txt: the page's language (the CV linked is in it) and the format. */
    cvNote: '(English, PDF)',
  },
  project: {
    stack: 'stack',
    status: 'status',
    since: 'since',
    page: 'page',
    site: 'site',
    source: 'source',
    openSource: common.en.badges.openSource,
    private: common.en.badges.private,
    // The same stage names as the project cards and pages, so a status reads alike everywhere.
    stages: {
      production: projectsMessages.en.stage.production,
      'early-access': `${common.en.badges.inDevelopment} · ${common.en.badges.earlyAccess}`,
      'in-development': common.en.badges.inDevelopment,
    },
  },
  projects: {
    heading: 'Projects',
    footer: [
      text(dim('Details: cat projects/<name>.txt · a project’s page: open <name>')),
    ],
  },
} satisfies ConsoleCopy;

export type ConsoleContent = typeof en;

const tr: ConsoleContent = {
  user: 'misafir',
  banner: [
    heading('kbs-os 1.0 (tty1)'),
    text('Kaan Baha Sever — yazılım geliştirici. Matematik, sistem yazılımı, C++ ve Go.'),
    blank(),
    text("Başlamak için 'help' yazın ya da şunları deneyin: ", run('whoami'), '  ', run('projects'), '  ', run('ls')),
  ],
  whoami: [
    heading('Kaan Baha Sever'),
    text(dim('Yazılım Geliştirici | Matematik Odaklı Çözümler ve Algoritmalar · İstanbul')),
    blank(),
    text(
      'Sistem yazılımı geliştiriyorum; temelim saf matematik. İstanbul Üniversitesinde matematik okuyorum. Günlük işimde modern C++ ve Go kullanıyorum; sistem araçları, telemetri ve cihaz yönetimi yazılımları, algoritmaya dayalı uygulamalar yazıyorum. Kodu tek tıkla test eden, paketleyen ve farklı platformlar için derleyip yayına alan CI/CD süreçleri de kuruyorum.',
    ),
    blank(),
    text(
      'Daha önce 2021–2024 arasında, yüzlerce kullanıcısı olan fikir paylaşma platformu crowd.inc’te yazılım geliştirici olarak çalıştım. 2019–2022 arasında İstanbul Üniversitesi Roket ve Uzay Kulübünün başkan yardımcısıydım. Ekibimiz üç roket yaptı; uçuş aviyoniğinin gömülü yazılımını ben yazdım.',
    ),
    blank(),
    text(dim('Sırada: '), run('cat about.txt'), '  ', run('projects'), '  ', run('ls skills')),
  ],
  about: [
    heading('Kaan Baha Sever'),
    text(dim('Yazılım Geliştirici | Matematik Odaklı Çözümler ve Algoritmalar')),
    text(dim('İstanbul, Türkiye · 2000 doğumlu')),
    blank(),
    heading('Matematik'),
    indented(
      2,
      'Kasım 2019’dan beri İstanbul Üniversitesi Fen Fakültesi Matematik Bölümünde lisans okuyorum. Mezuniyete hazırlanıyorum; sonra bilgisayar bilimlerinde yüksek lisans yapmayı planlıyorum.',
    ),
    indented(
      2,
      'Saf matematikte reel analiz, soyut cebir ve topoloji ağırlıklı bir temelim var: Önce varsayımları açıkça yazarım, sonra onlardan ne çıktığını kanıtlarım.',
    ),
    blank(),
    heading('İş deneyimi'),
    indented(2, 'crowd.inc — Yazılım Geliştirici, Temmuz 2021 – Mart 2024.'),
    indented(
      2,
      'crowd.inc, insanların fikirlerini paylaşıp bu fikirler için yardım bulduğu bir web sitesiydi. Yüzlerce kullanıcısı vardı; birçok projeye ev sahipliği yaptı, sitede bir sürü fikir ve hedef paylaşıldı. Sonraları da herkese açık olmayan, özel fikirlere yöneldik.',
    ),
    indented(
      2,
      'Geliştirmenin her aşamasını ben yürüttüm: PostgreSQL şema tasarımı, Python/Flask ile REST API’ler, istemci tarafında jQuery, Linux sunucu kurulumu ve otomatik testler. Herkese açık ve özel içeriği kesin çizgilerle ayıran, ayrıntılı bir rol tabanlı erişim denetimi (RBAC) tasarladım. Ölçeklenebilir bir akış sayfalaması ve dinamik veri yükleme geliştirdim. Birim ve entegrasyon testleriyle de hepsinin güvenilir çalışmasını sağladım.',
    ),
    indented(
      2,
      'Bugün de özellikle Asion ekosistemi için GitHub Actions ile CI/CD süreçleri kuruyorum. Çapraz derleme runner’larıyla çalışan bu süreçler kodu tek tıkla test ediyor, paketliyor, farklı platformlar için derleme çıktıları üretiyor ve dağıtıyor. Devamı: ',
      run('cat ~/skills/devops.txt'),
    ),
    blank(),
    heading('Roketler'),
    indented(
      2,
      'İstanbul Üniversitesi Roket ve Uzay Kulübü — Başkan Yardımcısı, 2019–2022. Ekibimizle üç roket tasarlayıp ürettik: bir alçak irtifa (5.000 ft) ve iki yüksek irtifa (10.000 ft) roketi.',
    ),
    indented(
      2,
      'Uçuş aviyoniğinin gömülü yazılımını ve paraşüt açma kontrol sistemini tek başıma yazdım. İkisi de roketteki yönelim, jiroskop ve altimetre verilerini birleştiren sensör füzyonuyla çalışıyordu. RF telemetri iletim modülleriyle birlikte çalışan SD kart telemetri kayıt protokollerini tasarladım. Uçuş verilerini okuyup her uçuştan sonra yörüngeyi grafiğe döken bir masaüstü paneli de geliştirdim.',
    ),
    indented(
      2,
      'Ekip olarak, gürültülü sensör verisini bir Kalman filtresinden geçirmeyi araştırdık; algoritmalarını yazıp tekrar tekrar test ettik. Dikey iniş gibi deneylerde de PID kontrolcüleri kullandık.',
    ),
    blank(),
    heading('Araştırma'),
    indented(
      2,
      'Otonom paraşüt yönlendirme algoritması. Lineer cebir ve atmosferik iniş dinamiğini kullanarak faydalı yükü seçilen bir iniş koordinatına yönlendiriyor. Kaynak kodu: ',
      link('github.com/KaanBahaSever/AutonomousParachute', 'https://github.com/KaanBahaSever/AutonomousParachute'),
    ),
    indented(
      2,
      'Roket uçuş simülasyonu, gelişmeye devam eden tek bir proje. 2020’de belirli bir iş için Python’la dar kapsamlı bir prototip yazmıştım. Şimdi onu Rocket-Up adıyla modern C++’la baştan yazıyorum. Rocket-Up, mimarisi daha temiz, performansı daha yüksek, açık kaynak bir aerodinamik simülasyon motoru. Proje sayfası: ',
      link('rocket-up', '/projects/rocket-up/'),
      '.',
    ),
    blank(),
    heading('Her şey nasıl başladı'),
    indented(
      2,
      'Önce uzay vardı. Uzay merakım çok küçükken “Contact” filmiyle başladı; Ay ve Mars görevleri, uzay yarışı hakkında durmadan okudum. 2015’te de uzayla ilgili kendimce küçük projeler geliştirmeye başladım.',
    ),
    indented(
      2,
      '2016’da meslek lisesinde C#’la programlamanın temellerini öğrendim, ardından veri yapılarına ve algoritmik problem çözmeye geçtim. 2019’da MS SQL kullanan veri tabanı uygulamaları yazdım. Aynı yıl kriptografi ve görsel programlama mantığı üzerine bir TÜBİTAK lise araştırma projesi hazırladım; projede akış şemasıyla kod yazmaya yarayan görsel bir aracın erken bir prototipi de vardı.',
    ),
    indented(
      2,
      'Lise bitirme projelerim, masaüstünde çalışan XOX ve Amiral Battı oyunlarıydı. Amiral Battı, çocukken babamla oynadığım oyundu; kendi sürümümü tasarlamak istememin nedeni de bu. Bilgisayar rakibin av ve hedef algoritmasını sonradan geliştirdim. İki oyun da artık tarayıcıda çalışıyor: ',
      link('oyunlar', '/games/'),
      '.',
    ),
    blank(),
    heading('Diğer'),
    indented(
      2,
      'Google Developer Student Clubs çekirdek ekibi, 2023. Flask, HTML ve Git/GitHub üzerine atölyeler ve canlı yayınlar yaptım. Siber Güvenlik Haftası etkinliğini düzenledim; programda CCIE sertifikalı bir ağ güvenliği mühendisiyle canlı yayında teknik bir söyleşi de vardı.',
    ),
    indented(
      2,
      'Matematik Kulübü, üniversitedeki son yıllarımda. Akademik etkinlikler, seminerler, mantık ve matematik yarışmaları düzenledim ve yürüttüm.',
    ),
    indented(2, 'YetGen “21. Yüzyıl Yetkinlikleri” sertifikası, Mehmet Zorlu Vakfı, 2020.'),
    indented(2, 'Erasmus+ Gençlik Değişimi, Arrecife, İspanya, 2017–2018.'),
    blank(),
    text(dim('Devamı: '), run('ls skills'), '  ', run('cat contact.txt'), '  ', run('projects')),
  ],
  skills: {
    languages: [
      heading('Programlama dilleri'),
      blank(),
      pair('C++', 'modern C++, günlük işlerimde: sistem araçları, NeoSMBIOS (C++23), i18n-cpp, Rocket-Up ve Rocket-Up-Filters'),
      pair('Go', 'günlük işlerimde: Karecik, Novacast’in sunucusu, Pangolin, bleen ve Asion’un sunucusu'),
      pair('Rust', 'Evre’nin çekirdeği ve medya motoru, MathRix, Novacast ekran oynatıcısı ve Evre Panda'),
      pair('C', 'Asion’un platforma özel katmanı'),
      pair('Objective-C', 'Asion’un macOS tarafı'),
      pair('Python', 'crowd.inc’te Flask API’leri; 2020’deki uçuş simülasyonu prototipi; paraşüt güdümü araştırması; derleme betikleri'),
      pair('C#', '2016’da başladığım dil ve güncel masaüstü araçlarım: Panda (.NET 10), Poppy (WPF) ve Çilek (WinForms)'),
      pair('TypeScript, JavaScript', 'bu site ve tarayıcıda çalışan araçları'),
      pair('SQL', 'PostgreSQL şemaları; MS SQL kullanan veri tabanı uygulamaları (2019)'),
      pair('Bash, Batch', 'derleme, paketleme ve sürüm betikleri'),
    ],
    systems: [
      heading('Sistemler ve protokoller'),
      blank(),
      pair('gRPC, Protobuf', 'Asion’da ajan, runner, arayüz ve native host arasındaki iletişim'),
      pair('MQTT', 'Novacast’te sunucu ile ekranlar arasındaki iletişim; arada bir aracı (broker) var'),
      pair('WebRTC, LiveKit', 'Evre’de ses ve donanım hızlandırmalı ekran paylaşımı'),
      pair('OS event hooks', 'Asion’un macOS, Linux ve Windows’taki etkinlik takibi; arkada hafif bir daemon çalışır'),
      pair('Linux sunucular', 'crowd.inc’te sunucu kurulumu ve otomatik testler'),
      pair('Telemetri', 'roket aviyoniği: RF iletimi, SD karta kayıt ve veriler için bir masaüstü paneli'),
    ],
    devops: [
      heading('DevOps ve otomasyon'),
      blank(),
      pair('GitHub Actions', 'çok platformlu CI/CD iş akışları'),
      pair('Çapraz derleme', 'tek bir iş akışında birden çok platform için derleme yapan runner’lar'),
      pair('Betikler', 'derleme, paketleme ve sürüm çıkarma için Bash, Batch ve Python'),
      pair('Tek tık', 'test, paketleme, farklı platformlar için derleme çıktısı üretme ve dağıtım; özellikle Asion ekosistemi için'),
    ],
    data: [
      heading('Veri tabanları'),
      blank(),
      pair('PostgreSQL', 'crowd.inc’te ilişkisel şema tasarımı; Karecik'),
      pair('SQLite, SQLCipher', 'Asion’un yerel ve şifreli veri deposu'),
      pair('MySQL, MS SQL'),
    ],
    web: [
      heading('Web'),
      blank(),
      pair('Flask', 'crowd.inc’te REST API’ler'),
      pair('jQuery', 'crowd.inc’te dinamik veri yükleme'),
      pair('TypeScript', 'bu site: statik sayfalar ve tamamen tarayıcıda çalışan araçlar'),
      pair('Cloudflare', 'Karecik burada çalışıyor'),
    ],
    math: [
      heading('Matematik'),
      blank(),
      pair('Saf', 'reel analiz, soyut cebir, topoloji'),
      pair(
        'Uygulamalı',
        'paraşüt yönlendirmede lineer cebir ve iniş dinamiği; roket uçuşunun aerodinamik simülasyonu; olasılık yoğunluğu, av ve hedef araması (Amiral Battı); oyun ağaçları ve minimax (XOX)',
      ),
      pair('Yazarlık', 'Açık Matematik: lisans matematiği için Türkçe açık ders kitapları'),
    ],
    tools: [
      heading('Araçlar'),
      blank(),
      pair('Git, GitHub', 'sürüm kontrolü; herkese açık çalışmalarım: ', link('github.com/KaanBahaSever', 'https://github.com/KaanBahaSever')),
      pair('GitHub Actions', 'CI/CD; ayrıntılar: ', run('cat ~/skills/devops.txt')),
      pair('MATLAB, Mathematica, R', 'sayısal ve sembolik hesaplama'),
      pair('Quarto', 'Açık Matematik’i yayımlamak için'),
    ],
    spoken: [heading('Konuştuğum diller'), blank(), text('Türkçe (ana dilim)'), text('İngilizce')],
  },
  secret: {
    artLabel:
      'Karmaşık düzlemde birim çemberin ASCII çizimi: e üzeri i pi, 1’den yarım tur ötede, −1 noktasında duruyor. Altında Euler özdeşliği: e üzeri i pi artı 1 eşittir 0.',
    caption: [
      text(
        'Euler özdeşliği. Birim çember üzerinde yarım tur, 1’i −1’e götürür; bu yüzden e^(iπ) + 1 = 0. Beş sabit tek satırda buluşuyor: e, i, π, 1 ve 0.',
      ),
    ],
    gamesIntro: 'Matematiği okumak yerine oynamak isterseniz:',
  },
  contact: {
    heading: 'İletişim',
    email: 'e-posta',
    location: 'konum',
    cv: 'özgeçmiş',
    cvNote: '(Türkçe, PDF)',
  },
  project: {
    stack: 'teknolojiler',
    status: 'durum',
    since: 'başlangıç',
    page: 'sayfa',
    site: 'site',
    source: 'kaynak kodu',
    openSource: common.tr.badges.openSource,
    private: common.tr.badges.private,
    stages: {
      production: projectsMessages.tr.stage.production,
      'early-access': `${common.tr.badges.inDevelopment} · ${common.tr.badges.earlyAccess}`,
      'in-development': common.tr.badges.inDevelopment,
    },
  },
  projects: {
    heading: 'Projeler',
    footer: [text(dim('Ayrıntılar: cat projects/<ad>.txt · proje sayfası: open <ad>'))],
  },
};

export const consoleContent = { en, tr } as const satisfies Localized<ConsoleContent>;
