/**
 * CV-only content for the two corporate CVs built by `npm run cv` (scripts/build-cv.ts): the
 * English public/cv/kaan-cv.pdf and the Turkish public/cv/kaan-cv-tr.pdf (SITE.cvPath).
 *
 * Education, activities, skills and languages come from src/data/resume.ts; this module supplies
 * the executive headline, contact phone, corporate summary, corporate experience copy (mirroring
 * the exact roles, periods and stacks in resume.ts), student communities under the university,
 * structured selected projects (lead summary + technical highlights) and research lines.
 *
 * Same facts as the site — the owner is a software developer, never an engineer (nor "mühendis"),
 * none of the removed past roles reappear, and both languages carry the exact same facts in the
 * same order — written in crisp, formal, ATS-friendly corporate prose while the website keeps its
 * warmer personal voice.
 *
 * Pure module (types only from config.ts and resume.ts), so tests import it with plain Node.
 */
import type { Localized } from '../i18n/config.ts';
import type { DatedPeriod } from './resume.ts';

export interface CvExperience extends DatedPeriod {
  role: string;
  organization: string;
  location?: string;
  /** One concise corporate sentence framing scope and responsibility. */
  summary: string;
  /** Action-oriented technical highlights. */
  highlights: readonly string[];
  stack: readonly string[];
}

export interface CvProject {
  name: string;
  /** Shown after the name, e.g. "asion.app"; linked to `url`. */
  linkLabel?: string;
  url?: string;
  /** Period and status in words, e.g. "Since 2024 · Early access". */
  period: string;
  stack: readonly string[];
  /** One concise lead sentence stating what the product is. */
  text: string;
  /** Two scannable technical bullet points detailing architecture and delivery. */
  highlights: readonly string[];
}

export interface CvResearch {
  title: string;
  organization?: string;
  period?: string;
  linkLabel?: string;
  url?: string;
  text: string;
}

/**
 * A student community he was active in at university: one bullet under the university in
 * Education. The facts match resume.ts VOLUNTEERING (same roles and years); the CV has no
 * separate volunteering section.
 */
export interface CvCommunity {
  name: string;
  role?: string;
  period: string;
  text: string;
}

export interface CvContent {
  /** Printed under the name: the site's headline (SITE.role) in this language. */
  headline: string;
  phone: { label: string; href: string };
  summary: string;
  experience: readonly CvExperience[];
  communities: readonly CvCommunity[];
  projects: readonly CvProject[];
  research: readonly CvResearch[];
}

/** Carried over from the previous CV; the same number in both languages. */
const PHONE = { label: '+90 536 560 78 29', href: 'tel:+905365607829' } as const;

