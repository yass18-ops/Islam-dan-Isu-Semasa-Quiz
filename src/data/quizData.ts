export type Lang = "bm" | "en";

export type PillarId = "influencer" | "modern" | "factcheck" | "fortress";

export interface LocalizedText {
  bm: string;
  en: string;
}

export interface SocialSnippet {
  platform: "TikTok" | "Instagram" | "X" | "WhatsApp" | "Blog";
  handle: string;
  metric: string;
  quote: LocalizedText;
}

export interface QuizOption {
  id: string;
  text: LocalizedText;
}

export interface QuizQuestion {
  id: string;
  pillar: PillarId;
  featuredInQuick: boolean;
  snippet?: SocialSnippet;
  prompt: LocalizedText;
  options: QuizOption[];
  correctId: string;
  insight: LocalizedText;
  sourceBadge: LocalizedText;
}

export interface PersonaProfile {
  id: string;
  minPercent: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  tip: LocalizedText;
  accentColor: string;
}

export const PILLARS: Record<
  PillarId,
  {
    label: LocalizedText;
    short: LocalizedText;
    color: string;
  }
> = {
  influencer: {
    label: { bm: "Radar Influencer", en: "Influencer Radar" },
    short: { bm: "Influencer", en: "Influencer" },
    color: "#38D3B8",
  },
  modern: {
    label: { bm: "Moden vs. Tradisi", en: "Modern vs. Tradition" },
    short: { bm: "Moden vs Tradisi", en: "Modern vs Trad." },
    color: "#E8B954",
  },
  factcheck: {
    label: { bm: "Semak Fakta & Tafsiran", en: "Fact-Check & Context" },
    short: { bm: "Semak Fakta", en: "Fact-Check" },
    color: "#60A5FA",
  },
  fortress: {
    label: { bm: "Benteng & Hikmah", en: "Fortress & Wisdom" },
    short: { bm: "Benteng Gen Z", en: "Gen Z Shield" },
    color: "#F4A261",
  },
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    pillar: "influencer",
    featuredInQuick: true,
    snippet: {
      platform: "TikTok",
      handle: "@vibe.bebas",
      metric: "1.2M likes",
      quote: {
        bm: "“Aku cuma jadi diri sendiri & jujur dengan hidup aku. Buat apa ikut kongkongan lama?”",
        en: "“I’m just being authentic and true to myself. Why stay trapped by old rules?”",
      },
    },
    prompt: {
      bm: "Bagaimanakah idea liberalisme paling halus diserap Gen Z melalui pempengaruh media sosial?",
      en: "How are liberal ideas most subtly absorbed by Gen Z through social media influencers?",
    },
    options: [
      {
        id: "a",
        text: {
          bm: "Melalui syarahan falsafah berat tentang teori John Locke",
          en: "Through heavy philosophical lectures on John Locke’s theories",
        },
      },
      {
        id: "b",
        text: {
          bm: "Paparan santai & berulang berkonsep ‘menjadi diri sendiri’ hingga terasa normal",
          en: "Casual, repeated ‘being authentic’ lifestyle posts until it feels normal",
        },
      },
      {
        id: "c",
        text: {
          bm: "Memaksa pengikut membaca buku teks liberalisme Barat",
          en: "Forcing followers to read Western liberalism textbooks",
        },
      },
    ],
    correctId: "b",
    insight: {
      bm: "Influencer jarang berteori—mereka membungkus gaya hidup bercanggah norma dengan naratif ‘kejujuran’ dan ‘penerimaan diri’ secara berulang sehingga Gen Z menyerapnya tanpa sedar.",
      en: "Influencers rarely lecture on theory—they wrap non-conforming lifestyles in repeated ‘honesty’ and ‘self-acceptance’ vibes until Gen Z absorbs them subconsciously.",
    },
    sourceBadge: {
      bm: "Temu Bual Pakar FPQS USIM",
      en: "FPQS USIM Expert Interview",
    },
  },
  {
    id: "q2",
    pillar: "influencer",
    featuredInQuick: true,
    prompt: {
      bm: "Ramai Gen Z lebih cepat percaya pandangan influencer berbanding ibu bapa atau asatizah. Apakah neraca sebenar untuk menilai kebenaran?",
      en: "Many Gen Z youth trust influencers faster than parents or scholars. What should actually measure truth?",
    },
    options: [
      {
        id: "a",
        text: {
          bm: "Jumlah pengikut, tontonan tular, dan gaya penyampaian yang kelakar",
          en: "Follower count, viral views, and relatable humour",
        },
      },
      {
        id: "b",
        text: {
          bm: "Ilmu, hujah yang sahih, dan neraca kebenaran—bukan populariti",
          en: "Knowledge, sound evidence, and objective truth—not popularity",
        },
      },
      {
        id: "c",
        text: {
          bm: "Siapa yang paling berani mencabar semua tradisi masyarakat",
          en: "Whoever dares to challenge every traditional norm",
        },
      },
    ],
    correctId: "b",
    insight: {
      bm: "Gaya santai influencer membina ikatan emosi yang kuat, namun kebenaran tidak pernah ditentukan oleh bilangan likes atau trend—sebaliknya oleh ilmu dan hujah.",
      en: "Relatable humour builds strong emotional bonds, yet truth is never decided by follower count or trends—only by knowledge and valid reasoning.",
    },
    sourceBadge: {
      bm: "Temu Bual Pakar FPQS USIM · Berita RTM",
      en: "FPQS USIM Interview · Berita RTM",
    },
  },
  {
    id: "q3",
    pillar: "influencer",
    featuredInQuick: false,
    snippet: {
      platform: "Instagram",
      handle: "@konten.panas",
      metric: "540K views",
      quote: {
        bm: "“Relax la, gurau pasal hukum ni untuk engagement je. Jangan sempitkan agama—Tuhan tahu niat kami!”",
        en: "“Chill, joking about religious rules is just for engagement. Don’t be narrow-minded—God knows our intentions!”",
      },
    },
    prompt: {
      bm: "Berdasarkan Surah Qaf ayat 18, apakah tanggungjawab sebenar seorang pempengaruh di ruang digital?",
      en: "Based on Surah Qaf (50:18), what is an influencer’s real responsibility online?",
    },
    options: [
      {
        id: "a",
        text: {
          bm: "Sekadar hiburan peribadi tanpa kesan kepada penonton",
          en: "Pure personal entertainment with no accountability for viewers",
        },
      },
      {
        id: "b",
        text: {
          bm: "Setiap konten ialah amanah yang dicatat; konten menyesatkan berisiko menjadi dosa berangkai",
          en: "Every post is a recorded trust (amanah); misleading content risks ongoing ripple sin",
        },
      },
      {
        id: "c",
        text: {
          bm: "Mengejar algoritma dahulu, nilai agama boleh diurus kemudian",
          en: "Prioritise the algorithm first, ethics can follow later",
        },
      },
    ],
    correctId: "b",
    insight: {
      bm: "Influencer ialah pendidik tidak rasmi. Apabila lebih takut hilang ‘likes’ daripada hilang prinsip, pengaruh besar bertukar menjadi dosa berangkai—sedangkan ia boleh menjadi ejen dakwah terbaik.",
      en: "Influencers are informal educators. Fearing lost ‘likes’ more than lost principles turns influence into ripple harm—yet guided by adab and knowledge, it becomes powerful dakwah.",
    },
    sourceBadge: {
      bm: "IKRAM Malaysia (2025) · Surah Qaf: 18",
      en: "IKRAM Malaysia (2025) · Surah Qaf: 18",
    },
  },
  {
    id: "q4",
    pillar: "modern",
    featuredInQuick: true,
    prompt: {
      bm: "Adakah SEMUA nilai moden seperti kebebasan bersuara (contohnya solidariti Palestin) bertentangan dengan Islam?",
      en: "Are ALL modern values—like free speech (e.g., Palestine solidarity)—against Islam?",
    },
    options: [
      {
        id: "a",
        text: {
          bm: "Ya, semua yang lahir daripada dunia moden mesti ditolak sepenuhnya",
          en: "Yes, everything from modernity must be rejected completely",
        },
      },
      {
        id: "b",
        text: {
          bm: "Tidak—kita terima kemajuan & nilai sejagat yang bermanfaat, dengan kerangka Syarak sebagai penapis",
          en: "No—we embrace beneficial progress & universal justice, filtered through the Syarak framework",
        },
      },
      {
        id: "c",
        text: {
          bm: "Semua nilai moden mesti diterima tanpa sebarang batasan agama",
          en: "All modern values must be accepted with zero religious boundaries",
        },
      },
    ],
    correctId: "b",
    insight: {
      bm: "Kita tidak menolak kemodenan, tetapi juga tidak menerima segala-galanya atas nama kemodenan. Hak hidup, pendidikan, dan solidariti menentang kezaliman selari dengan Islam; garis pemisahnya ialah Syarak.",
      en: "We neither reject modernity nor accept everything blindly in its name. Justice, education, and speaking up for the oppressed align with Islam; the dividing line is Syarak.",
    },
    sourceBadge: {
      bm: "Temu Bual Pakar FPQS USIM",
      en: "FPQS USIM Expert Interview",
    },
  },
  {
    id: "q5",
    pillar: "modern",
    featuredInQuick: true,
    snippet: {
      platform: "X",
      handle: "@rasional.mutlak",
      metric: "18.4K reposts",
      quote: {
        bm: "“Zaman sains & AI ni, akal logik manusia je cukup tentukan kebenaran. Agama patut dipisahkan daripada kehidupan.”",
        en: "“In the age of science & AI, pure human logic is enough to define truth. Religion should stay out of public life.”",
      },
    },
    prompt: {
      bm: "Bagaimanakah tradisi keilmuan Islam melihat hubungan antara akal (Aqli) dan wahyu (Naqli)?",
      en: "How does the Islamic intellectual tradition view reason (Aqli) and revelation (Naqli)?",
    },
    options: [
      {
        id: "a",
        text: {
          bm: "Agama menghalang sains, maka akal mesti menggantikan wahyu",
          en: "Religion blocks science, so reason must replace revelation",
        },
      },
      {
        id: "b",
        text: {
          bm: "Saling melengkapi: akal meneroka ilmu, wahyu memandu kebenaran & tujuan hidup",
          en: "Complementary: reason explores knowledge while revelation guides truth & purpose",
        },
      },
      {
        id: "c",
        text: {
          bm: "Umat Islam dilarang berfikir secara kritis menggunakan akal",
          en: "Muslims are forbidden from thinking critically using reason",
        },
      },
    ],
    correctId: "b",
    insight: {
      bm: "Pemisahan agama daripada sains lahir daripada trauma sejarah Barat terhadap gereja. Dalam Islam, Integrasi Naqli & Aqli menyuburkan sains sambil menjaga kompas moral manusia.",
      en: "Secularising knowledge stemmed from Western historical trauma with the church. In Islam, Naqli–Aqli integration fuels scientific inquiry while preserving a moral compass.",
    },
    sourceBadge: {
      bm: "Temu Bual Pakar FPQS USIM · Poster Kumpulan 6",
      en: "FPQS USIM Interview · Group 6 Poster",
    },
  },
  {
    id: "q6",
    pillar: "modern",
    featuredInQuick: false,
    prompt: {
      bm: "Jika Gen Z menganggap budaya tempatan, adab, dan agama sebagai ‘ketinggalan zaman’ berbanding acuan Barat, fenomena ini digelar apa oleh Syed Hussein Alatas?",
      en: "When Gen Z dismisses local heritage, adab, and religion as ‘outdated’ compared to Western moulds, what concept by Syed Hussein Alatas describes this?",
    },
    options: [
      {
        id: "a",
        text: {
          bm: "The Captive Mind (Minda Tertawan / Kolonialisasi Minda)",
          en: "The Captive Mind (Mental Colonisation)",
        },
      },
      {
        id: "b",
        text: {
          bm: "Evolusi Budaya Semula Jadi",
          en: "Natural Cultural Evolution",
        },
      },
      {
        id: "c",
        text: {
          bm: "Transformasi Ekonomi Digital",
          en: "Digital Economy Transformation",
        },
      },
    ],
    correctId: "a",
    insight: {
      bm: "Walaupun penjajahan fizikal telah tamat, ‘Minda Tertawan’ berlaku apabila kita hilang keupayaan menilai realiti melalui kearifan Nusantara dan syariat sendiri. Solusinya: penyahjajahan minda secara kritis.",
      en: "Even after physical colonisation ended, ‘The Captive Mind’ persists when we lose confidence in our own Nusantara wisdom and principles. The remedy is critical mental decolonisation.",
    },
    sourceBadge: {
      bm: "Syed Hussein Alatas · Temu Bual FPQS USIM",
      en: "Syed Hussein Alatas · FPQS USIM Interview",
    },
  },
  {
    id: "q7",
    pillar: "factcheck",
    featuredInQuick: true,
    snippet: {
      platform: "X",
      handle: "@tafsir.bebas",
      metric: "9.1K likes",
      quote: {
        bm: "“Al-Quran sebut ‘diri yang satu’ tanpa jantina—jadi hubungan sejenis sebenarnya dibenarkan! Ulama silam je tersilap.”",
        en: "“The Quran says ‘a single soul’ without specifying gender—so same-sex unions are fine! Classical scholars just got it wrong.”",
      },
    },
    prompt: {
      bm: "Menurut kajian Dr. Ahmad Sanusi Azmi (2020), apakah kepincangan utama penafsiran semula liberal seperti ini?",
      en: "According to Dr. Ahmad Sanusi Azmi (2020), what is the core flaw in liberal reinterpretations like this?",
    },
    options: [
      {
        id: "a",
        text: {
          bm: "Tafsiran selektif di luar konteks keseluruhan ayat serta mengabaikan bahasa Arab, Ulum al-Quran & hadis",
          en: "Cherry-picking verses out of full context while ignoring Arabic linguistics, Ulum al-Quran & Hadith",
        },
      },
      {
        id: "b",
        text: {
          bm: "Kerana ia ditulis dalam bahasa Inggeris di media sosial",
          en: "Simply because it was posted in English on social media",
        },
      },
      {
        id: "c",
        text: {
          bm: "Kerana ayat al-Quran tidak boleh dibaca oleh golongan muda",
          en: "Because young people aren’t allowed to read the Quran",
        },
      },
    ],
    correctId: "a",
    insight: {
      bm: "Ayat-ayat tersebut (seperti al-Nisa:1 & al-A’raf:189) secara kolektif membicarakan percambahan zuriat dan kehamilan. Menafsir secara longgar tanpa disiplin ilmu mengelirukan masyarakat.",
      en: "Those verses collectively discuss offspring and pregnancy (al-Nisa:1, al-A’raf:189). Pulling phrases out of context without scholarly methodology distorts their actual meaning.",
    },
    sourceBadge: {
      bm: "Dr. Ahmad Sanusi Azmi (JPI, 2020)",
      en: "Dr. Ahmad Sanusi Azmi (JPI, 2020)",
    },
  },
  {
    id: "q8",
    pillar: "factcheck",
    featuredInQuick: true,
    prompt: {
      bm: "98.0% rakyat Malaysia menggunakan internet (DOSM 2024). Bagaimanakah algoritma media sosial secara senyap melemahkan pemikiran kritis Gen Z?",
      en: "98.0% of Malaysians use the internet (DOSM 2024). How does the social media algorithm quietly weaken Gen Z’s critical thinking?",
    },
    options: [
      {
        id: "a",
        text: {
          bm: "Ia hanya memaparkan artikel jurnal akademik yang panjang",
          en: "It only shows long academic journal papers",
        },
      },
      {
        id: "b",
        text: {
          bm: "Ia memerangkap pengguna dalam ‘echo chamber’ (kelompok pemikiran serupa) tanpa sudut pandang berbeza",
          en: "It traps users in an ‘echo chamber’ of identical opinions, hiding balanced perspectives",
        },
      },
      {
        id: "c",
        text: {
          bm: "Ia menyekat semua video pendek daripada muncul di FYP",
          en: "It blocks short-form videos from appearing on FYP",
        },
      },
    ],
    correctId: "b",
    insight: {
      bm: "Apabila FYP hanya mengulang pandangan yang kita suka, kita terasa pendapat itu ‘kebenaran majoriti’. Pemimpin masa depan perlu berani meneliti pelbagai sudut secara rasional.",
      en: "When your feed only mirrors views you already like, biases start feeling like universal truth. Future leaders deliberately seek verified, well-rounded perspectives.",
    },
    sourceBadge: {
      bm: "Berita RTM (UiTM) · DOSM 2024",
      en: "Berita RTM (UiTM) · DOSM 2024",
    },
  },
  {
    id: "q9",
    pillar: "factcheck",
    featuredInQuick: false,
    snippet: {
      platform: "WhatsApp",
      handle: "Group Kawan Kampus",
      metric: "Forwarded many times",
      quote: {
        bm: "“VIRAL SEKARANG!! Sebar cepat sebelum kena padam!! #KebebasanBersuara”",
        en: "“GOING VIRAL!! Forward fast before it gets deleted!! #FreeSpeech”",
      },
    },
    prompt: {
      bm: "Kajian mendapati ramai terperangkap dalam ‘breaking news syndrome’. Apakah prinsip Islam & Perlembagaan Malaysia yang patut diamalkan?",
      en: "Studies show many fall into ‘breaking news syndrome’. What Islamic & Malaysian constitutional principle should guide us?",
    },
    options: [
      {
        id: "a",
        text: {
          bm: "Kebebasan bersuara itu mutlak—sebar dulu, minta maaf kemudian",
          en: "Free speech is absolute—share first, apologise later",
        },
      },
      {
        id: "b",
        text: {
          bm: "Amalkan Tabayyun (Surah al-Hujurat: 6) & semak fakta (cth. Sebenarnya.my) kerana kebebasan bersuara adalah bersyarat",
          en: "Practise Tabayyun (Surah al-Hujurat: 6) & verify facts (e.g. Sebenarnya.my)—free speech is conditional, not absolute",
        },
      },
      {
        id: "c",
        text: {
          bm: "Kongsi sahaja jika berita itu selari dengan pendapat peribadi kita",
          en: "Share it as long as it matches what we already believe",
        },
      },
    ],
    correctId: "b",
    insight: {
      bm: "Perkara 10 Perlembagaan Persekutuan memberi kebebasan bersuara bersyarat, dan Islam mewajibkan Tabayyun agar kita tidak menyebarkan fitnah serta mewujudkan ekosistem ‘kesolehan digital’.",
      en: "Article 10 of Malaysia’s Federal Constitution grants conditional free speech, and Islam mandates Tabayyun so we avoid spreading harm and cultivate ‘digital righteousness’.",
    },
    sourceBadge: {
      bm: "Jurnal Usuluddin UM (2022) · al-Hujurat: 6",
      en: "Jurnal Usuluddin UM (2022) · al-Hujurat: 6",
    },
  },
  {
    id: "q10",
    pillar: "fortress",
    featuredInQuick: false,
    snippet: {
      platform: "Blog",
      handle: "Anonim · Forum Internet",
      metric: "400+ komen",
      quote: {
        bm: "“Tak perlu hadis! Ikut logik aku, ‘solat’ tu maksudnya komitmen baik je, ‘haji’ tu penyelidikan & pembangunan.”",
        en: "“Forget Hadith! By my logic, ‘solat’ just means good commitment, and ‘hajj’ just means research & development.”",
      },
    },
    prompt: {
      bm: "Mengapakah kajian Dr. Ahmad Sanusi Azmi et al. (JAKIM) memberi amaran tentang gelombang kedua anti-hadis di internet ini?",
      en: "Why did Dr. Ahmad Sanusi Azmi et al. (JAKIM) warn youth about this 2nd-wave online anti-hadith movement?",
    },
    options: [
      {
        id: "a",
        text: {
          bm: "Meletakkan akal tanpa batasan wahyu & menolak hadis boleh menghakis teras ibadat hingga membawa penolakan agama",
          en: "Placing unguided human logic above revelation & Hadith erodes core worship and leads toward rejecting religion",
        },
      },
      {
        id: "b",
        text: {
          bm: "Kerana blog internet terlalu perlahan untuk dimuat turun",
          en: "Because internet blogs load too slowly",
        },
      },
      {
        id: "c",
        text: {
          bm: "Kerana ia menyuruh umat Islam belajar bahasa Arab",
          en: "Because it encourages Muslims to study Arabic",
        },
      },
    ],
    correctId: "a",
    insight: {
      bm: "Gelombang ini berselindung di sebalik nama samaran di internet dan mentafsir al-Quran mengikut logik semata-mata tanpa disiplin ilmu—sehingga menolak solat, puasa, dan haji yang sebenar.",
      en: "Operating behind anonymous online handles, this wave reinterprets scripture purely through personal logic without Hadith or Arabic mastery—stripping away core Islamic pillars.",
    },
    sourceBadge: {
      bm: "Dr. Ahmad Sanusi Azmi et al. (JAKIM, 2011)",
      en: "Dr. Ahmad Sanusi Azmi et al. (JAKIM, 2011)",
    },
  },
  {
    id: "q11",
    pillar: "fortress",
    featuredInQuick: true,
    prompt: {
      bm: "Kawan baik anda mula terpengaruh dengan gaya hidup liberal melampau kerana kesunyian & tekanan keluarga. Apakah pendekatan bimbingan terbaik?",
      en: "A close friend starts drifting into extreme liberal lifestyles due to loneliness and family stress. What is the best way to guide them?",
    },
    options: [
      {
        id: "a",
        text: {
          bm: "Perli dan kecam mereka secara terbuka di ruangan komen supaya cepat sedar",
          en: "Publicly shame and lecture them in the comments so they wake up fast",
        },
      },
      {
        id: "b",
        text: {
          bm: "Tegas dalam prinsip, lembut dalam pendekatan—dengar, fahami punca emosi, dan bimbing berhikmah",
          en: "Firm in principle, gentle in approach—listen, understand their emotional struggle, and guide with empathy",
        },
      },
      {
        id: "c",
        text: {
          bm: "Biarkan sahaja dengan sikap ‘kubur masing-masing’ tanpa peduli",
          en: "Ignore them completely with a ‘not my problem’ attitude",
        },
      },
    ],
    correctId: "b",
    insight: {
      bm: "Matlamat amar makruf nahi mungkar bukan sekadar membuktikan orang lain salah, tetapi membantu mereka kembali mengenali kebenaran melalui kepercayaan, empati, dan akhlak mulia.",
      en: "The goal of advising with wisdom isn’t just proving someone wrong—it’s building trust and helping them rediscover truth through compassion and character.",
    },
    sourceBadge: {
      bm: "Temu Bual Pakar FPQS USIM · HR Muslim",
      en: "FPQS USIM Interview · Sahih Muslim",
    },
  },
  {
    id: "q12",
    pillar: "fortress",
    featuredInQuick: false,
    prompt: {
      bm: "Dalam ‘Era Pascanormal’ yang sarat kerumitan, percanggahan & kekacauan (3C), apakah benteng diri paling ampuh untuk Gen Z?",
      en: "In our ‘Postnormal Era’ of Complexity, Contradictions & Chaos (3C), what is Gen Z’s strongest personal shield?",
    },
    options: [
      {
        id: "a",
        text: {
          bm: "Mengikut sahaja arus majoriti supaya tidak dianggap ketinggalan",
          en: "Just follow whatever is trending so you don’t feel left out",
        },
      },
      {
        id: "b",
        text: {
          bm: "Memadam semua media sosial dan berhenti menggunakan teknologi",
          en: "Delete all social media and abandon modern technology",
        },
      },
      {
        id: "c",
        text: {
          bm: "Suburkan ingin tahu intelektual, berpegang teguh pada al-Quran & Sunnah, dan berani berdiri atas kebenaran",
          en: "Nurture intellectual curiosity, anchor to al-Quran & Sunnah, and have the courage to stand for truth",
        },
      },
    ],
    correctId: "c",
    insight: {
      bm: "Teknologi membantu mencari maklumat, tetapi ilmu dan wahyu menentukan kebenaran. Jangan jadi generasi yang celik teknologi tetapi tandus ilmu dan hilang jati diri.",
      en: "Technology brings information, yet knowledge and revelation guide truth. Don’t become a generation that is tech-savvy yet spiritually empty and rootless.",
    },
    sourceBadge: {
      bm: "Pesanan Penutup Pakar FPQS USIM",
      en: "FPQS USIM Closing Message",
    },
  },
];

