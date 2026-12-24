/**
 * Samsung ultrasound portfolio distributed by Ultra Vision.
 *
 * Content is based on publicly available Samsung Healthcare / Samsung Medison
 * product information. Feature availability depends on configuration, software
 * version and local regulatory approval — this disclaimer is rendered on every
 * product page.
 */

export type L10n = { ar: string; en: string };

export type ProductCategory = "womens-health" | "general-imaging" | "point-of-care";

export type Product = {
  slug: string;
  name: string;
  series: "HERA" | "V" | "RS" | "HS" | "HM";
  category: ProductCategory;
  featured?: boolean;
  isNew?: boolean;
  tagline: L10n;
  summary: L10n;
  highlights: { title: L10n; body: L10n }[];
  applications: L10n[];
  technologies: string[];
  /** Official Samsung Healthcare studio PNG stored locally in public/images/products/. */
  image: string;
  /** Official Samsung Healthcare product page URL. */
  officialUrl: string;
  /** Hue shift for the background glow stage. */
  hue: number;
};

export const categories: { id: ProductCategory; label: L10n; description: L10n }[] = [
  {
    id: "womens-health",
    label: { ar: "صحة المرأة", en: "Women's Health" },
    description: {
      ar: "أنظمة مخصّصة للتوليد وأمراض النساء وطب الأم والجنين.",
      en: "Systems dedicated to obstetrics, gynecology and maternal-fetal medicine.",
    },
  },
  {
    id: "general-imaging",
    label: { ar: "التصوير العام والأشعة", en: "General Imaging & Radiology" },
    description: {
      ar: "منصات متعددة التخصصات للأشعة والبطن والأوعية والقلب.",
      en: "Multi-specialty platforms for radiology, abdomen, vascular and cardiac.",
    },
  },
  {
    id: "point-of-care",
    label: { ar: "الرعاية عند سرير المريض", en: "Point of Care" },
    description: {
      ar: "أجهزة محمولة للطوارئ والعناية المركزة والتخدير.",
      en: "Portable systems for emergency, ICU and anesthesia.",
    },
  },
];

