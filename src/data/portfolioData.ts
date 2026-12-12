export type TechId =
  | 'python'
  | 'colab'
  | 'vscode'
  | 'scratch'
  | 'tinkercad'
  | 'programiz';

export interface TechSkill {
  id: TechId;
  name: string;
  subtitle: string;
  description: string;
  codeSample: string;
  focusArea: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  year: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  stack: string;
  year: string;
  summary: string;
  highlights: string[];
  codePreview: string;
}

export interface GenieWorldPreset {
  id: string;
  title: string;
  category: string;
  prompt: string;
  steeringHints: string[];
}

export const HERO_PORTRAIT_URL =
  '/src/assets/images/hero_abdulboriy_portrait_1797094461080.jpg';

export const TECH_SKILLS: TechSkill[] = [
  {
    id: 'python',
    name: 'Python',
    subtitle: 'Dasturlash tili',
    focusArea: 'Algoritmlar & Backend mantiq',
    description:
      "Olimpiada masalalari, ma'lumotlar tuzilmasi va avtomatlashtirish skriptlarini yozishda asosiy dasturlash tilim.",
    codeSample: `def binary_search(arr: list[int], target: int) -> int:\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if arr[mid] == target:\n            return mid\n        lo, hi = (mid + 1, hi) if arr[mid] < target else (lo, mid - 1)\n    return -1`,
  },
  {
    id: 'colab',
    name: 'Google Colab',
    subtitle: 'Data & Kodlash',
    focusArea: 'Tahlil & Eksperimentlar',
    description:
      "Bulut muhitida Python daftarchalari orqali grafiklarni vizuallashtirish, algoritmlarni sinash va ma'lumotlarni tahlil qilish.",
    codeSample: `import numpy as np\nscores = np.array([92, 96, 98, 100])\nprint(f"O'rtacha natija: {scores.mean():.1f}%")`,
  },
  {
    id: 'vscode',
    name: 'VS Code',
    subtitle: 'Kod muharriri',
    focusArea: 'Loyiha arxitekturasi & Git',
    description:
      "Kengaytmalar, terminal va debugging vositalari yordamida tezkor hamda toza kod yozish uchun kundalik ish muhitim.",
    codeSample: `{\n  "editor.formatOnSave": true,\n  "python.analysis.typeCheckingMode": "strict"\n}`,
  },
  {
    id: 'scratch',
    name: 'Scratch',
    subtitle: 'Vizual dasturlash',
    focusArea: "O'yin mexanikasi & Mantiq",
    description:
      "Dasturlash olamiga ilk qadamim: interaktiv o'yinlar, animatsiyalar va algoritmik fikrlashni vizual bloklar orqali qurish.",
    codeSample: `// Sikl va shartli mantiq\nTakrorla (cheksiz):\n  Agar <teginish [Chegara]?> bo'lsa:\n    Yo'nalishni_bur(180)\n  Oldinga_yur(10)`,
  },
  {
    id: 'tinkercad',
    name: 'Tinkercad',
    subtitle: '3D & Elektronika',
    focusArea: 'Arduino sxemalari & 3D modellar',
    description:
      "Virtual mikrokontroller sxemalarini yig'ish, sensorlar mantiqini tekshirish va 3D muhandislik prototiplarini loyihalash.",
    codeSample: `void setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(LED_BUILTIN, HIGH);\n  delay(400);\n}`,
  },
  {
    id: 'programiz',
    name: 'Programiz',
    subtitle: 'Amaliyot & Mashqlar',
    focusArea: 'Sintaksis & Masalalar yechish',
    description:
      "Muntazam mashqlar, rekursiya, saralash algoritmlari va mantiqiy testlar orqali bilimlarni mustahkamlash platformasi.",
    codeSample: `def fibonacci(n: int) -> list[int]:\n    seq = [0, 1]\n    for _ in range(2, n):\n        seq.append(seq[-1] + seq[-2])\n    return seq[:n]`,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'it-contest',
    title: "IT Tanlovi G'olibi",
    event: 'Yoshlar IT Innovatsiya Tanlovi',
    year: '2025',
    location: 'Toshkent',
    description:
      "Algoritmik muammolarni tezkor yechish va amaliy dasturiy prototip taqdimoti bosqichlarida eng yuqori ball to'plab, 1-o'rin hamda bosh kubokni qo'lga kiritdim.",
    image: '/src/assets/images/achievement_it_contest_1797094460295.jpg',
    imageAlt:
      "Saidaxmedov Abdulboriy IT tanlovi sahnasida oltin kubok va g'oliblik sertifikatini qabul qilmoqda",
  },
  {
    id: 'republic-olympiad',
    title: 'Olimpiada & Sertifikatlar',
    event: 'Informatika va Axborot Texnologiyalari',
    year: '2025',
    location: "O'zbekiston",
    description:
      "Respublika miqyosidagi informatika olimpiadasida murakkab grafik va dinamik dasturlash masalalarini muvaffaqiyatli yechib, faxrli sovrindorlar qatoridan joy oldim.",
    image: '/src/assets/images/achievement_republic_olympiad_1797094461553.jpg',
    imageAlt:
      "Respublika Informatika Olimpiadasi ramkali diplomi, oltin va kumush medallar stol ustida",
  },
  {
    id: 'stem-hackathon',
    title: 'Musobaqa Yutuqlari',
    event: 'Respublika STEM & Dasturlash Musobaqasi',
    year: '2024',
    location: 'Toshkent IT Park',
    description:
      "Jamoamiz bilan 48 soat ichida aqlli sensorlar va Python tahlil moduliga asoslangan ekologik monitoring loyihasini yaratib, hakamlar hay'atining maxsus innovatsiya mukofotiga sazovor bo'ldik.",
    image: '/src/assets/images/achievement_stem_hackathon_1797094461106.jpg',
    imageAlt:
      "Yosh dasturchilar jamoasi musobaqada noutbuklarda ishlamoqda va innovatsiya mukofoti",
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'algo-visualizer',
    title: 'Algoritm Yo‘lboshchi',
    stack: 'Python · Google Colab',
    year: '2025',
    summary:
      "Saralash va graf qidiruv algoritmlarining (BFS, DFS, Dijkstra) qadam-baqadam ishlashini o'quvchilar uchun interaktiv tarzda ko'rsatadigan o'quv moduli.",
    highlights: ['O(V + E) graf tahlili', 'Interaktiv qadam nazorati'],
    codePreview: `from collections import deque\n\ndef bfs_shortest_path(graph, start, goal):\n    queue = deque([(start, [start])])\n    visited = {start}\n    while queue:\n        node, path = queue.popleft()\n        if node == goal:\n            return path\n        for nxt in graph.get(node, []):\n            if nxt not in visited:\n                visited.add(nxt)\n                queue.append((nxt, path + [nxt]))\n    return []`,
  },
  {
    id: 'smart-greenhouse',
    title: 'Aqlli Issiqxona Prototipi',
    stack: 'Tinkercad · C++ / Arduino',
    year: '2024',
    summary:
      "Harorat va tuproq namligini o'lchab, suv nasosi hamda shamollatish tizimini avtomatik boshqaruvchi virtual muhandislik sxemasi.",
    highlights: ['Avtomatik namlik nazorati', 'Kam energiya sarfi'],
    codePreview: `const int MOISTURE_PIN = A0;\nconst int PUMP_PIN = 7;\n\nvoid loop() {\n  int moisture = analogRead(MOISTURE_PIN);\n  digitalWrite(PUMP_PIN, moisture < 420 ? HIGH : LOW);\n  delay(1000);\n}`,
  },
  {
    id: 'math-arcade',
    title: 'Mantiqiy Labirint O‘yini',
    stack: 'Scratch · Algoritmik mantiq',
    year: '2024',
    summary:
      "O'quvchilar uchun matematik jumboqlar va bosqichma-bosqich murakkablashuvchi labirint darajalaridan iborat ta'limiy o'yin.",
    highlights: ['6 ta mantiqiy daraja', 'Tezkor ball hisoblagich'],
    codePreview: `// Bosqich holati va ball tizimi\nball += to_gri_javob ? 15 : 0;\ndaraja = min(6, ball // 45 + 1);`,
  },
];