export const PERSONAS: PersonaProfile[] = [
  {
    id: "nakhoda",
    minPercent: 85,
    title: { bm: "Nakhoda Berkompas", en: "Anchored Navigator" },
    subtitle: {
      bm: "Celik Teknologi · Teguh Jati Diri",
      en: "Tech-Savvy · Deeply Rooted",
    },
    description: {
      bm: "Syabas! Anda memiliki radar kritikal yang tajam terhadap naratif halus media sosial, mampu membezakan kemajuan sihat daripada liberalisme melampau, serta menyepadukan akal dan wahyu dengan matang.",
      en: "Brilliant! You have a sharp critical radar for subtle social media narratives, clearly distinguish healthy modernity from extreme liberalism, and balance reason with revelation.",
    },
    tip: {
      bm: "Gunakan kelebihan anda untuk menjadi suara positif dan pembimbing berhikmah kepada rakan sebaya di alam maya.",
      en: "Use your clarity to be a constructive, empathetic voice guiding peers in digital spaces.",
    },
    accentColor: "#E8B954",
  },
  {
    id: "penapis",
    minPercent: 65,
    title: { bm: "Penapis Kritikal", en: "Critical Filter" },
    subtitle: {
      bm: "Peka Arus · Sedang Memperkasa Benteng",
      en: "Alert to Currents · Strengthening Shield",
    },
    description: {
      bm: "Prestasi mantap! Anda sudah peka dengan helah algoritma dan tafsiran selektif di media sosial. Sedikit lagi pendalaman ilmu dan tabayyun akan menjadikan kompas digital anda kebal arus.",
      en: "Strong showing! You already spot algorithmic traps and selective narratives online. Deepening your tabayyun and scholarly grounding will make your compass unshakeable.",
    },
    tip: {
      bm: "Biasakan semak konteks penuh setiap hantaran agama atau hak asasi sebelum menekan butang ‘like’ atau ‘share’.",
      en: "Make it a habit to verify full context behind viral religious or rights claims before liking or sharing.",
    },
    accentColor: "#38D3B8",
  },
  {
    id: "peneroka",
    minPercent: 40,
    title: { bm: "Peneroka Wasatiyyah", en: "Balanced Explorer" },
    subtitle: {
      bm: "Terbuka Belajar · Perlu Tajamkan Neraca",
      en: "Curious Mind · Calibrating Compass",
    },
    description: {
      bm: "Anda mempunyai semangat ingin tahu yang baik! Namun sebahagian naratif ‘kebebasan mutlak’ dan gaya santai influencer masih boleh mengelirukan jika tidak ditapis dengan neraca Syarak.",
      en: "You have healthy curiosity! However, slick ‘absolute freedom’ narratives and casual influencer vibes can still blur the lines without a clear Syarak compass.",
    },
    tip: {
      bm: "Sertai wacana ilmu, dengar podcast membina minda, dan jadikan al-Quran serta Sunnah sebagai rujukan utama.",
      en: "Engage with credible podcasts, campus intellectual forums, and anchor your curiosity in al-Quran & Sunnah.",
    },
    accentColor: "#60A5FA",
  },
  {
    id: "pengembara",
    minPercent: 0,
    title: { bm: "Pengembara Arus Digital", en: "Digital Drift Traveller" },
    subtitle: {
      bm: "Awas Perangkap Algoritma · Masa Untuk Kalibrasi!",
      en: "Watch the Algorithm · Time to Recalibrate!",
    },
    description: {
      bm: "Terima kasih kerana mencuba! Dunia digital sememangnya licik membungkus idea liberal dengan emosi dan trend. Berita baiknya—dengan ilmu, tabayyun, dan kawan yang baik, kompas anda boleh dilaras semula hari ini.",
      en: "Thanks for jumping in! Social feeds are brilliantly designed to wrap liberal narratives in emotion and trends. The good news—with knowledge, tabayyun, and good company, recalibrating starts today.",
    },
    tip: {
      bm: "Ingat pesan pakar FPQS USIM: Populariti & likes bukan neraca kebenaran—beranilah bertanya dan menyemak sumber sahih.",
      en: "Remember the FPQS USIM takeaway: likes and popularity never define truth—dare to question and verify authentic sources.",
    },
    accentColor: "#F4A261",
  },
];

