/* ============================================================
   Unit 2 · My Community — lessons and assessments
   Written from the Ministry book (unit 2, pages 23-38) and the
   assessment book (pages 13-22). Every picture is drawn in art3.js.
   ============================================================ */

const U2_LESSONS = {

  /* ======================= UNIT 2 · LESSON 1 ======================= */
  u2l1: {
    id: "u2l1", unit: 2, n: 1, kind: "talk", color: "coral",
    en: "Helping Hands", ar: "أيادٍ تساعد", icon: "volunteer",
    goals: [
      "أسمع حوارًا عن مساعدة المجتمع وأفهمه.",
      "أستخدم: What do you do to help? · I clean · I plant · I feed · I collect.",
      "أعرف معاني: volunteer · clean · plant · feed · collect · neighbour"
    ],
    dialog: [
      { who: "Amira", en: "Hello, Adam! What do you do to help our community?", ar: "أهلاً يا آدم! ماذا تفعل لتساعد مجتمعنا؟" },
      { who: "Adam", en: "Hello, Amira! I clean trash from the streets with my friends every Saturday.", ar: "أهلاً يا أميرة! أنظف القمامة من الشوارع مع أصدقائي كل يوم سبت." },
      { who: "Amira", en: "That's cool! Do you plant trees?", ar: "هذا رائع! هل تزرع أشجارًا؟" },
      { who: "Adam", en: "Yes, I do. I plant trees in the park.", ar: "نعم، أزرع أشجارًا في الحديقة." },
      { who: "Amira", en: "That's nice! Do you do other things to help?", ar: "هذا جميل! هل تفعل أشياء أخرى للمساعدة؟" },
      { who: "Adam", en: "Yes! Sometimes I feed the dogs and cats. I feel happy when I give them food.", ar: "نعم! أحيانًا أطعم الكلاب والقطط. أشعر بالسعادة عندما أعطيهم الطعام." },
      { who: "Amira", en: "Does your sister help too?", ar: "هل تساعد أختك أيضًا؟" },
      { who: "Adam", en: "Yes, she does! She helps our neighbours, and she volunteers at the community park.", ar: "نعم! هي تساعد جيراننا، وتتطوع في حديقة المجتمع." },
      { who: "Amira", en: "That's great! I collect clothes and give them to people who need them.", ar: "هذا عظيم! أنا أجمع الملابس وأعطيها للناس الذين يحتاجون إليها." },
      { who: "Adam", en: "That is wonderful, Amira!", ar: "هذا رائع يا أميرة!" },
      { who: "Amira", en: "When we all help, we make our community great.", ar: "عندما نساعد جميعًا، نجعل مجتمعنا رائعًا." }
    ],
    vocab: [
      { w: "volunteer", syl: ["vo", "lun", "teer"], ar: "أتطوع", art: "volunteer" },
      { w: "clean", syl: ["clean"], ar: "أنظف", art: "broom" },
      { w: "plant", syl: ["plant"], ar: "أزرع", art: "seedling" },
      { w: "feed", syl: ["feed"], ar: "أطعم", art: "feedBowl" },
      { w: "collect", syl: ["col", "lect"], ar: "أجمع", art: "clothesBox" },
      { w: "neighbour", syl: ["neigh", "bour"], ar: "جار", art: "neighbourHouses" }
    ],
    phrases: [
      { en: "What do you do to help our community?", ar: "ماذا تفعل لتساعد مجتمعنا؟" },
      { en: "I clean trash from the streets.", ar: "أنظف القمامة من الشوارع." },
      { en: "Do you plant trees? Yes, I do.", ar: "هل تزرع أشجارًا؟ نعم." },
      { en: "She volunteers at the community park.", ar: "هي تتطوع في حديقة المجتمع." },
      { en: "When we all help, we make our community great.", ar: "عندما نساعد جميعًا، نجعل مجتمعنا رائعًا." }
    ],
    video: [
      { art: "volunteer", cap: "I volunteer at the community park.", ar: "أتطوع في حديقة المجتمع.", say: [{ t: "I volunteer at the community park.", lang: "en", rate: 0.85 }, { t: "أتطوع في حديقة المجتمع.", lang: "ar" }], hold: 4200 },
      { art: "broom", cap: "I clean the streets with my friends.", ar: "أنظف الشوارع مع أصدقائي.", say: [{ t: "I clean the streets with my friends.", lang: "en", rate: 0.85 }, { t: "أنظف الشوارع مع أصدقائي.", lang: "ar" }], hold: 4200 },
      { art: "seedling", cap: "We plant trees in the park.", ar: "نزرع أشجارًا في الحديقة.", say: [{ t: "We plant trees in the park.", lang: "en", rate: 0.85 }, { t: "نزرع أشجارًا في الحديقة.", lang: "ar" }], hold: 4000 },
      { art: "feedBowl", cap: "I feed the cats and the dogs.", ar: "أطعم القطط والكلاب.", say: [{ t: "I feed the cats and the dogs.", lang: "en", rate: 0.85 }, { t: "أطعم القطط والكلاب.", lang: "ar" }], hold: 4000 },
      { art: "clothesBox", cap: "I collect clothes for people who need them.", ar: "أجمع الملابس للناس الذين يحتاجون إليها.", say: [{ t: "I collect clothes for people who need them.", lang: "en", rate: 0.85 }, { t: "أجمع الملابس للناس الذين يحتاجون إليها.", lang: "ar" }], hold: 4600 }
    ],
    quiz: [
      { type: "word", prompt: "بأي كلمة نقول إننا نعمل بلا مقابل لمساعدة الناس؟", art: "volunteer", options: ["volunteer", "sleep"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "seedling", label: "plant", ans: true },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "clothesBox", label: "feed", ans: false },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "broom", w: "clean" }, { art: "feedBowl", w: "feed" }, { art: "clothesBox", w: "collect" }] },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "neighbourHouses", say: "neighbour", options: ["neighbour", "volunteer"], ans: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص في الكلمة", art: "seedling", word: "plant", idx: 2 },
      { type: "letter", prompt: "اختر الجملة الصحيحة عن الصورة", art: "feedBowl", options: ["I feed the cats and the dogs.", "I plant trees in the park.", "I collect clothes for people."], ans: 0 },
      { type: "letter", prompt: "أكمل: Adam ___ trees in the park every Friday.", options: ["plant", "plants", "planting"], ans: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "When we all help, we make our community great." }
    ]
  },

  /* ======================= UNIT 2 · LESSON 2 ======================= */
  u2l2: {
    id: "u2l2", unit: 2, n: 2, kind: "reading", color: "mint",
    en: "Community Problems and Solutions", ar: "مشاكل المجتمع وحلولها", icon: "traffic",
    goals: [
      "أقرأ نصًا عن مشكلتين في المجتمع وحلَّيهما.",
      "أستخدم: traffic · trash · bin · street · school bus · solution.",
      "أقترح حلًّا لمشكلة في مجتمعي."
    ],
    text: {
      title: "Ali and Mona Make a Difference",
      ar: "علي ومنى يصنعان فرقًا",
      lines: [
        "Our community has many problems, so let's talk about them.",
        "Omar says, \"Let's discuss these problems together.\"",
        "The first problem is traffic. Cars move slowly in the morning, especially near schools.",
        "Mona asks, \"Do you know how to solve this problem?\"",
        "Ali answers, \"Yes, I think so. We don't need to use cars every day.\"",
        "\"We can take the school bus instead. There will be fewer cars on the road.\"",
        "\"That's right! The second problem is trash.\"",
        "\"Some people don't put trash in bins, so the streets look dirty.\"",
        "Mona asks, \"Does your street have this problem?\"",
        "Ali says, \"Not anymore. Our neighbours don't throw trash on the ground.\"",
        "\"We put new bins everywhere. Everyone uses them, and now our street is very clean!\"",
        "Mona smiles and says, \"That's great! Small solutions make a big difference.\"",
        "When we all help, our community becomes a better place to live."
      ]
    },
    vocab: [
      { w: "traffic", syl: ["traf", "fic"], ar: "حركة المرور", art: "traffic" },
      { w: "trash", syl: ["trash"], ar: "قمامة", art: "trash" },
      { w: "bin", syl: ["bin"], ar: "سلة القمامة", art: "bin" },
      { w: "street", syl: ["street"], ar: "شارع", art: "street" },
      { w: "school bus", syl: ["school", "bus"], ar: "أتوبيس المدرسة", art: "schoolBus" },
      { w: "solution", syl: ["so", "lu", "tion"], ar: "حل", art: "idea" }
    ],
    phrases: [
      { en: "Cars move slowly in the morning near schools.", ar: "تتحرك السيارات ببطء في الصباح قرب المدارس." },
      { en: "We can take the school bus instead of cars.", ar: "يمكننا استخدام أتوبيس المدرسة بدلًا من السيارات." },
      { en: "Our neighbours don't throw trash on the ground.", ar: "جيراننا لا يلقون القمامة على الأرض." }
    ],
    video: [
      { art: "traffic", cap: "Traffic is bad near schools in the morning.", ar: "حركة المرور سيئة قرب المدارس في الصباح.", say: [{ t: "Traffic is bad near schools in the morning.", lang: "en", rate: 0.85 }, { t: "حركة المرور سيئة قرب المدارس في الصباح.", lang: "ar" }], hold: 4200 },
      { art: "schoolBus", cap: "We can take the school bus instead of cars.", ar: "يمكننا استخدام أتوبيس المدرسة بدلًا من السيارات.", say: [{ t: "We can take the school bus instead of cars.", lang: "en", rate: 0.85 }, { t: "يمكننا استخدام أتوبيس المدرسة بدلًا من السيارات.", lang: "ar" }], hold: 4400 },
      { art: "trash", cap: "Some people throw trash on the ground.", ar: "بعض الناس يلقون القمامة على الأرض.", say: [{ t: "Some people throw trash on the ground.", lang: "en", rate: 0.85 }, { t: "بعض الناس يلقون القمامة على الأرض.", lang: "ar" }], hold: 4200 },
      { art: "bin", cap: "We put new bins everywhere.", ar: "نضع سلات جديدة في كل مكان.", say: [{ t: "We put new bins everywhere.", lang: "en", rate: 0.85 }, { t: "نضع سلات جديدة في كل مكان.", lang: "ar" }], hold: 4000 },
      { art: "idea", cap: "Every problem has a solution.", ar: "لكل مشكلة حل.", say: [{ t: "Every problem has a solution.", lang: "en", rate: 0.85 }, { t: "لكل مشكلة حل.", lang: "ar" }], hold: 3800 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Traffic is bad near ___.", options: ["schools", "bins", "buses"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We put trash in the ___.", options: ["bin", "bus", "street"], ans: 0 },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: Cars move quickly in the morning.", label: "Cars move quickly in the morning.", ans: false },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: Ali's street has new bins.", label: "Ali's street has new bins.", ans: true },
      { type: "word", prompt: "بأي كلمة نسمي حركة السيارات في الشارع؟", art: "traffic", options: ["traffic", "trash"], ans: 0 },
      { type: "match", prompt: "صِل كل مشكلة بحلها", pairs: [{ art: "traffic", w: "school bus" }, { art: "trash", w: "bin" }, { art: "street", w: "clean" }] },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "bin", say: "bin", options: ["bin", "street"], ans: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص في الكلمة", art: "traffic", word: "traffic", idx: 4 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Small solutions make a big difference." }
    ]
  },

  /* ======================= UNIT 2 · LESSON 3 ======================= */
  u2l3: {
    id: "u2l3", unit: 2, n: 3, kind: "grammar", color: "sun",
    en: "Present Simple: Negative and Questions", ar: "المضارع البسيط: النفي والسؤال", icon: "negative",
    goals: [
      "أنفي الجملة بالمضارع البسيط باستخدام don't و doesn't.",
      "أسأل بالمضارع البسيط باستخدام Do و Does.",
      "أصحح الأخطاء في جمل المضارع البسيط."
    ],
    grammar: {
      title: "Present Simple — negative and questions",
      rule: [
        "don't (do not) مع I · you · we · they · والاسم الجمع: Cars don't move quickly.",
        "doesn't (does not) مع he · she · it · والاسم المفرد: She doesn't need a car.",
        "Do مع I · you · we · they: Do you know how to solve this problem?",
        "Does مع he · she · it: Does your street have this problem?"
      ],
      examples: [
        "Cars don't move quickly in the morning.",
        "She doesn't need to use cars every day.",
        "We don't throw trash on the ground.",
        "Do you plant trees in the park?",
        "Does Adam clean the streets on Saturdays?"
      ]
    },
    vocab: [
      { w: "negative", syl: ["neg", "a", "tive"], ar: "نفي", art: "negative" },
      { w: "question", syl: ["ques", "tion"], ar: "سؤال", art: "question" },
      { w: "pollution", syl: ["pol", "lu", "tion"], ar: "تلوث", art: "pollution" },
      { w: "street", syl: ["street"], ar: "شارع", art: "street" },
      { w: "bin", syl: ["bin"], ar: "سلة القمامة", art: "bin" },
      { w: "school bus", syl: ["school", "bus"], ar: "أتوبيس المدرسة", art: "schoolBus" }
    ],
    video: [
      { art: "negative", cap: "She doesn't like pollution.", ar: "هي لا تحب التلوث.", say: [{ t: "She doesn't like pollution.", lang: "en", rate: 0.85 }, { t: "هي لا تحب التلوث.", lang: "ar" }], hold: 4000 },
      { art: "schoolBus", cap: "They don't use cars every day.", ar: "هم لا يستخدمون السيارات كل يوم.", say: [{ t: "They don't use cars every day.", lang: "en", rate: 0.85 }, { t: "هم لا يستخدمون السيارات كل يوم.", lang: "ar" }], hold: 4000 },
      { art: "question", cap: "Do you help your community?", ar: "هل تساعد مجتمعك؟", say: [{ t: "Do you help your community?", lang: "en", rate: 0.85 }, { t: "هل تساعد مجتمعك؟", lang: "ar" }], hold: 3800 },
      { art: "bin", cap: "Does he put trash in the bin?", ar: "هل يضع القمامة في السلة؟", say: [{ t: "Does he put trash in the bin?", lang: "en", rate: 0.85 }, { t: "هل يضع القمامة في السلة؟", lang: "ar" }], hold: 4000 },
      { art: "pollution", cap: "Walking to school stops pollution.", ar: "المشي إلى المدرسة يوقف التلوث.", say: [{ t: "Walking to school stops pollution.", lang: "en", rate: 0.85 }, { t: "المشي إلى المدرسة يوقف التلوث.", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الصيغة الصحيحة: She ___ like pollution.", options: ["don't", "doesn't", "not"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: They ___ use cars every day.", options: ["don't", "doesn't", "isn't"], ans: 0 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: ___ he take the bus to school?", options: ["Do", "Does", "Is"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: ___ you plant trees in the park?", options: ["Do", "Does", "Are"], ans: 0 },
      { type: "letter", prompt: "أكمل: Cars ___ move quickly in the morning.", options: ["don't", "doesn't", "aren't"], ans: 0 },
      { type: "word", prompt: "بأي كلمة نسمي التلوث؟", art: "pollution", options: ["pollution", "solution"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Do you know how to solve this problem?" }
    ]
  },

  /* ======================= UNIT 2 · LESSON 4 ======================= */
  u2l4: {
    id: "u2l4", unit: 2, n: 4, kind: "reading", color: "purple",
    en: "My Culture: Egypt's Regions", ar: "ثقافتي: أقاليم مصر", icon: "upperEgypt",
    goals: [
      "أقرأ عن منطقتَي مصر: الدلتا والصعيد.",
      "أستخدم: Delta · Upper Egypt · galabeya · pottery · carpet · sugar cane.",
      "أقارن بين تقاليد الدلتا وتقاليد الصعيد."
    ],
    text: {
      title: "Two Regions, One Country",
      ar: "منطقتان وبلد واحد",
      lines: [
        "Egypt has two special regions: the Delta in the north and Upper Egypt in the south.",
        "Each region has its own traditions and culture.",
        "In the Delta region, people celebrate the Spring Festival with colourful decorations and special foods.",
        "Farmers there grow rice and cotton.",
        "Many people work in factories and make beautiful crafts, and women are known for making clothes.",
        "In Upper Egypt, life is different.",
        "People celebrate the sugar cane harvest with big festivals.",
        "They make pottery and weave colourful carpets by hand.",
        "Families sing traditional songs and tell old stories.",
        "In places like Nubia, houses are painted in bright colours and have special designs.",
        "In the Delta, men wear galabeyas or modern clothes, and women wear stylish dresses.",
        "In Upper Egypt, men also wear galabeyas and sometimes turbans, and women wear colourful dresses.",
        "Even though the two places are different, they share many of the same traditions.",
        "Egyptians are proud of their culture and love to celebrate it together."
      ]
    },
    vocab: [
      { w: "Delta", syl: ["Del", "ta"], ar: "الدلتا", art: "delta" },
      { w: "Upper Egypt", syl: ["Up", "per E", "gypt"], ar: "صعيد مصر", art: "upperEgypt" },
      { w: "galabeya", syl: ["ga", "la", "bey", "a"], ar: "جلباب", art: "galabeya" },
      { w: "pottery", syl: ["pot", "te", "ry"], ar: "فخار", art: "pottery" },
      { w: "carpet", syl: ["car", "pet"], ar: "سجادة", art: "carpet" },
      { w: "sugar cane", syl: ["sug", "ar cane"], ar: "قصب السكر", art: "sugarcane" }
    ],
    phrases: [
      { en: "The Delta is in the north of Egypt.", ar: "الدلتا في شمال مصر." },
      { en: "People in Upper Egypt celebrate the sugar cane harvest.", ar: "يحتفل الناس في الصعيد بحصاد قصب السكر." },
      { en: "Egyptians are proud of their culture.", ar: "المصريون فخورون بثقافتهم." }
    ],
    video: [
      { art: "delta", cap: "The Delta is in the north of Egypt.", ar: "الدلتا في شمال مصر.", say: [{ t: "The Delta is in the north of Egypt.", lang: "en", rate: 0.85 }, { t: "الدلتا في شمال مصر.", lang: "ar" }], hold: 4200 },
      { art: "sugarcane", cap: "People celebrate the sugar cane harvest in Upper Egypt.", ar: "يحتفل الناس بحصاد قصب السكر في الصعيد.", say: [{ t: "People celebrate the sugar cane harvest in Upper Egypt.", lang: "en", rate: 0.85 }, { t: "يحتفل الناس بحصاد قصب السكر في الصعيد.", lang: "ar" }], hold: 4600 },
      { art: "pottery", cap: "They make pottery by hand.", ar: "يصنعون الفخار بأيديهم.", say: [{ t: "They make pottery by hand.", lang: "en", rate: 0.85 }, { t: "يصنعون الفخار بأيديهم.", lang: "ar" }], hold: 4000 },
      { art: "carpet", cap: "They weave colourful carpets.", ar: "ينسجون سجادًا ملونًا.", say: [{ t: "They weave colourful carpets.", lang: "en", rate: 0.85 }, { t: "ينسجون سجادًا ملونًا.", lang: "ar" }], hold: 4000 },
      { art: "galabeya", cap: "Men in Upper Egypt wear galabeyas.", ar: "يرتدي الرجال في الصعيد الجلباب.", say: [{ t: "Men in Upper Egypt wear galabeyas.", lang: "en", rate: 0.85 }, { t: "يرتدي الرجال في الصعيد الجلباب.", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Upper Egypt is in the ___ of Egypt.", options: ["south", "north", "east"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Farmers in the Delta grow rice and ___.", options: ["cotton", "pottery", "carpets"], ans: 0 },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: Houses in Nubia are painted in bright colours.", label: "Houses in Nubia are painted in bright colours.", ans: true },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: People grow sugar cane in the Delta.", label: "People grow sugar cane in the Delta.", ans: false },
      { type: "word", prompt: "بأي كلمة نسمي المنطقة الشمالية في مصر؟", art: "delta", options: ["Delta", "Upper Egypt"], ans: 0 },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "pottery", w: "pottery" }, { art: "carpet", w: "carpet" }, { art: "sugarcane", w: "sugar cane" }] },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "galabeya", say: "galabeya", options: ["galabeya", "carpet"], ans: 0 },
      { type: "letter", prompt: "أكمل: Egyptians are proud of their ___.", options: ["culture", "traffic", "trash"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Egyptians are proud of their culture." }
    ]
  },

  /* ======================= UNIT 2 · LESSON 5 ======================= */
  u2l5: {
    id: "u2l5", unit: 2, n: 5, kind: "phonics", color: "mint",
    en: "Phonics: The /f/ and /v/ Sounds", ar: "الصوتيات: الصوتان /f/ و /v/ معًا", icon: "frog",
    goals: [
      "أسمع الفرق بين الصوتين /f/ و /v/ جيدًا.",
      "أقرأ كلمات بها الصوت /f/ مثل frog · flag · forest.",
      "أقرأ كلمات بها الصوت /v/ مثل van · violin · view."
    ],
    vocab: [
      { w: "frog", syl: ["frog"], ar: "ضفدع", art: "frog" },
      { w: "flag", syl: ["flag"], ar: "علم", art: "flag" },
      { w: "forest", syl: ["for", "est"], ar: "غابة", art: "forest" },
      { w: "factory", syl: ["fac", "to", "ry"], ar: "مصنع", art: "factory" },
      { w: "van", syl: ["van"], ar: "سيارة نقل صغيرة", art: "van" },
      { w: "violin", syl: ["vi", "o", "lin"], ar: "كمان", art: "violin" }
    ],
    phrases: [
      { en: "The /f/ sound is voiceless: frog · flag · forest.", ar: "الصوت /f/ مهموس: frog · flag · forest." },
      { en: "The /v/ sound is voiced: van · violin · view.", ar: "الصوت /v/ مجهور: van · violin · view." },
      { en: "A factory can be near a forest.", ar: "قد يكون المصنع قريبًا من غابة." }
    ],
    video: [
      { art: "frog", cap: "The frog is in the forest.", ar: "الضفدع في الغابة.", say: [{ t: "The frog is in the forest.", lang: "en", rate: 0.8 }, { t: "الضفدع في الغابة.", lang: "ar" }], hold: 4000 },
      { art: "flag", cap: "The flag is red, white and black.", ar: "العلم أحمر وأبيض وأسود.", say: [{ t: "The flag is red, white and black.", lang: "en", rate: 0.8 }, { t: "العلم أحمر وأبيض وأسود.", lang: "ar" }], hold: 4200 },
      { art: "van", cap: "A van is bigger than a car.", ar: "الفان أكبر من السيارة.", say: [{ t: "A van is bigger than a car.", lang: "en", rate: 0.8 }, { t: "الفان أكبر من السيارة.", lang: "ar" }], hold: 4000 },
      { art: "violin", cap: "She plays the violin very well.", ar: "هي تعزف الكمان جيدًا.", say: [{ t: "She plays the violin very well.", lang: "en", rate: 0.8 }, { t: "هي تعزف الكمان جيدًا.", lang: "ar" }], hold: 4000 }
    ],
    quiz: [
      { type: "word", prompt: "أي كلمة تبدأ بالصوت /f/؟", art: "frog", options: ["frog", "van"], ans: 0 },
      { type: "word", prompt: "أي كلمة تبدأ بالصوت /v/؟", art: "violin", options: ["violin", "flag"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "forest", label: "forest", ans: true },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "flag", w: "flag" }, { art: "van", w: "van" }, { art: "factory", w: "factory" }] },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "van", say: "van", options: ["fan", "van"], ans: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص في الكلمة", art: "violin", word: "violin", idx: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The frog and the violin are different sounds." }
    ]
  },

  /* ======================= UNIT 2 · LESSON 6 ======================= */
  u2l6: {
    id: "u2l6", unit: 2, n: 6, kind: "grammar", color: "sun",
    en: "Word Study: Prefixes", ar: "دراسة الكلمات: السوابق", icon: "disappear",
    goals: [
      "أعرف أن السابقة حروف تُضاف في أول الكلمة فتغيّر معناها.",
      "أستخدم dis- و il- و ir- لصنع الكلمة المضادة.",
      "أكمل الجمل بالكلمة الصحيحة بعد إضافة السابقة."
    ],
    grammar: {
      title: "Prefixes: dis-, il-, ir-",
      rule: [
        "السابقة حروف صغيرة تُضاف إلى أول الكلمة فتغيّر معناها.",
        "dis- تعني not أو العكس: like ← dislike.",
        "il- تعني not وتُستخدم قبل الحرف l: legal ← illegal.",
        "ir- تعني not وتُستخدم قبل الحرف r: regular ← irregular."
      ],
      examples: [
        "The cat disappears after eating all the food.",
        "It is illegal to drive fast here.",
        "The verb \"see\" has an irregular past form.",
        "He is dishonest: he forgot his keys and did not say.",
        "What Omar says is illogical. It doesn't make sense."
      ]
    },
    vocab: [
      { w: "disappear", syl: ["dis", "ap", "pear"], ar: "يختفي", art: "disappear" },
      { w: "dishonest", syl: ["dis", "hon", "est"], ar: "غير صادق", art: "dishonest" },
      { w: "illegal", syl: ["il", "le", "gal"], ar: "غير قانوني", art: "illegal" },
      { w: "irregular", syl: ["ir", "reg", "u", "lar"], ar: "غير منتظم", art: "irregular" }
    ],
    video: [
      { art: "disappear", cap: "The cat disappears after eating.", ar: "القطة تختفي بعد الأكل.", say: [{ t: "The cat disappears after eating.", lang: "en", rate: 0.85 }, { t: "القطة تختفي بعد الأكل.", lang: "ar" }], hold: 4000 },
      { art: "illegal", cap: "It is illegal to drive fast here.", ar: "من غير القانوني القيادة بسرعة هنا.", say: [{ t: "It is illegal to drive fast here.", lang: "en", rate: 0.85 }, { t: "من غير القانوني القيادة بسرعة هنا.", lang: "ar" }], hold: 4200 },
      { art: "irregular", cap: "The verb has an irregular past form.", ar: "الفعل له تصريف ماضٍ غير منتظم.", say: [{ t: "The verb has an irregular past form.", lang: "en", rate: 0.85 }, { t: "الفعل له تصريف ماضٍ غير منتظم.", lang: "ar" }], hold: 4400 },
      { art: "dishonest", cap: "A dishonest person does not tell the truth.", ar: "الشخص غير الصادق لا يقول الحقيقة.", say: [{ t: "A dishonest person does not tell the truth.", lang: "en", rate: 0.85 }, { t: "الشخص غير الصادق لا يقول الحقيقة.", lang: "ar" }], hold: 4400 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: It is ___ to drive fast here.", options: ["illegal", "legal", "irregular"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The cat always ___ after eating all the food.", options: ["disappears", "appears", "dislikes"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: What Omar says is ___. It doesn't make sense.", options: ["illogical", "logical", "honest"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The verb \"see\" has an ___ past form.", options: ["irregular", "regular", "illegal"], ans: 0 },
      { type: "word", prompt: "بأي كلمة نقول إن الكلمة تعني النقيض؟", art: "disappear", options: ["disappear", "appear"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "illegal", label: "illegal", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "It is illegal to throw trash on the ground." }
    ]
  },

  /* ======================= UNIT 2 · LESSON 7 ======================= */
  u2l7: {
    id: "u2l7", unit: 2, n: 7, kind: "writing", color: "coral",
    en: "Writing: A Diary Entry", ar: "الكتابة: صفحة من يومياتي", icon: "diary",
    goals: [
      "أقرأ نموذج صفحة من اليوميات وأفهم أجزاءها.",
      "أستخدم: date · greeting · details · closing.",
      "أكتب صفحة من يومياتي عن تاريخ مجتمعي."
    ],
    writing: {
      title: "A Diary Entry",
      model: [
        "March 15, 2025",
        "Dear diary,",
        "Today, Grandpa told me amazing stories about our community's history.",
        "Fifty years ago, our neighbourhood was very different: there were small houses with gardens and a small train station.",
        "It makes me proud to know our community has such a rich history.",
        "Yours truly, Hana"
      ],
      task: "اكتب صفحة من يومياتك عن تاريخ مجتمعك: ابدأ بالتاريخ، ثم Dear diary، ثم ثلاث فقرات عن ما تعلمته وما تغيّر وما يجعلك فخورًا، وأنهِ بـ Yours truly واسمك."
    },
    vocab: [
      { w: "diary", syl: ["di", "a", "ry"], ar: "يومياتي", art: "diary" },
      { w: "greeting", syl: ["greet", "ing"], ar: "تحية", art: "waveHand" },
      { w: "signature", syl: ["sig", "na", "ture"], ar: "توقيع", art: "signature" },
      { w: "calendar", syl: ["cal", "en", "dar"], ar: "تقويم", art: "calendar" }
    ],
    phrases: [
      { en: "Start your diary entry with the date.", ar: "ابدأ صفحة يومياتك بالتاريخ." },
      { en: "Write a greeting: Dear diary,", ar: "اكتب تحية: Dear diary," },
      { en: "Finish with: Yours truly, and your name.", ar: "أنهِ بـ: Yours truly، واسمك." }
    ],
    video: [
      { art: "diary", cap: "I write in my diary every week.", ar: "أكتب في يومياتي كل أسبوع.", say: [{ t: "I write in my diary every week.", lang: "en", rate: 0.85 }, { t: "أكتب في يومياتي كل أسبوع.", lang: "ar" }], hold: 4000 },
      { art: "calendar", cap: "Write the date at the top of the page.", ar: "اكتب التاريخ في أعلى الصفحة.", say: [{ t: "Write the date at the top of the page.", lang: "en", rate: 0.85 }, { t: "اكتب التاريخ في أعلى الصفحة.", lang: "ar" }], hold: 4200 },
      { art: "waveHand", cap: "Say hello to your diary.", ar: "قل مرحبًا ليومياتك.", say: [{ t: "Say hello to your diary.", lang: "en", rate: 0.85 }, { t: "قل مرحبًا ليومياتك.", lang: "ar" }], hold: 3800 },
      { art: "signature", cap: "End with your signature.", ar: "أنهِ بتوقيعك.", say: [{ t: "End with your signature.", lang: "en", rate: 0.85 }, { t: "أنهِ بتوقيعك.", lang: "ar" }], hold: 3800 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A diary entry starts with the ___.", options: ["date", "signature", "bin"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We finish a diary entry with ___.", options: ["Yours truly", "Dear diary", "March 15"], ans: 0 },
      { type: "word", prompt: "أي كلمة تعني اليوميات؟", art: "diary", options: ["diary", "calendar"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "signature", label: "signature", ans: true },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "calendar", say: "calendar", options: ["calendar", "carpet"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Dear diary, today I learned about my community." }
    ]
  },

  /* ======================= UNIT 2 · LESSON 8 ======================= */
  u2l8: {
    id: "u2l8", unit: 2, n: 8, kind: "project", color: "purple",
    en: "Think and Create: A Poster", ar: "فكر وابتكر: بوستر", icon: "poster",
    goals: [
      "أختار مشكلة في مجتمعي وأفكر في حلولها.",
      "أصمم بوسترًا بعنوان واضح وصور وحلَّين أو ثلاثة.",
      "أعرض بوستري على مجموعتي."
    ],
    project: {
      title: "A Poster About a Community Problem",
      steps: [
        "اختر مشكلة في مجتمعك، مثل حركة المرور أو القمامة.",
        "اجمع معلومات عن المشكلة وحلولها.",
        "صمّم البوستر: عنوان واضح في الأعلى.",
        "أضف صورتين أو رسمتين تعبّران عن المشكلة والحل.",
        "اكتب حلَّين أو ثلاثة بجمل قصيرة واضحة."
      ]
    },
    vocab: [
      { w: "poster", syl: ["pos", "ter"], ar: "بوستر", art: "poster" },
      { w: "picture", syl: ["pic", "ture"], ar: "صورة", art: "picture" },
      { w: "group", syl: ["group"], ar: "مجموعة", art: "groupOfThree" },
      { w: "solution", syl: ["so", "lu", "tion"], ar: "حل", art: "idea" }
    ],
    phrases: [
      { en: "Work in groups to make a poster.", ar: "اعملوا في مجموعات لعمل بوستر." },
      { en: "Your poster needs a clear title.", ar: "يحتاج بوسترك إلى عنوان واضح." },
      { en: "Write two or three solutions.", ar: "اكتب حلَّين أو ثلاثة." }
    ],
    video: [
      { art: "poster", cap: "This is our poster about traffic.", ar: "هذا بوسترنا عن حركة المرور.", say: [{ t: "This is our poster about traffic.", lang: "en", rate: 0.85 }, { t: "هذا بوسترنا عن حركة المرور.", lang: "ar" }], hold: 4000 },
      { art: "picture", cap: "We draw a picture for the poster.", ar: "نرسم صورة للبوستر.", say: [{ t: "We draw a picture for the poster.", lang: "en", rate: 0.85 }, { t: "نرسم صورة للبوستر.", lang: "ar" }], hold: 4000 },
      { art: "groupOfThree", cap: "We work together in a group.", ar: "نعمل معًا في مجموعة.", say: [{ t: "We work together in a group.", lang: "en", rate: 0.85 }, { t: "نعمل معًا في مجموعة.", lang: "ar" }], hold: 4000 },
      { art: "idea", cap: "Every poster gives a solution.", ar: "كل بوستر يقدّم حلًّا.", say: [{ t: "Every poster gives a solution.", lang: "en", rate: 0.85 }, { t: "كل بوستر يقدّم حلًّا.", lang: "ar" }], hold: 4000 }
    ],
    quiz: [
      { type: "word", prompt: "أي كلمة تعني البوستر؟", art: "poster", options: ["poster", "picture"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "groupOfThree", label: "group", ans: true },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A poster needs a clear ___.", options: ["title", "signature", "diary"], ans: 0 },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "poster", w: "poster" }, { art: "picture", w: "picture" }, { art: "idea", w: "solution" }] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Our poster gives two solutions for traffic." }
    ]
  },

  /* ======================= UNIT 2 · LESSON 9 ======================= */
  u2l9: {
    id: "u2l9", unit: 2, n: 9, kind: "review", color: "mint",
    en: "Quick Review", ar: "مراجعة سريعة", icon: "community",
    goals: [
      "أراجع كلمات الوحدة الثانية.",
      "أراجع المضارع البسيط في النفي والسؤال.",
      "أتحقق مما تعلمته في الوحدة."
    ],
    vocab: [
      { w: "volunteer", syl: ["vo", "lun", "teer"], ar: "أتطوع", art: "volunteer" },
      { w: "traffic", syl: ["traf", "fic"], ar: "حركة المرور", art: "traffic" },
      { w: "bin", syl: ["bin"], ar: "سلة القمامة", art: "bin" },
      { w: "sugar cane", syl: ["sug", "ar cane"], ar: "قصب السكر", art: "sugarcane" }
    ],
    phrases: [
      { en: "When we all help, we make our community great.", ar: "عندما نساعد جميعًا، نجعل مجتمعنا رائعًا." },
      { en: "Cars don't move quickly in the morning.", ar: "لا تتحرك السيارات بسرعة في الصباح." },
      { en: "Do you help your community?", ar: "هل تساعد مجتمعك؟" }
    ],
    video: [
      { art: "community", cap: "Our community is a good place to live.", ar: "مجتمعنا مكان جيد للعيش.", say: [{ t: "Our community is a good place to live.", lang: "en", rate: 0.85 }, { t: "مجتمعنا مكان جيد للعيش.", lang: "ar" }], hold: 4200 },
      { art: "volunteer", cap: "We volunteer and help each other.", ar: "نتطوع ونساعد بعضنا.", say: [{ t: "We volunteer and help each other.", lang: "en", rate: 0.85 }, { t: "نتطوع ونساعد بعضنا.", lang: "ar" }], hold: 4200 },
      { art: "bin", cap: "We put trash in the bin.", ar: "نضع القمامة في السلة.", say: [{ t: "We put trash in the bin.", lang: "en", rate: 0.85 }, { t: "نضع القمامة في السلة.", lang: "ar" }], hold: 4000 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: You should throw trash in the ___.", options: ["bin", "book", "pen"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: He ___ go to school by bus.", options: ["doesn't", "don't", "isn't"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: ___ you study English every day?", options: ["Do", "Does", "Is"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: In Upper Egypt, farmers grow ___.", options: ["sugar cane", "rice", "cotton"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: They ___ the street on Sundays.", options: ["clean", "feeds", "plants"], ans: 0 },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: When we all help, we make our community great.", label: "When we all help, we make our community great.", ans: true },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: Cars move very quickly in the morning.", label: "Cars move very quickly in the morning.", ans: false },
      { type: "word", prompt: "أي كلمة تعني التطوع؟", art: "volunteer", options: ["volunteer", "traffic"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "We make our community great when we all help." }
    ]
  }
};

/* ---------- wire unit 2 into the app ---------- */
Object.assign(LESSONS, U2_LESSONS);
UNITS.push({
  n: 2, ready: true, color: "mint", icon: "community",
  en: "My Community", ar: "مجتمعي",
  lessons: ["u2l1", "u2l2", "u2l3", "u2l4", "u2l5", "u2l6", "u2l7", "u2l8", "u2l9"]
});

BANK.groups.push(
  {
    id: "u2q1", n: 7, back: "#/bank", kicker: "الوحدة 2 · تدريب 1",
    en: "Helping the Community", ar: "مساعدة المجتمع",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Ali likes to ___ clothes for poor people.", options: ["feed", "collect", "clean", "plant"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Ali has ___ sisters.", options: ["one", "two", "three", "no"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Farida and Habiba clean the street every ___.", options: ["Friday", "Monday", "Sunday", "Tuesday"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: They ___ trees in the park.", options: ["plant", "collect", "feed", "help"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: I ___ clothes and give them to people who need them.", options: ["plant", "sleep", "collect", "help"], ans: 2 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: It is important to help our ___.", options: ["neighbours", "toys", "clothes", "bins"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Many people like to ___ at the community park.", options: ["volunteer", "plant", "collect", "give"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We will go to the ___ to help the environment.", options: ["school", "community park", "house", "shop"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Soad is a kind girl. She likes to ___ animals.", options: ["write", "feed", "collect", "plant"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: When we all help, we make our community ___.", options: ["dirty", "great", "slow", "small"], ans: 1 }
    ]
  },
  {
    id: "u2q2", n: 8, back: "#/bank", kicker: "الوحدة 2 · تدريب 2",
    en: "Present Simple: Negative and Questions", ar: "النفي والسؤال",
    quiz: [
      { type: "letter", prompt: "اختر الصيغة الصحيحة: ___ Sally like ice-cream?", options: ["Do", "Does", "Is", "Are"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: We ___ English every day.", options: ["studies", "study", "studying", "studied"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: ___ Adam go to school on foot?", options: ["Do", "Does", "Is", "Are"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: Ali ___ eat unhealthy food.", options: ["don't", "doesn't", "isn't", "aren't"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: The farmers ___ feed the animals every day.", options: ["don't", "doesn't", "isn't", "aren't"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: ___ is very bad near schools in the morning.", options: ["Traffic", "Trash", "Bins", "Buses"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Our community has many ___.", options: ["problems", "bins", "schools", "buses"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Please put the trash in the ___.", options: ["bin", "bus", "street", "park"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Use the ___ instead of cars.", options: ["school bus", "bin", "basket", "bike"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We should ___ or cycle for short distances.", options: ["walk", "sleep", "drive", "run"], ans: 0 }
    ]
  },
  {
    id: "u2q3", n: 9, back: "#/bank", kicker: "الوحدة 2 · تدريب 3",
    en: "My Culture: Egypt's Regions", ar: "ثقافتي: أقاليم مصر",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Upper Egypt is in the ___ of Egypt.", options: ["north", "south", "east", "west"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: People in Upper Egypt celebrate ___.", options: ["the sugar cane harvest", "the Spring Festival", "the cotton harvest", "the rice festival"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The houses in Nubia ___.", options: ["are made of glass", "have special designs", "are very tall", "are built underwater"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Egyptians are proud of their ___.", options: ["culture", "songs", "carpets", "factories"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: In the Delta, farmers grow rice and ___.", options: ["cotton", "sugar cane", "pottery", "dates"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: People in the Delta celebrate the ___ Festival.", options: ["Spring", "Sugar", "Cotton", "Rice"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Men in Upper Egypt wear ___.", options: ["galabeyas", "suits", "shorts", "coats"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: In Upper Egypt, women weave colourful ___ by hand.", options: ["carpets", "bins", "buses", "books"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Families in Upper Egypt sing traditional ___.", options: ["songs", "letters", "posters", "diaries"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Egypt has ___ special regions.", options: ["two", "three", "four", "five"], ans: 0 }
    ]
  },
  {
    id: "u2q4", n: 10, back: "#/bank", kicker: "الوحدة 2 · تدريب 4",
    en: "Helping and Sharing", ar: "نساعد ونتشارك",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Hana ___ flowers in the park.", options: ["helps", "plants", "feeds", "volunteers"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: They ___ to help in the park.", options: ["clean", "help", "volunteer", "collect"], ans: 2 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: In Upper Egypt, we grow ___.", options: ["cotton", "rice", "wheat", "sugar cane"], ans: 3 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Noha ___ wash her car every day.", options: ["don't", "isn't", "aren't", "doesn't"], ans: 3 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: ___ you like sweets?", options: ["Is", "Do", "Does", "Are"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Farida ___ cats in the street every morning.", options: ["feeds", "feed", "feeding", "fed"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: In the Delta, we grow ___.", options: ["dates", "cactus", "rice", "sugar cane"], ans: 2 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We ___ wash our car every day.", options: ["don't", "isn't", "aren't", "doesn't"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: ___ she like mango?", options: ["Is", "Do", "Does", "Are"], ans: 2 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: I go to school by ___.", options: ["bus", "bin", "basket", "book"], ans: 0 }
    ]
  },
  {
    id: "u2q5", n: 11, back: "#/bank", kicker: "الوحدة 2 · تدريب 5",
    en: "Sounds and Prefixes", ar: "الأصوات والسوابق",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Which word starts with the /f/ sound?", options: ["van", "violin", "flag", "vase"], ans: 2 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Which word starts with the /v/ sound?", options: ["fish", "van", "father", "flower"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Which word has the /f/ sound?", options: ["vase", "violin", "factory", "van"], ans: 2 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Hala ___ dirty places.", options: ["like", "doesn't like", "don't like", "liking"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: It is ___ to drive fast.", options: ["legal", "illegal", "like", "dislike"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Ahmed ___ after eating all the sweets.", options: ["appears", "disappears", "appear", "appearing"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The verb \"make\" has an ___ past form.", options: ["regular", "irregular", "illegal", "dishonest"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: He is ___ because he forgot his keys and did not say.", options: ["responsible", "irresponsible", "honest", "logical"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: I ___ loud noise.", options: ["like", "dislike", "legal", "regular"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: What Omar says is ___. It doesn't make sense.", options: ["illogical", "logical", "honest", "legal"], ans: 0 }
    ]
  },
  {
    id: "u2q6", n: 12, back: "#/bank", kicker: "الوحدة 2 · تدريب 6",
    en: "Unit 2 Review", ar: "مراجعة الوحدة 2",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: You should throw trash in the ___.", options: ["book", "bin", "pen", "pin"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: It is ___ to smoke here.", options: ["legal", "illegal", "like", "dislike"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: ___ you study English every day?", options: ["Are", "Does", "Do", "Is"], ans: 2 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: He ___ go to school by bus.", options: ["isn't", "aren't", "do", "doesn't"], ans: 3 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: They ___ the street on Sundays.", options: ["feed", "clean", "help", "collect"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The school bus helps ___ traffic.", options: ["reduce", "increase", "plant", "work"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Traffic is bad ___ schools in the morning.", options: ["near", "away", "in", "on"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The cat always ___ after eating all the food.", options: ["appears", "disappears", "dislikes", "likes"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: She ___ cats in the street every day.", options: ["walks", "sleeps", "feeds", "wears"], ans: 2 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: My old school still ___ today.", options: ["plays", "stands", "writes", "does"], ans: 1 }
    ]
  }
);