const en: CvContent = {
  headline: 'Software Developer | Math-Driven Solutions & Algorithms',
  phone: PHONE,
  summary:
    'Software developer with a mathematics background (Istanbul University), focused on systems software in modern C++, Go and Rust. Designs and builds cross-platform desktop agents, real-time media and telemetry software, multi-tenant web services and algorithm-driven applications, together with automated multi-platform CI/CD and packaging pipelines. Previously owned end-to-end backend, front-end and Linux server delivery at crowd.inc (2021–2024).',

  experience: [
    {
      role: 'Independent Software Developer',
      organization: 'Self-Employed',
      location: 'Istanbul, Turkey',
      start: '2024-03',
      end: 'present',
      summary:
        'Independently designing, implementing and shipping cross-platform systems software, desktop utilities and production web services in C++23, Go, Rust and C#.',
      highlights: [
        'Architected cross-platform native systems products including Asion (C++23/Go activity telemetry with OS event hooks and mTLS) and Evre (Rust voice, screen-sharing and bot communication platform across desktop and mobile).',
        'Co-developed Novacast (Rust player, Go server, MQTT) for multi-platform digital signage and shipped Karecik, a multi-tenant Go and PostgreSQL QR-menu SaaS serving multi-branch businesses.',
        'Published open-source desktop tools and technical libraries including MathRix (Rust/GPUI), Panda (C#/.NET 10), Poppy (C#/WPF), Pangolin (Go/SQLCipher), Rocket-Up and Rocket-Up-Filters (C++).',
        'Built reproducible cross-compilation, testing, native packaging (MSI, .pkg, .deb, AppImage) and release workflows with GitHub Actions and Docker.',
      ],
      stack: ['C++23', 'Go', 'Rust', 'C#', 'PostgreSQL', 'gRPC', 'MQTT'],
    },
    {
      role: 'Software Developer',
      organization: 'crowd.inc',
      start: '2021-07',
      end: '2024-03',
      summary:
        'Owned full-lifecycle software delivery for a multi-project collaboration and idea-sharing web platform serving hundreds of users, spanning PostgreSQL schema design, Python/Flask REST APIs, jQuery client features and Linux servers.',
      highlights: [
        'Designed granular role-based access control (RBAC) enforcing strict permission boundaries between public and private workspaces.',
        'Implemented scalable feed pagination and asynchronous data loading across the Flask API and front end.',
        'Provisioned, configured and maintained the production Linux server infrastructure.',
        'Maintained release reliability through comprehensive unit and integration test suites.',
      ],
      stack: ['Python', 'Flask', 'PostgreSQL', 'jQuery', 'Linux'],
    },
  ],

  communities: [
    {
      name: 'Rocket and Space Club',
      role: 'Vice President',
      period: '2019–2022',
      text: 'developed avionics, telemetry, ground-control and flight-simulation software for the team’s three rockets, one low-altitude (5,000 ft) and two high-altitude (10,000 ft); wrote and tested Kalman filters for sensor data and applied PID controllers in vertical-landing experiments.',
    },
    {
      name: 'Mathematics Club',
      period: 'later university years',
      text: 'organised and coordinated academic events, including seminars and logic and mathematics competitions, for a community centred on theoretical discussion.',
    },
    {
      name: 'Google Developer Student Clubs (GDSC)',
      role: 'Core Team Member',
      period: '2023',
      text: 'delivered technical workshops and live sessions on Flask, HTML and Git/GitHub for the student community, and organised Cyber Security Week.',
    },
  ],

  projects: [
    {
      name: 'Asion',
      linkLabel: 'asion.app',
      url: 'https://asion.app',
      period: 'Since 2024 · Early access',
      stack: ['C++23', 'Objective-C', 'Go', 'gRPC'],
      text: 'Privacy-first, cross-platform productivity and workstation activity tracker for individuals, software teams and academic time tracking, designed for self-hosting.',
      highlights: [
        'Built native OS event hooks on Windows, macOS and Linux inside a lightweight daemon architecture communicating over gRPC/Protobuf and mTLS with an encrypted SQLCipher store.',
        'Implemented multi-platform GitHub Actions pipelines with cross-compilation runners for one-click testing, native installer packaging and release deployment.',
      ],
    },
    {
      name: 'Novacast',
      linkLabel: 'novacast.app',
      url: 'https://novacast.app',
      period: 'Since 2025 · In production',
      stack: ['Rust', 'Go', 'MQTT'],
      text: 'Centralised digital signage platform managing heterogeneous displays across Windows, macOS, Linux, Samsung TV, LG TV and Android TV from one web panel.',
      highlights: [
        'Co-developed to replace a resource-heavy legacy Electron application with a lightweight native Rust player compiled across desktop and smart-TV targets.',
        'Connected screen clients to a Go backend over an MQTT broker for fleet-wide command delivery, real-time device presence and automatic playback on boot.',
      ],
    },
    {
      name: 'Karecik',
      linkLabel: 'karecik.com',
      url: 'https://karecik.com',
      period: 'Since 2021 · In production',
      stack: ['Go', 'PostgreSQL', 'React'],
      text: 'Multi-tenant QR-menu SaaS platform in production use across local cafés and restaurants, including multi-branch hospitality businesses.',
      highlights: [
        'Built wildcard-subdomain tenant isolation with a path fallback, embedded SQL migrations and low-latency menu delivery for zero-downtime operation (prototypes 2021, production 2026).',
        'Built a six-language menu editor with per-branch price overrides, custom branding themes, visitor analytics with IP exclusion and a full administrative audit trail.',
      ],
    },
    {
      name: 'Açık Matematik',
      linkLabel: 'acik-matematik.com',
      url: 'https://acik-matematik.com',
      period: 'Since 2023 · In production · Open source',
      stack: ['Quarto', 'Markdown', 'Python'],
      text: 'Open-source Turkish academic publishing platform and modern textbook initiative for undergraduate mathematics with reproducible numerical computing.',
      highlights: [
        'Built an isolated multi-book Quarto portal exporting interactive web chapters alongside automated Typst PDF and EPUB editions via Python and Pandoc Lua pipelines.',
        'Conceived in 2023, launched to production in June 2026 and released publicly as open source in September 2026.',
      ],
    },
    {
      name: 'Evre',
      linkLabel: 'evre.chat',
      url: 'https://evre.chat',
      period: 'Since 2026 · Early access',
      stack: ['Rust', 'TypeScript', 'Svelte', 'PostgreSQL'],
      text: 'Real-time voice, text and screen-sharing communication platform with hosted servers, channels and an open bot ecosystem across Windows, macOS, Linux, Android and iOS.',
      highlights: [
        'Built the Rust server, media engine and client core with per-source Opus profiles (64–256 kbps), RNNoise/DeepFilterNet noise suppression and explicit server-relay or direct P2P routing.',
        'Maintained a custom LiveKit Rust SDK fork for hardware-accelerated H.264 screen sharing and shipped a Tauri 2 / Svelte 5 desktop client with public Rust and TypeScript Bot SDKs.',
      ],
    },
  ],

  research: [
    {
      title: 'Autonomous parachute guidance',
      linkLabel: 'github.com/KaanBahaSever/AutonomousParachute',
      url: 'https://github.com/KaanBahaSever/AutonomousParachute',
      text: 'Trajectory-steering algorithm in Python combining linear algebra and atmospheric descent dynamics to guide a payload to a target landing coordinate.',
    },
    {
      title: 'High school research project',
      organization: 'TÜBİTAK (Scientific and Technological Research Council of Türkiye)',
      period: '2019',
      text: 'Conducted research on cryptography and visual programming logic, including an early prototype of a flowchart-based visual coding tool.',
    },
  ],
};