export const GROUP_MEMBERS = [
  { name: "Muhammad Syafiq bin Sukemi", id: "1231705" },
  { name: "Anas Nu'man bin Mohd Azman", id: "1231702" },
  { name: "Yassir bin Yusrin Zakri", id: "1231687" },
  { name: "Muhammad Syakir Allif bin Khairuddin", id: "1231704" },
  { name: "Muhammad Fahmi Zaki bin Mohd Khazari", id: "1231709" },
  { name: "Zaid bin Mohamad", id: "1231675" },
  { name: "Ibrahim Khalilullah bin Zahari", id: "1233411" },
  { name: "Muhammad Arash bin Kamarulsham", id: "1233410" },
  { name: "Muhammad Arif Iskandar bin Rosli", id: "1233233" },
];

export const REFERENCES_LIST = [
  {
    title: "Temu Bual Pakar: Dr. Juliyana & Dr. Ahmad Sanusi Azmi (FPQS USIM)",
    note: {
      bm: "9 persoalan teras wacana liberalisme, nilai moden vs tradisional & benteng Gen Z.",
      en: "9 core expert Q&As on liberalism discourse, modern vs. traditional values & Gen Z resilience.",
    },
  },
  {
    title: "Dr. Ahmad Sanusi Azmi (2020) — Jurnal Peradaban Islam, Vol. 1 No. 1",
    note: {
      bm: "Ancaman Pemikiran Liberal Terhadap Pembangunan Peradaban Islam di Malaysia: Analisis Penafsiran al-Quran.",
      en: "Threat of Liberal Thought on Islamic Civilisation in Malaysia: Analysis of Quranic Reinterpretations.",
    },
  },
  {
    title: "Ahmad Sanusi Azmi, Mohd Yusuf Ismail & Zulhilmi Mohamed Nor (2011) — JAKIM",
    note: {
      bm: "Gerakan Anti Hadith Moden: Kajian Terhadap Penyebaran Pemikiran Melalui Internet.",
      en: "Modern Anti-Hadith Movement: Study on Dissemination of Ideas via the Internet.",
    },
  },
  {
    title: "Syed Mohammad Hilmi, Mohd Anuar Mamat (FPQS USIM) et al. (2022) — Jurnal Usuluddin UM",
    note: {
      bm: "Penggunaan Media Sosial Baharu: Isu-Isu dan Panduan Perspektif Islam (Kesolehan Digital & Tabayyun).",
      en: "New Social Media Usage: Issues and Islamic Guidelines (Digital Righteousness & Tabayyun).",
    },
  },
  {
    title: "Basmin Maarof (Julai 2025) — Pertubuhan IKRAM Malaysia",
    note: {
      bm: "Pempengaruh Media Sosial: Antara Pengaruh dan Amanah.",
      en: "Social Media Influencers: Between Influence and Trust (Amanah).",
    },
  },
  {
    title: "Muhammad Hafizi Zamri & Aida Nur Mohd Kodri — Berita RTM (UiTM)",
    note: {
      bm: "Generasi Z: Pemimpin Masa Depan atau Pengikut Media Sosial? (Statistik DOSM 2024: 98.0%).",
      en: "Gen Z: Future Leaders or Social Media Followers? (DOSM 2024: 98.0% internet usage).",
    },
  },
];

