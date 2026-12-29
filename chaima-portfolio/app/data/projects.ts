export type MediaItem = {
  type: "image" | "video" | "youtube";
  src: string;
  thumbnail?: string;
  alt: string;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  context: string;
  objectives: string[];
  technologies: string[];
  results: string[];
  github?: string;
  cover: string;
  coverAlt: string;
  media: MediaItem[];
};

export type Experience = {
  slug: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  technologies: string[];
  accent: string;
  github?: string;
  /** Lien vers le document (Google Drive, etc.) */
  document?: string;
};

export const projects: Project[] = [
  {
    slug: "smartagro",
    title: "SmartAgro",
    shortDescription:
      "Solution d'agriculture intelligente combinant microcontrôleurs STM32, ESP32 et intelligence artificielle embarquée pour surveiller et optimiser les cultures.",
    longDescription:
      "SmartAgro est une plateforme d'agriculture intelligente conçue pour aider à la surveillance des conditions agricoles et à la prise de décision. Le système collecte des données terrain, les traite localement et permet une supervision connectée pour améliorer l'efficacité et la réactivité.",
    context:
      "Projet orienté IoT et Edge AI visant à répondre aux besoins de suivi agricole grâce à une architecture embarquée distribuée.",
    objectives: [
      "Collecter des données environnementales et agricoles en temps réel.",
      "Exploiter une architecture multi-cartes (STM32H7, STM32F4, ESP32).",
      "Intégrer des mécanismes d'aide à la décision basés sur l'Edge AI.",
      "Proposer une base de supervision claire pour l'utilisateur.",
    ],
    technologies: ["STM32H7", "STM32F4", "ESP32", "Edge AI", "C/C++", "IoT", "Capteurs"],
    results: [
      "Prototype fonctionnel de surveillance agricole connectée.",
      "Chaîne de collecte et de traitement embarqué des données.",
      "Architecture modulaire prête pour des extensions terrain.",
    ],
    github: "https://github.com/chaimaGhouili/SmartAgro",
    cover: "/images/placeholders/smartagro-cover.png",
    coverAlt: "Aperçu du projet SmartAgro",
    media: [
      { type: "image", src: "/images/placeholders/smartagro-cover.png", alt: "Prototype SmartAgro", caption: "Emplacement pour photo du prototype (à remplacer)." },
      { type: "image", src: "/images/placeholders/electronics.png", alt: "Carte électronique SmartAgro", caption: "Emplacement pour photo de la carte/PCB." },
      { type: "image", src: "/images/placeholders/architecture.png", alt: "Architecture SmartAgro", caption: "Emplacement pour schéma d'architecture." },
      { type: "video", src: "/videos/smartagro-demo.mp4", thumbnail: "/images/placeholders/video-demo.png", alt: "Démonstration SmartAgro", caption: "Ajoutez votre vidéo MP4 dans public/videos/." },
    ],
  },
  {
    slug: "detection-gaz",
    title: "Système intelligent de détection de gaz",
    shortDescription:
      "Système embarqué temps réel basé sur ESP32 et FreeRTOS pour détecter les fuites de gaz et déclencher des alertes fiables.",
    longDescription:
      "Ce projet met en œuvre un système de détection de gaz conçu pour la sécurité. Il s'appuie sur l'ESP32 et FreeRTOS afin de gérer les acquisitions, le traitement et les alertes de manière réactive et structurée.",
    context:
      "Projet de systèmes embarqués temps réel axé sur la fiabilité et la sécurité.",
    objectives: [
      "Acquérir les mesures de capteurs de gaz en continu.",
      "Structurer l'application avec des tâches FreeRTOS.",
      "Déclencher des alertes en cas de seuil critique.",
      "Garantir un comportement temps réel stable.",
    ],
    technologies: ["ESP32", "FreeRTOS", "ESP-IDF", "C", "Capteurs de gaz", "Temps réel"],
    results: [
      "Détection réactive des variations de gaz.",
      "Architecture logicielle temps réel claire et modulaire.",
      "Base fiable pour un système d'alerte domestique ou industriel.",
    ],
    github: "https://github.com/chaimaGhouili/Smart_Gas_Safety_System",
    cover: "/images/placeholders/gas-cover.png",
    coverAlt: "Aperçu du système de détection de gaz",
    media: [
      { type: "image", src: "/images/placeholders/gas-cover.png", alt: "Prototype détection de gaz", caption: "Emplacement pour photo du prototype." },
      { type: "image", src: "/images/placeholders/electronics.png", alt: "Montage électronique", caption: "Emplacement pour photo du montage." },
      { type: "video", src: "/videos/detection-gaz-demo.mp4", thumbnail: "/images/placeholders/video-demo.png", alt: "Démonstration détection de gaz", caption: "Ajoutez votre vidéo MP4 dans public/videos/." },
    ],
  },
  {
    slug: "surveillance-ecg-iomt",
    title: "Surveillance ECG IoMT avec IA embarquée",
    shortDescription:
      "Solution IoMT de surveillance ECG utilisant Raspberry Pi 4 et TensorFlow Lite pour l'analyse embarquée et la supervision à distance.",
    longDescription:
      "Ce projet combine IoT médical et intelligence artificielle embarquée pour surveiller des signaux ECG. Les données sont traitées localement avec TensorFlow Lite puis supervisées via une plateforme IoT, permettant un suivi intelligent.",
    context:
      "Projet mêlant santé connectée, Edge AI et supervision IoT.",
    objectives: [
      "Collecter et visualiser des signaux ECG.",
      "Exécuter un modèle d'IA embarqué avec TensorFlow Lite.",
      "Transmettre les informations vers une plateforme de supervision.",
      "Faciliter le suivi à distance.",
    ],
    technologies: ["Raspberry Pi 4", "TensorFlow Lite", "Python", "ThingBoard", "IoMT", "IA embarquée"],
    results: [
      "Chaîne complète d'acquisition, d'analyse et de supervision.",
      "Inférence embarquée sur dispositif à ressources limitées.",
      "Prototype de suivi ECG connecté.",
    ],
    github: "https://github.com/chaimaGhouili/Edge_AI_IoMT_ECG_Monitoring",
    cover: "/images/placeholders/ecg-cover.png",
    coverAlt: "Aperçu du projet de surveillance ECG",
    media: [
      { type: "image", src: "/images/placeholders/ecg-cover.png", alt: "Système ECG", caption: "Emplacement pour photo du dispositif." },
      { type: "image", src: "/images/placeholders/dashboard.png", alt: "Tableau de bord ThingBoard", caption: "Emplacement pour capture du tableau de bord." },
      { type: "video", src: "/videos/ecg-demo.mp4", thumbnail: "/images/placeholders/video-demo.png", alt: "Démonstration ECG IoMT", caption: "Ajoutez votre vidéo de démonstration." },
    ],
  },
  {
    slug: "surveillance-intelligente",
    title: "Systèmes de surveillance intelligents",
    shortDescription:
      "Systèmes de vision par ordinateur sur Raspberry Pi 4 pour la reconnaissance faciale et la détection d'objets en temps réel.",
    longDescription:
      "Ce projet regroupe des solutions de surveillance intelligente basées sur la vision par ordinateur. Il exploite FaceNet, YOLOv8 et OpenCV pour identifier des visages et détecter des objets, avec une exécution sur Raspberry Pi 4.",
    context:
      "Projet d'IA appliquée à la vision embarquée et à la sécurité.",
    objectives: [
      "Détecter et reconnaître des visages de manière fiable.",
      "Identifier des objets en temps réel avec YOLOv8.",
      "Optimiser le traitement pour une exécution embarquée.",
      "Fournir une base de surveillance intelligente.",
    ],
    technologies: ["Raspberry Pi 4", "FaceNet", "YOLOv8", "OpenCV", "Python", "Vision par ordinateur"],
    results: [
      "Pipeline de détection et de reconnaissance fonctionnel.",
      "Démonstrations de vision en temps réel sur cible embarquée.",
      "Approche modulaire pour différents cas d'usage de sécurité.",
    ],
    github: "https://github.com/chaimaGhouili/Edge_AI_Computer_Vision_Engineer",
    cover: "/images/placeholders/vision-cover.png",
    coverAlt: "Aperçu du projet de surveillance intelligente",
    media: [
      { type: "image", src: "/images/placeholders/vision-cover.png", alt: "Détection par caméra", caption: "Emplacement pour capture de la détection." },
      { type: "image", src: "/images/placeholders/ai.png", alt: "Résultat du modèle IA", caption: "Emplacement pour résultat de reconnaissance/détection." },
      { type: "video", src: "/videos/surveillance-demo.mp4", thumbnail: "/images/placeholders/video-demo.png", alt: "Démonstration surveillance intelligente", caption: "Ajoutez une vidéo de démonstration." },
    ],
  },
  {
    slug: "irrigation-intelligente",
    title: "Système d'irrigation intelligent",
    shortDescription:
      "Système d'irrigation connecté basé sur ESP32 et Blynk pour piloter l'arrosage selon les besoins réels.",
    longDescription:
      "Ce projet automatise l'irrigation en s'appuyant sur des capteurs et une carte ESP32. L'utilisateur peut superviser et contrôler le système via Blynk, ce qui permet d'optimiser l'utilisation de l'eau.",
    context:
      "Projet IoT orienté automatisation et optimisation des ressources.",
    objectives: [
      "Mesurer les paramètres utiles à l'irrigation.",
      "Automatiser l'arrosage selon des seuils.",
      "Permettre un contrôle à distance via Blynk.",
      "Réduire le gaspillage d'eau.",
    ],
    technologies: ["ESP32", "Blynk", "IoT", "Capteurs", "C/C++"],
    results: [
      "Pilotage simple et connecté de l'irrigation.",
      "Prototype fonctionnel avec supervision mobile.",
      "Logique d'automatisation adaptable au terrain.",
    ],
    github: "https://github.com/chaimaGhouili/Smart_Irrigation_System",
    cover: "/images/placeholders/irrigation-cover.png",
    coverAlt: "Aperçu du système d'irrigation intelligent",
    media: [
      { type: "image", src: "/images/placeholders/irrigation-cover.png", alt: "Prototype irrigation", caption: "Emplacement pour photo du prototype." },
      { type: "image", src: "/images/placeholders/mobile.png", alt: "Interface Blynk", caption: "Emplacement pour capture de l'application Blynk." },
      { type: "video", src: "/videos/irrigation-demo.mp4", thumbnail: "/images/placeholders/video-demo.png", alt: "Démonstration irrigation", caption: "Ajoutez une vidéo de démonstration." },
    ],
  },
  {
    slug: "remindmecare",
    title: "RemindMeCare",
    shortDescription:
      "Application mobile Flutter pour la gestion des rappels et du suivi, avec stockage local SQLite.",
    longDescription:
      "RemindMeCare est une application mobile pensée pour faciliter les rappels et l'organisation du suivi. Développée avec Flutter et SQLite, elle offre une expérience simple, accessible et utile au quotidien.",
    context:
      "Projet de développement mobile centré sur l'utilité et la simplicité.",
    objectives: [
      "Créer une interface mobile claire et intuitive.",
      "Gérer les rappels et les informations localement.",
      "Assurer une utilisation fluide au quotidien.",
    ],
    technologies: ["Flutter", "Dart", "SQLite", "Mobile"],
    results: [
      "Application mobile fonctionnelle avec persistance locale.",
      "Parcours utilisateur simple pour la gestion des rappels.",
      "Base évolutive pour de nouvelles fonctionnalités de suivi.",
    ],
    github: "https://github.com/chaimaGhouili/RemindMeCare",
    cover: "/images/placeholders/remind-cover.png",
    coverAlt: "Aperçu de l'application RemindMeCare",
    media: [
      { type: "image", src: "/images/placeholders/remind-cover.png", alt: "Écran RemindMeCare", caption: "Emplacement pour capture d'écran de l'application." },
      { type: "image", src: "/images/placeholders/mobile.png", alt: "Interface mobile", caption: "Emplacement pour captures supplémentaires." },
    ],
  },
  {
    slug: "controle-led-interruptions",
    title: "Contrôle des LED et interruptions",
    shortDescription:
      "Projet bas niveau sur STM32 pour maîtriser le contrôle des GPIO et la gestion des interruptions avec HAL, LL et bare-metal.",
    longDescription:
      "Ce projet met l'accent sur les fondamentaux des systèmes embarqués avec STM32. Il explore différentes approches (HAL, LL, bare-metal) pour contrôler des LED et gérer les interruptions de manière précise.",
    context:
      "Projet d'apprentissage et de maîtrise bas niveau sur microcontrôleur STM32.",
    objectives: [
      "Configurer et contrôler des GPIO.",
      "Gérer les interruptions de façon fiable.",
      "Comparer les approches HAL, LL et bare-metal.",
    ],
    technologies: ["STM32", "HAL", "LL", "Bare-metal", "C", "GPIO", "Interruptions"],
    results: [
      "Maîtrise des bases matérielles et logicielles STM32.",
      "Code structuré pour le contrôle temps réel bas niveau.",
      "Compréhension approfondie des interruptions.",
    ],
    github: "https://github.com/chaimaGhouili/LED_Control_and_Interrupts",
    cover: "/images/placeholders/stm32-cover.png",
    coverAlt: "Aperçu du projet STM32 LED et interruptions",
    media: [
      { type: "image", src: "/images/placeholders/stm32-cover.png", alt: "Carte STM32", caption: "Emplacement pour photo du montage STM32." },
      { type: "video", src: "/videos/stm32-led-demo.mp4", thumbnail: "/images/placeholders/video-demo.png", alt: "Démonstration LED STM32", caption: "Ajoutez une vidéo de démonstration." },
    ],
  },
  {
    slug: "pilote-uart-stm32",
    title: "Développement d'un pilote UART",
    shortDescription:
      "Développement d'un pilote UART en C embarqué sur STM32 pour une communication série fiable et maîtrisée.",
    longDescription:
      "Ce projet consiste à développer et comprendre un pilote UART sur STM32. Il couvre la configuration du périphérique USART, l'envoi et la réception de données, et les bonnes pratiques de communication série en embarqué.",
    context:
      "Projet bas niveau orienté communication série et drivers embarqués.",
    objectives: [
      "Configurer l'USART sur STM32.",
      "Implémenter l'émission et la réception de données.",
      "Assurer une communication série fiable.",
    ],
    technologies: ["STM32", "C embarqué", "USART", "UART", "Drivers"],
    results: [
      "Pilote UART fonctionnel et réutilisable.",
      "Bonne compréhension de la communication série bas niveau.",
      "Base utile pour des projets embarqués plus complexes.",
    ],
    // github: (ajoutez le lien du dépôt ici quand il sera disponible)
    cover: "/images/placeholders/uart-cover.png",
    coverAlt: "Aperçu du projet pilote UART",
    media: [
      { type: "image", src: "/images/placeholders/uart-cover.png", alt: "Communication UART STM32", caption: "Emplacement pour photo/capture du montage." },
      { type: "image", src: "/images/placeholders/architecture.png", alt: "Schéma de communication", caption: "Emplacement pour schéma de communication." },
    ],
  },
];