const tr: CvContent = {
  headline: 'Yazılım Geliştirici | Matematik Odaklı Çözümler ve Algoritmalar',
  phone: PHONE,
  summary:
    'İstanbul Üniversitesinde matematik lisans eğitimini sürdüren; modern C++, Go ve Rust ile sistem yazılımları geliştiren yazılım geliştirici. Çok platformlu masaüstü ajanları, gerçek zamanlı medya ve telemetri sistemleri, çok kiracılı web servisleri ve algoritmaya dayalı uygulamalar ile bunların çok platformlu CI/CD ve paketleme süreçlerini tasarlayıp geliştirmektedir. 2021–2024 arasında crowd.inc’te veri tabanı şemasından Linux sunucularına kadar geliştirme sürecini baştan sona yürütmüştür.',

  experience: [
    {
      role: 'Bağımsız Yazılım Geliştirici',
      organization: 'Serbest Çalışma',
      location: 'İstanbul, Türkiye',
      start: '2024-03',
      end: 'present',
      summary:
        'C++23, Go, Rust ve C# teknolojileriyle çok platformlu sistem yazılımları, masaüstü araçları ve canlıda çalışan web servislerini bağımsız olarak tasarlayıp yayına almaktadır.',
      highlights: [
        'Asion (yerel OS olay kancaları ve mTLS tabanlı C++23/Go etkinlik takip sistemi) ve Evre (masaüstü ve mobilde çalışan Rust tabanlı ses, ekran paylaşımı ve bot platformu) sistem yazılımlarının mimarisini ve geliştirmesini üstlendi.',
        'Çoklu platform dijital ekran yönetimi için Novacast’in (Rust oynatıcı, Go sunucu, MQTT) geliştirilmesine katkı sundu; çok şubeli işletmelerin aktif kullandığı Go ve PostgreSQL tabanlı Karecik SaaS platformunu canlıya aldı.',
        'MathRix (Rust/GPUI), Panda (C#/.NET 10), Poppy (C#/WPF), Pangolin (Go/SQLCipher), Rocket-Up ve Rocket-Up-Filters (C++) açık kaynak projelerini yayımladı.',
        'GitHub Actions ve Docker ile çok platformlu çapraz derleme, otomatik test, yerel kurulum paketleme (MSI, .pkg, .deb, AppImage) ve dağıtım iş akışları kurdu.',
      ],
      stack: ['C++23', 'Go', 'Rust', 'C#', 'PostgreSQL', 'gRPC', 'MQTT'],
    },
    {
      role: 'Yazılım Geliştirici',
      organization: 'crowd.inc',
      start: '2021-07',
      end: '2024-03',
      summary:
        'Yüzlerce kullanıcının proje ve fikir paylaştığı web platformunda PostgreSQL şema tasarımından Python/Flask REST API’lerine, jQuery ön yüz geliştirmelerine ve Linux sunucu yönetimine kadar tüm yazılım sürecini yürüttü.',
      highlights: [
        'Herkese açık ve özel çalışma alanları arasında kesin yetki sınırları tanımlayan ayrıntılı rol tabanlı erişim denetimi (RBAC) mimarisini tasarladı.',
        'Flask API ve ön yüzde ölçeklenebilir akış sayfalaması ile dinamik veri yükleme mekanizmalarını geliştirdi.',
        'Platformun çalıştığı üretim Linux sunucularının kurulum, yapılandırma ve bakımını üstlendi.',
        'Kapsamlı birim ve entegrasyon testleriyle sistem kararlılığını ve sürüm güvenilirliğini korudu.',
      ],
      stack: ['Python', 'Flask', 'PostgreSQL', 'jQuery', 'Linux'],
    },
  ],

  communities: [
    {
      name: 'Roket ve Uzay Kulübü',
      role: 'Başkan Yardımcısı',
      period: '2019–2022',
      text: 'Ekibin ürettiği bir alçak irtifa (5.000 ft) ve iki yüksek irtifa (10.000 ft) roketi için aviyonik, telemetri, yer kontrol ve uçuş simülasyonu yazılımları geliştirildi; sensör verileri için Kalman filtreleri yazılıp test edildi ve dikey iniş deneylerinde PID kontrolcüleri uygulandı.',
    },
    {
      name: 'Matematik Kulübü',
      period: 'üniversitenin son yılları',
      text: 'Teorik tartışmalar etrafında şekillenen toplulukta seminerler, mantık ve matematik yarışmaları gibi akademik etkinlikler düzenlenip koordine edildi.',
    },
    {
      name: 'Google Developer Student Clubs (GDSC)',
      role: 'Çekirdek Ekip Üyesi',
      period: '2023',
      text: 'Öğrenci topluluğu için Flask, HTML ve Git/GitHub üzerine teknik atölyeler ve canlı oturumlar düzenlendi; Siber Güvenlik Haftası etkinliği organize edildi.',
    },
  ],

  projects: [
    {
      name: 'Asion',
      linkLabel: 'asion.app',
      url: 'https://asion.app',
      period: '2024’ten beri · Erken erişim',
      stack: ['C++23', 'Objective-C', 'Go', 'gRPC'],
      text: 'Bireyler, yazılım ekipleri ve akademik zaman takibi için kendi sunucusuna kurulabilecek şekilde tasarlanan, gizlilik odaklı çok platformlu etkinlik takip sistemi.',
      highlights: [
        'Windows, macOS ve Linux’ta yerel OS olay kancalarını (OS event hooks) dinleyen hafif daemon mimarisi, gRPC/Protobuf + mTLS iletişimi ve şifreli SQLCipher deposu geliştirildi.',
        'Çapraz derleme runner’larıyla tek tıkla test, yerel kurulum paketi üretimi ve dağıtım yapan çok platformlu GitHub Actions iş akışları kuruldu.',
      ],
    },
    {
      name: 'Novacast',
      linkLabel: 'novacast.app',
      url: 'https://novacast.app',
      period: '2025’ten beri · Canlıda',
      stack: ['Rust', 'Go', 'MQTT'],
      text: 'Windows, macOS, Linux, Samsung TV, LG TV ve Android TV ekranlarını tek bir web panelinden yöneten merkezi dijital ekran yönetimi platformu.',
      highlights: [
        'Yüksek kaynak tüketen eski Electron uygulamasının yerine masaüstü ve akıllı TV hedeflerine derlenen hafif Rust ekran oynatıcısı birlikte geliştirildi.',
        'Go sunucusu ve MQTT aracısı (broker) üzerinden toplu komut iletimi, canlı cihaz durumu takibi ve açılışta otomatik oynatma altyapısı kuruldu.',
      ],
    },
    {
      name: 'Karecik',
      linkLabel: 'karecik.com',
      url: 'https://karecik.com',
      period: '2021’den beri · Canlıda',
      stack: ['Go', 'PostgreSQL', 'React'],
      text: 'Çok şubeli işletmeler dâhil yerel kafe ve restoranların canlıda kullandığı çok kiracılı (multi-tenant) QR menü SaaS platformu.',
      highlights: [
        'Alt alan adına göre (wildcard) işletme ayrımı, gömülü SQL migration’lar ve kesintisiz, düşük gecikmeli menü sunumu tasarlandı (ilk prototipler 2021, canlı yayın 2026).',
        'Altı dilli menü düzenleyici, şube bazlı fiyat yönetimi, özelleştirilebilir tema, IP hariç tutmalı ziyaretçi analitiği ve değişiklik geçmişi paneli geliştirildi.',
      ],
    },
    {
      name: 'Açık Matematik',
      linkLabel: 'acik-matematik.com',
      url: 'https://acik-matematik.com',
      period: '2023’ten beri · Canlıda · Açık kaynak',
      stack: ['Quarto', 'Markdown', 'Python'],
      text: 'Lisans düzeyindeki matematik için yeniden üretilebilir sayısal hesaplamalar içeren Türkçe açık kaynak akademik yayın ve modern ders kitabı platformu.',
      highlights: [
        'Her dersin bağımsız derlendiği çok kitaplı Quarto portalı ile Python ve Pandoc Lua üzerinden otomatik Typst PDF ve EPUB dışa aktarım hattı kuruldu.',
        '2023’te kurgulanan proje Haziran 2026’da yayına alındı ve Eylül 2026’da açık kaynak olarak duyuruldu.',
      ],
    },
    {
      name: 'Evre',
      linkLabel: 'evre.chat',
      url: 'https://evre.chat',
      period: '2026’dan beri · Erken erişim',
      stack: ['Rust', 'TypeScript', 'Svelte', 'PostgreSQL'],
      text: 'Windows, macOS, Linux, Android ve iOS için barındırılan sunucular, kanallar ve açık bot ekosistemi sunan gerçek zamanlı ses, metin ve ekran paylaşımı platformu.',
      highlights: [
        'Kaynak başına Opus profilleri (64–256 kbps), RNNoise/DeepFilterNet gürültü engelleme ve açık sunucu aktarımlı/doğrudan P2P yönlendirmeli Rust sunucu ile medya motoru geliştirildi.',
        'Donanım hızlandırmalı H.264 ekran paylaşımı için özelleştirilmiş LiveKit Rust SDK çatalı, Tauri 2 / Svelte 5 masaüstü istemcisi ve açık Rust/TypeScript Bot SDK’ları sunuldu.',
      ],
    },
  ],

  research: [
    {
      title: 'Otonom paraşüt güdümü',
      linkLabel: 'github.com/KaanBahaSever/AutonomousParachute',
      url: 'https://github.com/KaanBahaSever/AutonomousParachute',
      text: 'Lineer cebir ve atmosferik iniş dinamiğini kullanarak paraşütle inen faydalı yükü hedeflenen iniş koordinatına yönlendiren Python yörünge güdüm algoritması.',
    },
    {
      title: 'Lise araştırma projesi',
      organization: 'TÜBİTAK',
      period: '2019',
      text: 'Kriptografi ve görsel programlama mantığı üzerine araştırma yürütüldü; akış şemalarıyla kod yazmaya yönelik görsel bir aracın erken prototipi geliştirildi.',
    },
  ],
};

export const CV = { en, tr } as const satisfies Localized<CvContent>;