export const UI_COPY = {
  brand: { bm: "KOMPAS GEN Z", en: "GEN Z COMPASS" },
  courseTag: {
    bm: "Islam & Isu Semasa · FPQS USIM",
    en: "Islam & Current Issues · FPQS USIM",
  },
  heroBadge: {
    bm: "98.0% rakyat Malaysia dalam talian · Uji kompas anda",
    en: "98.0% of Malaysians online · Test your compass",
  },
  heroTitleA: {
    bm: "Scroll Tanpa Sedar,",
    en: "Scrolling Blind,",
  },
  heroTitleB: {
    bm: "atau Teguh Berkompas?",
    en: "or Anchored in Purpose?",
  },
  heroSubtitle: {
    bm: "Pengaruh pempengaruh media sosial, wacana liberalisme & pertembungan nilai moden vs. tradisional dalam kalangan Generasi Z di Malaysia.",
    en: "Social media influencers, liberalism discourse & the clash between modern and traditional values among Malaysia’s Generation Z.",
  },
  quickModeTitle: { bm: "Mod Pantas Booth", en: "Quick Booth Mode" },
  quickModeMeta: { bm: "7 Soalan · ~1 Minit", en: "7 Questions · ~1 Min" },
  quickModeDesc: {
    bm: "Ringkas & interaktif untuk pengunjung lalu-lalang.",
    en: "Fast, punchy & ideal for walking-by visitors.",
  },
  fullModeTitle: { bm: "Cabaran Penuh", en: "Full Challenge" },
  fullModeMeta: { bm: "12 Soalan · ~2 Minit", en: "12 Questions · ~2 Min" },
  fullModeDesc: {
    bm: "Terokai semua 12 senario & kajian kes FPQS USIM.",
    en: "Explore all 12 scenarios & FPQS USIM case studies.",
  },
  startCta: { bm: "Mula Sekarang", en: "Start Now" },
  questionOf: { bm: "Soalan", en: "Question" },
  streak: { bm: "Rentetan", en: "Streak" },
  correctBadge: { bm: "Tepat! Kompas Seimbang", en: "Spot On! Compass Aligned" },
  wrongBadge: { bm: "Hampir! Semak Neraca", en: "Close! Recalibrate Compass" },
  insightTitle: { bm: "Kad Hikmah", en: "Wisdom Card" },
  nextQuestion: { bm: "Soalan Seterusnya", en: "Next Question" },
  seeResult: { bm: "Lihat Profil Kompas Saya", en: "Reveal My Compass Profile" },
  resultEyebrow: { bm: "Profil Kompas Digital Anda", en: "Your Digital Compass Profile" },
  scoreLabel: { bm: "Skor Akhir", en: "Final Score" },
  pillarBreakdown: { bm: "Pecahan 4 Paksi", en: "4-Pillar Breakdown" },
  actionTipLabel: { bm: "Langkah Seterusnya", en: "Your Next Step" },
  posterQuote: {
    bm: "“Manfaatkan kemajuan zaman dan ruang digital dengan ilmu serta rahmat. Namun, teguhkan pegangan agama dan adab agar langkah moden tidak menghilangkan jati diri.”",
    en: "“Harness modern progress and digital spaces with knowledge and compassion. Yet anchor your faith and adab so modern steps never erase your identity.”",
  },
  playAgain: { bm: "Pengunjung Seterusnya / Main Semula", en: "Next Visitor / Play Again" },
  tryFull: { bm: "Cuba Cabaran 12 Soalan", en: "Try 12-Question Challenge" },
  copyResult: { bm: "Kongsi Skor", en: "Copy Score" },
  copied: { bm: "Disalin!", en: "Copied!" },
  qrButton: { bm: "QR Booth", en: "Booth QR" },
  qrTitle: { bm: "Imbas & Main di Telefon Anda", en: "Scan & Play on Your Phone" },
  qrDesc: {
    bm: "Halakan kamera telefon ke kod QR ini untuk membuka kuiz interaktif Kompas Gen Z secara langsung.",
    en: "Point your phone camera at this QR code to launch the Gen Z Compass interactive quiz right away.",
  },
  creditsButton: { bm: "Kumpulan 6 & Sumber", en: "Group 6 & Sources" },
  creditsTitle: { bm: "Ahli Kumpulan 6 & Rujukan Pakar", en: "Group 6 & Expert References" },
  creditsExperts: {
    bm: "Rujukan Utama: Dr. Juliyana & Dr. Ahmad Sanusi Azmi (FPQS USIM)",
    en: "Primary References: Dr. Juliyana & Dr. Ahmad Sanusi Azmi (FPQS USIM)",
  },
  footerCredit: {
    bm: "Ahli Kumpulan 6 · FPQS USIM · Berasaskan rujukan Dr. Juliyana & Dr. Ahmad Sanusi Azmi",
    en: "Group 6 · FPQS USIM · Grounded in references by Dr. Juliyana & Dr. Ahmad Sanusi Azmi",
  },
  hint3d: {
    bm: "Gerakkan kursor / sentuh skrin untuk memutar Kompas 3D",
    en: "Move cursor / touch screen to tilt the 3D Compass",
  },
};

export function getPersona(score: number, total: number): PersonaProfile {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  return (
    PERSONAS.find((p) => pct >= p.minPercent) ?? PERSONAS[PERSONAS.length - 1]
  );
}