export const GENIE_WORLD_PRESETS: GenieWorldPreset[] = [
  {
    id: 'tashkent-campus',
    title: 'Kelajak IT Shaharchasi',
    category: 'Arxitektura · Parvoz',
    prompt:
      'Continuous first-person FPV drone glide forward over a sunlit futuristic Tashkent tech campus with glass domes, turquoise solar canals, clean stone walkways, and crisp wind rush Foley audio, no camera cuts.',
    steeringHints: [
      'Quyosh botishi oltin nurlariga burilish',
      'Shisha gumbaz ichiga uchib kirish',
      'Keng maydon bo‘ylab balandroq ko‘tarilish',
    ],
  },
  {
    id: 'exoplanet-rover',
    title: 'Kiber-Kanyon Tadqiqoti',
    category: 'Kosmos · Rover',
    prompt:
      'Continuous first-person cockpit view driving a six-wheeled autonomous rover forward across basalt ridges inside a bioluminescent cyan cavern, crunching gravel wheel traction Foley, steady forward propulsion.',
    steeringHints: [
      'Yorqin kristall g‘or ichiga burilish',
      'Tik qoya yo‘lagidan pastga tushish',
      'G‘or chiqishidagi yulduzli osmon sari yurish',
    ],
  },
  {
    id: 'mountain-hydrofoil',
    title: 'Tog‘ Ko‘li Ekspeditsiyasi',
    category: 'Tabiat · Tezlik',
    prompt:
      'Continuous first-person POV riding an electric hydrofoil craft skimming rapidly forward over crystal-clear alpine mountain lake water at dawn, crisp water splash and hull spray Foley, pine cliffs ahead.',
    steeringHints: [
      'Sharshara yaqiniga burilish',
      'Tumanli tog‘ darasi bo‘ylab tezlashish',
      'Yog‘och sohil prichaliga yaqinlashish',
    ],
  },
];

export const CONTACT_CARDS = [
  {
    id: 'telegram',
    label: 'Telegram',
    value: '@abu_07ge',
    href: 'https://t.me/abu_07ge',
    actionLabel: 'Xabar yozish',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@saidaxmedovabdulbotiy',
    href: 'https://instagram.com/saidaxmedovabdulbotiy',
    actionLabel: "Profilni ko'rish",
  },
  {
    id: 'phone',
    label: 'Telefon',
    value: '+998 94 178 02 92',
    href: 'tel:+998941780292',
    actionLabel: "Qo'ng'iroq qilish",
  },
];