export const experiences: Experience[] = [
  {
    slug: "ilocker-iotrack",
    role: "Projet de fin d'études : IOTrack",
    company: "iLocker",
    period: "6 mois",
    location: "Tunisie",
    description:
      "Conception électronique et PCB d'un système IoT pour chauffe-eau solaires avec détection d'anomalies par IA.",
    highlights: [
      "Conception d'une carte électronique sur KiCad.",
      "Développement embarqué sur ESP32-C6.",
      "Interface utilisateur avec EEZ Studio.",
      "Communication GSM/GPRS et géolocalisation GPS.",
      "Détection d'anomalies par intelligence artificielle.",
    ],
    technologies: ["ESP32-C6", "KiCad", "EEZ Studio", "GSM/GPRS", "GPS", "IA"],
    document: "", // Collez ici le lien Google Drive du document
    accent: "#8B6BD6",
  },
  {
    slug: "sagemcom-qrmanage",
    role: "Stage : QRManage",
    company: "Sagemcom",
    period: "2025",
    location: "Tunisie",
    description:
      "Développement d'un système de gestion de matériel avec suivi par QR codes et authentification sécurisée.",
    highlights: [
      "Développement sur Raspberry Pi 4 avec Yocto.",
      "Backend NestJS et frontend Next.js.",
      "Gestion des données avec Prisma et MongoDB.",
      "Suivi du matériel par QR codes et accès sécurisé.",
    ],
    technologies: ["Raspberry Pi 4", "Yocto", "NestJS", "Next.js", "Prisma", "MongoDB"],
    document: "", // Collez ici le lien Google Drive du document
    github: "https://github.com/chaimaGhouili/QRManage",
    accent: "#3E639F",
  },
  {
    slug: "voltwise-nanobox",
    role: "Stage : NanoBox",
    company: "Voltwise Solutions",
    period: "2025",
    location: "Tunisie",
    description:
      "Amélioration du PCB avec intégration d'un capteur de courant et commande d'un relais via ESP32.",
    highlights: [
      "Amélioration de la conception PCB.",
      "Intégration d'un capteur de courant.",
      "Commande d'un relais via ESP32.",
      "Application mobile Flutter connectée à Firebase.",
    ],
    technologies: ["ESP32", "Flutter", "Firebase", "PCB", "Capteur de courant"],
    document: "", // Collez ici le lien Google Drive du document
    github: "https://github.com/chaimaGhouili/NanoBox",
    accent: "#7558C9",
  },
  {
    slug: "aroteq-tri-automatise",
    role: "Stage : Tri automatisé",
    company: "Aroteq",
    period: "2024",
    location: "Tunisie",
    description:
      "Tri automatisé de cylindres par couleur avec caméra et robot industriel ABB YuMi.",
    highlights: [
      "Détection de couleurs avec Python et OpenCV.",
      "Pilotage du robot ABB YuMi IRB 14000.",
      "Simulation et programmation avec RobotStudio.",
      "Automatisation d'un processus de tri industriel.",
    ],
    technologies: ["RobotStudio", "Python", "OpenCV", "ABB YuMi IRB 14000"],
    document: "", // Collez ici le lien Google Drive du document
    github: "https://github.com/chaimaGhouili/RobotStudio_YuMi-Dual-Arm",
    accent: "#5679B8",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getExperienceBySlug(slug: string): Experience | undefined {
  return experiences.find((e) => e.slug === slug);
}

export const profile = {
  name: "Chaima Ghouili",
  title: "Ingénieure en Systèmes Embarqués & IoT",
  subtitle:
    "Passionnée par l'intelligence artificielle embarquée, les systèmes intelligents, la robotique et le développement temps réel.",
  about: [
    "Spécialisée en systèmes embarqués et IoT, je suis passionnée par la conception de solutions intelligentes associant électronique, programmation, intelligence artificielle et systèmes connectés.",
    "J'aime transformer des idées en prototypes fonctionnels et développer des solutions innovantes allant du matériel électronique aux applications intelligentes.",
  ],
  email: "chaimaghouili691@gmail.com",
  linkedin: "https://www.linkedin.com/in/chaima-ghouili-98b54527a/",
  github: "https://github.com/chaimaGhouili",
  cvPath: "/CV/Chaima-Ghouili-CV.pdf",
  photo: "/images/placeholders/profile-placeholder.png",
};