export const products: Product[] = [
  {
    slug: "v5",
    name: "Samsung V5",
    series: "V",
    category: "womens-health",
    featured: true,
    isNew: true,
    image: "/images/products/v5.png",
    officialUrl: "https://www.samsunghealthcare.com/en/Product/UltrasoundSystem/WomensHealth/V5ONE",
    hue: 0,
    tagline: {
      ar: "تصوير أسرع وقياسات بثوانٍ مع Live ViewAssist™",
      en: "Faster exams and measurements in seconds with Live ViewAssist™",
    },
    summary: {
      ar: "جهاز V5 من سامسونج يجمع بين جودة صورة Crystal Architecture™ وأدوات الذكاء الاصطناعي التي تتعرّف على المقاطع التشريحية وتحفظ الصور وتُجري القياسات تلقائياً، ليختصر زمن الفحص ويمنح الطبيب ثقة أكبر في التشخيص.",
      en: "The Samsung V5 combines Crystal Architecture™ image quality with AI tools that recognise anatomical planes, save images and take measurements automatically — shortening exam time while increasing diagnostic confidence.",
    },
    highlights: [
      {
        title: { ar: "تصوير أسرع", en: "Faster imaging" },
        body: {
          ar: "إنجاز الفحص في وقت أقل بفضل التعرّف الآني على المقاطع.",
          en: "Complete exams in less time with real-time plane recognition.",
        },
      },
      {
        title: { ar: "قياسات بثوانٍ", en: "Measurements in seconds" },
        body: {
          ar: "نتائج دقيقة وسريعة تلقائياً دون خطوات يدوية متكررة.",
          en: "Accurate, automatic results without repetitive manual steps.",
        },
      },
      {
        title: { ar: "حفظ تلقائي للصور", en: "Automatic image save" },
        body: {
          ar: "تُحفظ الصور المطلوبة دون الضغط على أي زر.",
          en: "Required images are captured without pressing a button.",
        },
      },
      {
        title: { ar: "تقييم المقاطع التشريحية", en: "Anatomical plane evaluation" },
        body: {
          ar: "تقييم واضح ودقيق وفق خطوط Guide Line الإرشادية.",
          en: "Clear, precise evaluation guided by on-screen Guide Lines.",
        },
      },
    ],
    applications: [
      { ar: "التوليد", en: "Obstetrics" },
      { ar: "أمراض النساء", en: "Gynecology" },
      { ar: "البطن", en: "Abdomen" },
      { ar: "الأجزاء الصغيرة", en: "Small parts" },
    ],
    technologies: ["Live ViewAssist™", "Crystal Architecture™", "BiometryAssist™", "MV-Flow™"],
  },
  {
    slug: "hera-z20",
    name: "Samsung HERA Z20",
    series: "HERA",
    category: "womens-health",
    featured: true,
    image: "/images/products/hera-z20.png",
    officialUrl:
      "https://www.samsunghealthcare.com/en/Product/UltrasoundSystem/WomensHealth/HERAZ20",
    hue: 30,
    tagline: {
      ar: "القمّة في تصوير صحة المرأة وطب الأم والجنين",
      en: "The pinnacle of women's health and maternal-fetal imaging",
    },
    summary: {
      ar: "HERA Z20 هو النظام الرائد من سامسونج لصحة المرأة، صُمّم للفحوصات التوليدية المتقدمة وتخطيط قلب الجنين، ويعتمد على أحدث جيل من Crystal Architecture™ مع أداة Live ViewAssist™ التي تتعرف على المقاطع وتُسمّي البنى التشريحية وتُجري القياسات في الوقت الحقيقي.",
      en: "HERA Z20 is Samsung's flagship for women's health, built for advanced obstetric scans and fetal echocardiography. It runs the latest generation of Crystal Architecture™ with Live ViewAssist™, which recognises views, labels anatomy and performs measurements in real time.",
    },
    highlights: [
      {
        title: { ar: "Live ViewAssist™", en: "Live ViewAssist™" },
        body: {
          ar: "ذكاء اصطناعي بالتعلّم العميق يتعرّف على المقاطع القياسية أثناء المسح.",
          en: "Deep-learning AI that recognises standard views while you scan.",
        },
      },
      {
        title: { ar: "وضوح على كل الأعماق", en: "Uniform clarity at every depth" },
        body: {
          ar: "تقنيات تركيز متقدمة تحافظ على دقة الصورة من السطح حتى العمق.",
          en: "Advanced focusing keeps resolution consistent from near field to depth.",
        },
      },
      {
        title: { ar: "تصوير ثلاثي ورباعي الأبعاد واقعي", en: "Lifelike 3D/4D" },
        body: {
          ar: "عرض واقعي للجنين يدعم التواصل مع الأهل والتشخيص الدقيق.",
          en: "Realistic fetal rendering for confident diagnosis and parent communication.",
        },
      },
      {
        title: { ar: "My HERA™", en: "My HERA™" },
        body: {
          ar: "ملفات مستخدم شخصية تستدعي إعداداتك المفضلة فوراً.",
          en: "Personal user profiles that instantly recall your preferred settings.",
        },
      },
    ],
    applications: [
      { ar: "طب الأم والجنين", en: "Maternal-fetal medicine" },
      { ar: "تخطيط قلب الجنين", en: "Fetal echocardiography" },
      { ar: "التوليد", en: "Obstetrics" },
      { ar: "أمراض النساء والعقم", en: "Gynecology & fertility" },
    ],
    technologies: [
      "Crystal Architecture™",
      "Live ViewAssist™",
      "BiometryAssist™",
      "MV-Flow™",
      "Realistic Vue™",
    ],
  },
  {
    slug: "hera-w10-elite",
    name: "Samsung HERA W10 Elite",
    series: "HERA",
    category: "womens-health",
    image: "/images/products/hera-w10-elite.png",
    officialUrl:
      "https://www.samsunghealthcare.com/en/Product/UltrasoundSystem/WomensHealth/HERAW10Elite",
    hue: 15,
    tagline: {
      ar: "أداء متميز لفحوصات النساء والتوليد المعقدة",
      en: "Premium performance for complex OB/GYN exams",
    },
    summary: {
      ar: "HERA W10 Elite منصة متميزة لصحة المرأة تقدّم تصويراً عالي الدقة وأدوات تصوير متقدمة للتدفق الدقيق والتصوير الحجمي الواقعي، مع أتمتة ذكية تختصر خطوات الفحص الروتيني والمتقدم.",
      en: "HERA W10 Elite is a premium women's-health platform delivering high-definition imaging, advanced micro-flow and lifelike volume rendering, plus smart automation that shortens routine and advanced workflows.",
    },
    highlights: [
      {
        title: { ar: "CrystalLive™", en: "CrystalLive™" },
        body: {
          ar: "معالجة صورة متقدمة لحدود أنسجة أوضح وتفاصيل أدق.",
          en: "Advanced image processing for sharper tissue borders and fine detail.",
        },
      },
      {
        title: { ar: "MV-Flow™", en: "MV-Flow™" },
        body: {
          ar: "إظهار التدفق الدموي الدقيق منخفض السرعة.",
          en: "Visualises slow, microvascular blood flow.",
        },
      },
      {
        title: { ar: "ShadowHDR™", en: "ShadowHDR™" },
        body: {
          ar: "يحدّ من الظلال الصوتية لرؤية أفضل للبنى الخلفية.",
          en: "Reduces acoustic shadowing to reveal structures behind it.",
        },
      },
      {
        title: { ar: "BiometryAssist™", en: "BiometryAssist™" },
        body: {
          ar: "قياسات حيوية للجنين بنقرة واحدة.",
          en: "One-click fetal biometry measurements.",
        },
      },
    ],
    applications: [
      { ar: "التوليد", en: "Obstetrics" },
      { ar: "أمراض النساء", en: "Gynecology" },
      { ar: "العقم والإخصاب", en: "Fertility" },
      { ar: "الثدي", en: "Breast" },
    ],
    technologies: ["CrystalLive™", "MV-Flow™", "ShadowHDR™", "BiometryAssist™", "Realistic Vue™"],
  },
  {
    slug: "v8",
    name: "Samsung V8",
    series: "V",
    category: "general-imaging",
    featured: true,
    image: "/images/products/v8.png",
    officialUrl:
      "https://www.samsunghealthcare.com/en/Product/UltrasoundSystem/GeneralImaging/V8ONE",
    hue: -20,
    tagline: {
      ar: "أداء عالٍ متعدد التخصصات بلا تنازلات",
      en: "High-performance, multi-specialty — no compromises",
    },
    summary: {
      ar: "V8 نظام متعدد الاستخدامات يجمع جودة الصورة العالية مع أدوات ذكية لصحة المرأة والتصوير العام والقلب والعضلات والتخدير، ما يجعله خياراً مثالياً للمستشفيات والمراكز متعددة الأقسام.",
      en: "V8 is a versatile system pairing high image quality with smart tools for women's health, general imaging, cardiac, MSK and anesthesia — an ideal choice for multi-department hospitals and centres.",
    },
    highlights: [
      {
        title: { ar: "Crystal Architecture™", en: "Crystal Architecture™" },
        body: {
          ar: "محرك تصوير يجمع CrystalBeam™ وCrystalLive™ ومجسات S-Vue™.",
          en: "An imaging engine uniting CrystalBeam™, CrystalLive™ and S-Vue™ probes.",
        },
      },
      {
        title: { ar: "NerveTrack™", en: "NerveTrack™" },
        body: {
          ar: "تحديد موقع الأعصاب آنياً لدعم إجراءات الإحصار العصبي.",
          en: "Real-time nerve detection to support regional nerve blocks.",
        },
      },
      {
        title: { ar: "S-Shearwave Imaging™", en: "S-Shearwave Imaging™" },
        body: {
          ar: "قياس صلابة الأنسجة بطريقة غير جراحية.",
          en: "Non-invasive quantification of tissue stiffness.",
        },
      },
      {
        title: { ar: "تصميم مريح", en: "Ergonomic design" },
        body: {
          ar: "شاشة ولوحة تحكم قابلتان للتعديل لراحة المستخدم طوال اليوم.",
          en: "Adjustable monitor and control panel for all-day comfort.",
        },
      },
    ],
    applications: [
      { ar: "صحة المرأة", en: "Women's health" },
      { ar: "البطن والأشعة", en: "Abdomen & radiology" },
      { ar: "القلب والأوعية", en: "Cardiac & vascular" },
      { ar: "العضلات والتخدير", en: "MSK & anesthesia" },
    ],
    technologies: [
      "Crystal Architecture™",
      "NerveTrack™",
      "S-Shearwave Imaging™",
      "MV-Flow™",
      "BiometryAssist™",
    ],
  },
  {
    slug: "v7",
    name: "Samsung V7",
    series: "V",
    category: "general-imaging",
    image: "/images/products/v7.png",
    officialUrl:
      "https://www.samsunghealthcare.com/en/Product/UltrasoundSystem/GeneralImaging/V7ONE",
    hue: -10,
    tagline: {
      ar: "أتمتة ذكية لعيادات مزدحمة",
      en: "Intelligent automation for busy practices",
    },
    summary: {
      ar: "V7 مصمم لتقليل عدد النقرات وزيادة عدد الفحوصات اليومية، مع جودة صورة موثوقة في صحة المرأة والتصوير العام.",
      en: "V7 is designed to reduce keystrokes and increase daily throughput, with dependable image quality across women's health and general imaging.",
    },
    highlights: [
      {
        title: { ar: "سير عمل أسرع", en: "Faster workflow" },
        body: {
          ar: "أدوات آلية تقلل الخطوات المتكررة في كل فحص.",
          en: "Automated tools remove repetitive steps from every exam.",
        },
      },
      {
        title: { ar: "جودة صورة موثوقة", en: "Dependable image quality" },
        body: {
          ar: "معالجة متقدمة لنتائج متسقة بين المستخدمين.",
          en: "Advanced processing for consistent results across users.",
        },
      },
      {
        title: { ar: "BiometryAssist™", en: "BiometryAssist™" },
        body: {
          ar: "قياسات جنينية تلقائية بدقة عالية.",
          en: "Automatic fetal measurements with high consistency.",
        },
      },
      {
        title: { ar: "تعدد الاستخدامات", en: "Versatility" },
        body: {
          ar: "يغطي التوليد والبطن والأجزاء الصغيرة والأوعية.",
          en: "Covers OB, abdomen, small parts and vascular.",
        },
      },
    ],
    applications: [
      { ar: "صحة المرأة", en: "Women's health" },
      { ar: "البطن", en: "Abdomen" },
      { ar: "الأوعية", en: "Vascular" },
      { ar: "الأجزاء الصغيرة", en: "Small parts" },
    ],
    technologies: ["Crystal Architecture™", "BiometryAssist™", "MV-Flow™"],
  },
  {
    slug: "v6",
    name: "Samsung V6",
    series: "V",
    category: "womens-health",
    image: "/images/products/v6.png",
    officialUrl: "https://www.samsunghealthcare.com/en/Product/UltrasoundSystem/WomensHealth/V6ONE",
    hue: 10,
    tagline: {
      ar: "قوة تشخيصية بحجم مدمج",
      en: "Diagnostic power in a compact footprint",
    },
    summary: {
      ar: "V6 نظام عربة مدمج لصحة المرأة والتصوير العام والمسالك البولية، يعتمد على Crystal Architecture™ وأدوات أتمتة مثل BiometryAssist™.",
      en: "V6 is a compact cart system for women's health, general imaging and urology, powered by Crystal Architecture™ and automation tools such as BiometryAssist™.",
    },
    highlights: [
      {
        title: { ar: "حجم مدمج", en: "Compact size" },
        body: {
          ar: "مناسب للعيادات ذات المساحات المحدودة.",
          en: "Fits clinics with limited space.",
        },
      },
      {
        title: { ar: "Crystal Architecture™", en: "Crystal Architecture™" },
        body: {
          ar: "صور واضحة ومتجانسة بأعماق مختلفة.",
          en: "Clear, uniform images across depths.",
        },
      },
      {
        title: { ar: "المسالك البولية", en: "Urology ready" },
        body: {
          ar: "إعدادات وأدوات مخصّصة لفحوصات المسالك.",
          en: "Dedicated presets and tools for urology exams.",
        },
      },
      {
        title: { ar: "أتمتة ذكية", en: "Smart automation" },
        body: {
          ar: "تقليل الوقت اللازم لكل فحص روتيني.",
          en: "Less time per routine exam.",
        },
      },
    ],
    applications: [
      { ar: "التوليد وأمراض النساء", en: "OB/GYN" },
      { ar: "التصوير العام", en: "General imaging" },
      { ar: "المسالك البولية", en: "Urology" },
    ],
    technologies: ["Crystal Architecture™", "BiometryAssist™"],
  },
  {
    slug: "rs85-prestige",
    name: "Samsung RS85 Prestige",
    series: "RS",
    category: "general-imaging",
    featured: true,
    image: "/images/products/rs85-prestige.png",
    officialUrl:
      "https://www.samsunghealthcare.com/en/Product/UltrasoundSystem/GeneralImaging/RS85prestige",
    hue: -35,
    tagline: {
      ar: "المنصة المتميزة للأشعة والتصوير التشخيصي",
      en: "The premium platform for radiology and diagnostic imaging",
    },
    summary: {
      ar: "RS85 Prestige هو نظام سامسونج المتميز للأشعة والتصوير العام، يقدّم اختراقاً عميقاً وحساسية عالية للتدفق الدقيق، مع دمج الصور مع CT/MR وقياس مرونة الأنسجة.",
      en: "RS85 Prestige is Samsung's premium system for radiology and general imaging, delivering deep penetration and high microvascular sensitivity, with CT/MR fusion and tissue elastography.",
    },
    highlights: [
      {
        title: { ar: "مجسات S-Vue™", en: "S-Vue™ transducers" },
        body: {
          ar: "مجسات أحادية البلورة بعرض نطاق واسع وحساسية عالية.",
          en: "Single-crystal probes with broad bandwidth and high sensitivity.",
        },
      },
      {
        title: { ar: "S-Fusion™", en: "S-Fusion™" },
        body: {
          ar: "مزامنة صورة الأمواج فوق الصوتية مع صور CT أو MR آنياً.",
          en: "Real-time alignment of ultrasound with CT or MR volumes.",
        },
      },
      {
        title: { ar: "S-Shearwave Imaging™", en: "S-Shearwave Imaging™" },
        body: {
          ar: "تقييم صلابة الكبد والآفات البؤرية بقيم رقمية.",
          en: "Quantitative stiffness for liver and focal lesion assessment.",
        },
      },
      {
        title: { ar: "MV-Flow™", en: "MV-Flow™" },
        body: {
          ar: "خرائط تدفق دقيق عالية الحساسية.",
          en: "High-sensitivity microvascular flow mapping.",
        },
      },
    ],
    applications: [
      { ar: "الأشعة", en: "Radiology" },
      { ar: "الكبد والبطن", en: "Liver & abdomen" },
      { ar: "الأوعية", en: "Vascular" },
      { ar: "الثدي والغدة الدرقية", en: "Breast & thyroid" },
    ],
    technologies: [
      "S-Vue™",
      "S-Fusion™",
      "S-Shearwave Imaging™",
      "MV-Flow™",
      "Crystal Architecture™",
    ],
  },
  {
    slug: "hs40",
    name: "Samsung HS40",
    series: "HS",
    category: "general-imaging",
    image: "/images/products/hs40.png",
    officialUrl: "https://www.samsunghealthcare.com/en/Product/UltrasoundSystem/WomensHealth/HS40",
    hue: 20,
    tagline: {
      ar: "موثوقية يومية بتكلفة مدروسة",
      en: "Everyday reliability at a sensible cost",
    },
    summary: {
      ar: "HS40 نظام عملي ومتعدد الاستخدامات للعيادات اليومية، بواجهة مبسطة وجودة صورة موثوقة وسهولة في التنقل.",
      en: "HS40 is a practical, versatile system for everyday clinics, with a streamlined interface, dependable image quality and easy mobility.",
    },
    highlights: [
      {
        title: { ar: "واجهة مبسّطة", en: "Streamlined interface" },
        body: {
          ar: "تعلّم سريع وتشغيل سهل لكل الفريق.",
          en: "Quick to learn and easy for the whole team.",
        },
      },
      {
        title: { ar: "قيمة ممتازة", en: "Excellent value" },
        body: {
          ar: "أداء موثوق يناسب ميزانيات العيادات.",
          en: "Reliable performance that suits clinic budgets.",
        },
      },
      {
        title: { ar: "سهولة التنقل", en: "Easy mobility" },
        body: {
          ar: "عربة خفيفة للتنقل بين الغرف.",
          en: "Lightweight cart moves easily between rooms.",
        },
      },
      {
        title: { ar: "متعدد الاستخدامات", en: "Versatile" },
        body: {
          ar: "توليد وبطن وأجزاء صغيرة.",
          en: "OB, abdomen and small parts.",
        },
      },
    ],
    applications: [
      { ar: "العيادات العامة", en: "General clinics" },
      { ar: "التوليد وأمراض النساء", en: "OB/GYN" },
      { ar: "البطن", en: "Abdomen" },
    ],
    technologies: ["BiometryAssist™"],
  },
  {
    slug: "hm70-evo",
    name: "Samsung HM70 EVO",
    series: "HM",
    category: "point-of-care",
    image: "/images/products/hm70-evo.png",
    officialUrl:
      "https://www.samsunghealthcare.com/en/Product/UltrasoundSystem/GeneralImaging/HM70EVO",
    hue: -50,
    tagline: {
      ar: "أداء الأجهزة الكبيرة في جهاز محمول",
      en: "Cart-class performance you can carry",
    },
    summary: {
      ar: "HM70 EVO جهاز محمول باليد بهيكل خفيف ومتين وخيار بطارية ممتدة، يغطي الطوارئ والعناية المركزة والتخدير والعضلات والتوليد.",
      en: "HM70 EVO is a hand-carried system with a light, durable chassis and extended battery option, covering emergency, ICU, anesthesia, MSK and OB.",
    },
    highlights: [
      {
        title: { ar: "محمول ومتين", en: "Portable & rugged" },
        body: {
          ar: "تصميم خفيف للتنقل بين الأقسام وسيارات الإسعاف.",
          en: "Lightweight design for moving between wards and sites.",
        },
      },
      {
        title: { ar: "تشغيل بالبطارية", en: "Battery operation" },
        body: {
          ar: "خيار بطارية ممتدة للفحص بعيداً عن مصدر الكهرباء.",
          en: "Extended battery option for scanning away from power.",
        },
      },
      {
        title: { ar: "إعدادات الطوارئ", en: "Emergency presets" },
        body: {
          ar: "إعدادات مخصّصة لفحوصات الرئة وFAST.",
          en: "Dedicated presets for lung and FAST exams.",
        },
      },
      {
        title: { ar: "تطبيقات واسعة", en: "Broad applications" },
        body: {
          ar: "من القلب إلى العضلات والتوليد.",
          en: "From cardiac to MSK and OB.",
        },
      },
    ],
    applications: [
      { ar: "الطوارئ", en: "Emergency" },
      { ar: "العناية المركزة", en: "ICU" },
      { ar: "التخدير", en: "Anesthesia" },
      { ar: "العضلات والمفاصل", en: "MSK" },
    ],
    technologies: ["Crystal Architecture™"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const technologies: { id: string; name: string; icon: string; body: L10n }[] = [
  {
    id: "crystal-architecture",
    name: "Crystal Architecture™",
    icon: "gem",
    body: {
      ar: "محرك التصوير الخاص بسامسونج: يجمع CrystalBeam™ لتشكيل الحزمة، وCrystalLive™ لمعالجة الصورة، ومجسات S-Vue™ أحادية البلورة لصورة متجانسة عالية الدقة.",
      en: "Samsung's imaging engine: CrystalBeam™ beamforming, CrystalLive™ image processing and S-Vue™ single-crystal probes for uniform, high-resolution images.",
    },
  },
  {
    id: "live-viewassist",
    name: "Live ViewAssist™",
    icon: "scan-eye",
    body: {
      ar: "ذكاء اصطناعي آني يتتبع المسح، ويتعرّف على المقاطع القياسية، ويسمّي البنى التشريحية، ويبدأ القياسات أثناء الفحص.",
      en: "Real-time AI that tracks the scan, recognises standard views, labels anatomy and initiates measurements during the exam.",
    },
  },
  {
    id: "biometryassist",
    name: "BiometryAssist™",
    icon: "ruler",
    body: {
      ar: "أتمتة القياسات الحيوية للجنين مثل قطر الرأس ومحيطه وطول عظم الفخذ بنقرة واحدة.",
      en: "Automates fetal biometry — head diameter, circumference, femur length — in a single click.",
    },
  },
  {
    id: "nervetrack",
    name: "NerveTrack™",
    icon: "activity",
    body: {
      ar: "يكتشف موقع الأعصاب ويعرضه آنياً لدعم أطباء التخدير وعلاج الألم في إجراءات الإحصار العصبي.",
      en: "Detects and displays nerve location in real time to support anesthesiologists and pain specialists during nerve blocks.",
    },
  },
  {
    id: "s-shearwave",
    name: "S-Shearwave Imaging™",
    icon: "waves",
    body: {
      ar: "تقنية غير جراحية لقياس صلابة الأنسجة، تُستخدم خصوصاً في تقييم تليّف الكبد وآفات الثدي.",
      en: "Non-invasive tissue-stiffness measurement, widely used for liver fibrosis and breast lesion assessment.",
    },
  },
  {
    id: "mv-flow",
    name: "MV-Flow™",
    icon: "droplets",
    body: {
      ar: "إظهار التدفق الدموي الدقيق منخفض السرعة بحساسية عالية ومعدل إطارات مرتفع.",
      en: "Visualises slow microvascular blood flow with high sensitivity and frame rate.",
    },
  },
];
