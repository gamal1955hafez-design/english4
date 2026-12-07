/* ============================================================
   Unit 5 · Different Jobs — lessons and assessments
   Written from the Ministry book (unit 5, pages 79-94).
   Every picture is drawn in art5.js.
   ============================================================ */

const U5_LESSONS = {

  /* ======================= UNIT 5 · LESSON 1 ======================= */
  u5l1: {
    id: "u5l1", unit: 5, n: 1, kind: "talk", color: "coral",
    en: "When I Grow Up...", ar: "عندما أكبر...", icon: "doctor",
    goals: [
      "أسمع حوارًا بين المعلمة وتلاميذها عن المهن وأفهمه.",
      "أسمّي المهن: doctor · nurse · teacher · engineer · firefighter · police officer.",
      "أقول ماذا يلبس كل شخص في عمله وماذا يفعل."
    ],
    dialog: [
      { who: "Ms. Hala", en: "Good morning, dear students! Let's talk about your costumes.", ar: "صباح الخير يا طلابي الأعزاء! لنتحدث عن أزيائكم." },
      { who: "Sara", en: "I'm a doctor. I wear a white coat.", ar: "أنا طبيبة. أرتدي معطفًا أبيض." },
      { who: "Ms. Hala", en: "What do you do at your job?", ar: "ماذا تفعلين في عملك؟" },
      { who: "Sara", en: "I help sick people and check their health.", ar: "أساعد المرضى وأفحص صحتهم." },
      { who: "Ali", en: "I'm an engineer. I wear a yellow helmet.", ar: "أنا مهندس. أرتدي خوذة صفراء." },
      { who: "Ms. Hala", en: "What do you do at your job?", ar: "ماذا تفعل في عملك؟" },
      { who: "Ali", en: "I design new buildings.", ar: "أصمم مبانٍ جديدة." },
      { who: "Talia", en: "I'm a nurse. I wear a blue uniform.", ar: "أنا ممرضة. أرتدي زيًا أزرق." },
      { who: "Ms. Hala", en: "What do you do at your job?", ar: "ماذا تفعلين في عملك؟" },
      { who: "Talia", en: "I help the doctors and care for the patients.", ar: "أساعد الأطباء وأعتني بالمرضى." },
      { who: "Omar", en: "I'm a firefighter. I wear a helmet and a thick jacket.", ar: "أنا رجل إطفاء. أرتدي خوذة وسترة سميكة." },
      { who: "Ms. Hala", en: "What do you do at your job?", ar: "ماذا تفعل في عملك؟" },
      { who: "Omar", en: "I stop fires and save people.", ar: "أطفئ الحرائق وأنقذ الناس." },
      { who: "Ms. Hala", en: "All your jobs are really important. Well done!", ar: "كل مهنكم مهمة حقًا. أحسنتم!" }
    ],
    vocab: [
      { w: "doctor", syl: ["doc", "tor"], ar: "طبيب", art: "doctor" },
      { w: "nurse", syl: ["nurse"], ar: "ممرضة", art: "nurse" },
      { w: "teacher", syl: ["teach", "er"], ar: "معلّم", art: "teacher" },
      { w: "engineer", syl: ["en", "gi", "neer"], ar: "مهندس", art: "engineer" },
      { w: "firefighter", syl: ["fire", "fight", "er"], ar: "رجل إطفاء", art: "firefighter" },
      { w: "police officer", syl: ["po", "lice of", "fi", "cer"], ar: "شرطي", art: "policeOfficer" }
    ],
    phrases: [
      { en: "A doctor wears a white coat.", ar: "الطبيب يرتدي معطفًا أبيض." },
      { en: "An engineer wears a yellow helmet.", ar: "المهندس يرتدي خوذة صفراء." },
      { en: "A nurse wears a blue uniform.", ar: "الممرضة ترتدي زيًا أزرق." },
      { en: "A firefighter stops fires and saves people.", ar: "رجل الإطفاء يطفئ الحرائق وينقذ الناس." },
      { en: "A police officer wears a blue uniform and a cap.", ar: "الشرطي يرتدي زيًا أزرق وطاقية." }
    ],
    video: [
      { art: "doctor", cap: "I'm a doctor. I wear a white coat.", ar: "أنا طبيب. أرتدي معطفًا أبيض.", say: [{ t: "I'm a doctor. I wear a white coat.", lang: "en", rate: 0.85 }, { t: "أنا طبيب. أرتدي معطفًا أبيض.", lang: "ar" }], hold: 4200 },
      { art: "nurse", cap: "I'm a nurse. I care for the patients.", ar: "أنا ممرضة. أعتني بالمرضى.", say: [{ t: "I'm a nurse. I care for the patients.", lang: "en", rate: 0.85 }, { t: "أنا ممرضة. أعتني بالمرضى.", lang: "ar" }], hold: 4200 },
      { art: "engineer", cap: "I'm an engineer. I design new buildings.", ar: "أنا مهندس. أصمم مبانٍ جديدة.", say: [{ t: "I'm an engineer. I design new buildings.", lang: "en", rate: 0.85 }, { t: "أنا مهندس. أصمم مبانٍ جديدة.", lang: "ar" }], hold: 4400 },
      { art: "firefighter", cap: "I'm a firefighter. I stop fires and save people.", ar: "أنا رجل إطفاء. أطفئ الحرائق وأنقذ الناس.", say: [{ t: "I'm a firefighter. I stop fires and save people.", lang: "en", rate: 0.85 }, { t: "أنا رجل إطفاء. أطفئ الحرائق وأنقذ الناس.", lang: "ar" }], hold: 4800 },
      { art: "policeOfficer", cap: "A police officer protects the people.", ar: "الشرطي يحمي الناس.", say: [{ t: "A police officer protects the people.", lang: "en", rate: 0.85 }, { t: "الشرطي يحمي الناس.", lang: "ar" }], hold: 4000 }
    ],
    quiz: [
      { type: "word", prompt: "من يرتدي معطفًا أبيض ويعالج المرضى؟", art: "doctor", options: ["doctor", "engineer"], ans: 0 },
      { type: "word", prompt: "من يرتدي خوذة صفراء ويصمم المباني؟", art: "engineer", options: ["engineer", "nurse"], ans: 0 },
      { type: "word", prompt: "من يطفئ الحرائق وينقذ الناس؟", art: "firefighter", options: ["firefighter", "teacher"], ans: 0 },
      { type: "word", prompt: "من يرتدي زيًا أزرق وطاقية ويحمي الناس؟", art: "policeOfficer", options: ["police officer", "doctor"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "nurse", label: "nurse", ans: true },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "teacher", label: "firefighter", ans: false },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "doctor", w: "doctor" }, { art: "firefighter", w: "firefighter" }, { art: "teacher", w: "teacher" }] },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "engineer", say: "engineer", options: ["engineer", "nurse"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A nurse helps the doctors and the ___.", options: ["patients", "trains", "plants"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "All jobs are important." }
    ]
  },

  /* ======================= UNIT 5 · LESSON 2 ======================= */
  u5l2: {
    id: "u5l2", unit: 5, n: 2, kind: "reading", color: "mint",
    en: "Four Amazing Jobs", ar: "أربع مهن مدهشة", icon: "camera",
    goals: [
      "أقرأ نصًا عن أربع مهن مختلفة وأفهمه.",
      "أعرف معاني: mentor · wildlife photographer · puppets · voice-over actor.",
      "أقول أي مهنة أحبها ولماذا."
    ],
    text: {
      title: "Four Amazing Jobs",
      ar: "أربع مهن مدهشة — كل واحد يساعد الناس بطريقته.",
      lines: [
        "Noha is a mentor at our school.",
        "She helps shy students speak in front of the class.",
        "Amr is a wildlife photographer.",
        "He takes pictures of wild animals in nature.",
        "He needs a camera to do his job, and he waits a long time for the best photo.",
        "His job is dangerous but very interesting.",
        "Salma makes puppets, and her puppets tell stories to children.",
        "Adel is a voice-over actor.",
        "People hear his voice on the radio and on cartoons, but they do not see his face.",
        "All four people love their jobs because they help others."
      ]
    },
    vocab: [
      { w: "mentor", syl: ["men", "tor"], ar: "مرشد", art: "teacher" },
      { w: "photographer", syl: ["pho", "tog", "ra", "pher"], ar: "مصوّر", art: "camera" },
      { w: "wildlife", syl: ["wild", "life"], ar: "الحياة البرية", art: "leopard" },
      { w: "puppets", syl: ["pup", "pets"], ar: "عرائس", art: "puppet" },
      { w: "voice-over actor", syl: ["voice-o", "ver ac", "tor"], ar: "ممثل صوتي", art: "microphone" }
    ],
    phrases: [
      { en: "Noha helps shy students speak in front of the class.", ar: "نُهى تساعد الطلاب الخجولين على التحدث أمام الفصل." },
      { en: "Amr takes pictures of wild animals.", ar: "عمرو يلتقط صورًا للحيوانات البرية." },
      { en: "Salma's puppets tell stories to children.", ar: "عرائس سلمى تحكي القصص للأطفال." },
      { en: "We hear Adel's voice on the radio.", ar: "نسمع صوت عادل في الراديو." }
    ],
    video: [
      { art: "teacher", cap: "Noha is a mentor. She helps shy students.", ar: "نُهى مرشدة. تساعد الطلاب الخجولين.", say: [{ t: "Noha is a mentor. She helps shy students.", lang: "en", rate: 0.85 }, { t: "نُهى مرشدة. تساعد الطلاب الخجولين.", lang: "ar" }], hold: 4400 },
      { art: "camera", cap: "Amr takes pictures with his camera.", ar: "عمرو يلتقط الصور بكاميرته.", say: [{ t: "Amr takes pictures with his camera.", lang: "en", rate: 0.85 }, { t: "عمرو يلتقط الصور بكاميرته.", lang: "ar" }], hold: 4000 },
      { art: "puppet", cap: "Salma makes puppets that tell stories.", ar: "سلمى تصنع عرائس تحكي القصص.", say: [{ t: "Salma makes puppets that tell stories.", lang: "en", rate: 0.85 }, { t: "سلمى تصنع عرائس تحكي القصص.", lang: "ar" }], hold: 4200 },
      { art: "microphone", cap: "Adel is a voice-over actor.", ar: "عادل ممثل صوتي.", say: [{ t: "Adel is a voice-over actor.", lang: "en", rate: 0.85 }, { t: "عادل ممثل صوتي.", lang: "ar" }], hold: 3800 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Noha helps ___ students speak.", options: ["shy", "sick", "tall"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Amr needs a ___ to do his job.", options: ["camera", "ladder", "flute"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Salma makes ___ that tell stories.", options: ["puppets", "cakes", "cars"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We hear Adel's voice on the ___.", options: ["radio", "road", "roof"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن مصوّر؟", art: "camera", options: ["photographer", "puppets"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن ممثل صوتي؟", art: "microphone", options: ["voice-over actor", "mentor"], ans: 0 },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: Amr has a safe job.", label: "Amr has a safe job.", ans: false },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: Salma makes puppets tell stories.", label: "Salma makes puppets tell stories.", ans: true },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "camera", w: "photographer" }, { art: "puppet", w: "puppets" }, { art: "microphone", w: "voice" }] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "All four people love their jobs." }
    ]
  },

  /* ======================= UNIT 5 · LESSON 3 ======================= */
  u5l3: {
    id: "u5l3", unit: 5, n: 3, kind: "grammar", color: "sun",
    en: "Superlative Adjectives", ar: "صفات التفضيل", icon: "star",
    goals: [
      "أستخدم صفات التفضيل للمقارنة بين أكثر من شيئين.",
      "أضيف -est أو -st أو أضاعف الحرف الساكن.",
      "أحوّل happy إلى happiest و good إلى best."
    ],
    grammar: {
      title: "Superlative Adjectives — صفات التفضيل",
      rule: [
        "نستخدم صفة التفضيل لنقول إن شيئًا هو الأعلى في مجموعة.",
        "غالبًا نضيف est إلى نهاية الصفة: tall تصبح the tallest.",
        "إذا انتهت الصفة بحرف متحرك وحرف ساكن نضاعف الساكن: big تصبح the biggest.",
        "إذا انتهت الصفة بحرف e نضيف st فقط: nice تصبح the nicest.",
        "إذا انتهت الصفة بحرف ساكن ثم y نحوّلها إلى i ونضيف est: happy تصبح the happiest.",
        "صفات شاذة: good تصبح the best · bad تصبح the worst."
      ],
      examples: [
        "This tree is the tallest tree in the park.",
        "I find the biggest lions in the zoo.",
        "Mona is the nicest friend I have.",
        "Nora is the happiest girl in the class.",
        "He is the best firefighter in our city."
      ]
    },
    vocab: [
      { w: "tallest", syl: ["tal", "lest"], ar: "الأطول", art: "giraffe" },
      { w: "biggest", syl: ["big", "gest"], ar: "الأكبر", art: "elephant" },
      { w: "nicest", syl: ["ni", "cest"], ar: "الأطيب", art: "flower" },
      { w: "happiest", syl: ["hap", "pi", "est"], ar: "الأسعد", art: "friends" },
      { w: "best", syl: ["best"], ar: "الأفضل", art: "star" }
    ],
    phrases: [
      { en: "The giraffe is the tallest animal in the zoo.", ar: "الزرافة أطول حيوان في حديقة الحيوان." },
      { en: "The elephant is the biggest animal on land.", ar: "الفيل أكبر حيوان على الأرض." },
      { en: "Sami is the best carpenter in the village.", ar: "سامي أفضل نجار في القرية." }
    ],
    video: [
      { art: "giraffe", cap: "The giraffe is the tallest animal.", ar: "الزرافة أطول حيوان.", say: [{ t: "The giraffe is the tallest animal.", lang: "en", rate: 0.85 }, { t: "الزرافة أطول حيوان.", lang: "ar" }], hold: 4000 },
      { art: "elephant", cap: "The elephant is the biggest land animal.", ar: "الفيل أكبر حيوان على الأرض.", say: [{ t: "The elephant is the biggest land animal.", lang: "en", rate: 0.85 }, { t: "الفيل أكبر حيوان على الأرض.", lang: "ar" }], hold: 4400 },
      { art: "flower", cap: "This is the nicest flower in the garden.", ar: "هذه أجمل زهرة في الحديقة.", say: [{ t: "This is the nicest flower in the garden.", lang: "en", rate: 0.85 }, { t: "هذه أجمل زهرة في الحديقة.", lang: "ar" }], hold: 4400 },
      { art: "star", cap: "Omar is the best firefighter in our city.", ar: "عمر أفضل رجل إطفاء في مدينتنا.", say: [{ t: "Omar is the best firefighter in our city.", lang: "en", rate: 0.85 }, { t: "عمر أفضل رجل إطفاء في مدينتنا.", lang: "ar" }], hold: 4600 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: My grandpa is the ___ person I know.", options: ["wisest", "wiser", "wise"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Ahmed told us the ___ story at the party.", options: ["funniest", "funnier", "funny"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: August is the ___ month of the year.", options: ["hottest", "hotter", "hot"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: This is the ___ box in the room.", options: ["biggest", "bigger", "big"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: She is the ___ mentor.", options: ["kindest", "kinder", "kind"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن tallest؟", art: "giraffe", options: ["tallest", "biggest"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "elephant", label: "biggest", ans: true },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "giraffe", w: "tallest" }, { art: "elephant", w: "biggest" }, { art: "star", w: "best" }] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "He is the best firefighter in our city." }
    ]
  },

  /* ======================= UNIT 5 · LESSON 4 ======================= */
  u5l4: {
    id: "u5l4", unit: 5, n: 4, kind: "reading", color: "purple",
    en: "The Last House", ar: "البيت الأخير", icon: "house",
    goals: [
      "أقرأ قصة سامي النجار وأفهمها.",
      "أعرف معاني: carpenter · skilled · weak · promise.",
      "أقول لماذا يجب أن نعمل بإتقان دائمًا."
    ],
    text: {
      title: "The Last House",
      ar: "البيت الأخير — قصة عن العمل بإتقان.",
      lines: [
        "Sami was a skilled carpenter who lived in a quiet village.",
        "For many years, he built strong houses and beautiful furniture.",
        "People admired his work, and some travelled from far away to see his chairs and tables.",
        "After a lifetime of hard work, Sami grew tired and decided to rest.",
        "Before he could retire, the king came to him with a request.",
        "Please build one last house, the king said. It will be your gift to the village.",
        "Sami agreed, but his heart was not in it.",
        "He used weak wood, and he did not check the windows or the doors.",
        "The windows did not fit, and the doors were crooked.",
        "When the house was finished, the king smiled and said: This house is for you, Sami.",
        "Sami stood in shock, and his face turned red with regret.",
        "From that day on, he promised to always give his best, and he repaired the house board by board."
      ]
    },
    vocab: [
      { w: "carpenter", syl: ["car", "pen", "ter"], ar: "نجار", art: "carpenter" },
      { w: "skilled", syl: ["skilled"], ar: "ماهر", art: "nail" },
      { w: "wood", syl: ["wood"], ar: "خشب", art: "tree" },
      { w: "house", syl: ["house"], ar: "بيت", art: "house" },
      { w: "king", syl: ["king"], ar: "ملك", art: "king" },
      { w: "promise", syl: ["pro", "mise"], ar: "يَعِد", art: "shakeHands" }
    ],
    phrases: [
      { en: "Sami was a skilled carpenter.", ar: "كان سامي نجارًا ماهرًا." },
      { en: "He used weak wood, so the house was not strong.", ar: "استخدم خشبًا ضعيفًا، فلم يكن البيت قويًا." },
      { en: "He promised to always give his best.", ar: "وعد أن يبذل أقصى ما عنده دائمًا." }
    ],
    video: [
      { art: "carpenter", cap: "Sami was a skilled carpenter.", ar: "كان سامي نجارًا ماهرًا.", say: [{ t: "Sami was a skilled carpenter.", lang: "en", rate: 0.85 }, { t: "كان سامي نجارًا ماهرًا.", lang: "ar" }], hold: 4000 },
      { art: "tree", cap: "He used weak wood for the last house.", ar: "استخدم خشبًا ضعيفًا في البيت الأخير.", say: [{ t: "He used weak wood for the last house.", lang: "en", rate: 0.85 }, { t: "استخدم خشبًا ضعيفًا في البيت الأخير.", lang: "ar" }], hold: 4400 },
      { art: "king", cap: "The king gave the house to Sami.", ar: "أهدى الملك البيت إلى سامي.", say: [{ t: "The king gave the house to Sami.", lang: "en", rate: 0.85 }, { t: "أهدى الملك البيت إلى سامي.", lang: "ar" }], hold: 4200 },
      { art: "shakeHands", cap: "He promised to always give his best.", ar: "وعد أن يبذل أقصى ما عنده دائمًا.", say: [{ t: "He promised to always give his best.", lang: "en", rate: 0.85 }, { t: "وعد أن يبذل أقصى ما عنده دائمًا.", lang: "ar" }], hold: 4400 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Sami was a skilled ___.", options: ["carpenter", "doctor", "pilot"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The king asked Sami to build ___.", options: ["one last house", "a new school", "a boat"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Sami used ___ wood to build the house.", options: ["weak", "strong", "new"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The house was a gift for ___.", options: ["Sami", "the king", "the village"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن carpenter؟", art: "carpenter", options: ["carpenter", "king"], ans: 0 },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: The doors were straight and strong.", label: "The doors were straight and strong.", ans: false },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: Sami repaired the house at the end.", label: "Sami repaired the house at the end.", ans: true },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "carpenter", w: "carpenter" }, { art: "house", w: "house" }, { art: "king", w: "king" }] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Always give your best, even when no one is watching." }
    ]
  },

  /* ======================= UNIT 5 · LESSON 5 ======================= */
  u5l5: {
    id: "u5l5", unit: 5, n: 5, kind: "phonics", color: "mint",
    en: "Phonics: Silent e", ar: "الصوتيات: حرف e الصامت", icon: "cube",
    goals: [
      "أعرف أن حرف e في نهاية الكلمة يجعل الحركة قبله طويلة.",
      "أقرأ كلمات بها e صامتة: cube · slide · stone · gate · rope · flute · face · nine.",
      "أكتب كلمة أخرى بنفس الصوت الطويل."
    ],
    vocab: [
      { w: "cube", syl: ["cube"], ar: "مكعب", art: "cube" },
      { w: "slide", syl: ["slide"], ar: "زحليقة", art: "slide" },
      { w: "stone", syl: ["stone"], ar: "حجر", art: "stone" },
      { w: "gate", syl: ["gate"], ar: "بوابة", art: "gate" },
      { w: "rope", syl: ["rope"], ar: "حبل", art: "rope" },
      { w: "flute", syl: ["flute"], ar: "ناي", art: "flute" },
      { w: "face", syl: ["face"], ar: "وجه", art: "face" },
      { w: "nine", syl: ["nine"], ar: "تسعة", art: "count9" }
    ],
    phrases: [
      { en: "The silent e at the end makes the vowel long.", ar: "حرف e الصامت في النهاية يجعل الحركة طويلة." },
      { en: "I play on the slide in the park.", ar: "ألعب على الزحليقة في الحديقة." },
      { en: "My sister can play the flute.", ar: "أختي تستطيع العزف على الناي." }
    ],
    video: [
      { art: "slide", cap: "I play on the slide in the park.", ar: "ألعب على الزحليقة في الحديقة.", say: [{ t: "I play on the slide in the park.", lang: "en", rate: 0.8 }, { t: "ألعب على الزحليقة في الحديقة.", lang: "ar" }], hold: 4200 },
      { art: "gate", cap: "My house has a very big gate.", ar: "بيتي له بوابة كبيرة جدًا.", say: [{ t: "My house has a very big gate.", lang: "en", rate: 0.8 }, { t: "بيتي له بوابة كبيرة جدًا.", lang: "ar" }], hold: 4000 },
      { art: "flute", cap: "My sister can play the flute.", ar: "أختي تستطيع العزف على الناي.", say: [{ t: "My sister can play the flute.", lang: "en", rate: 0.8 }, { t: "أختي تستطيع العزف على الناي.", lang: "ar" }], hold: 4000 },
      { art: "cube", cap: "This is a cube.", ar: "هذا مكعب.", say: [{ t: "This is a cube.", lang: "en", rate: 0.8 }, { t: "هذا مكعب.", lang: "ar" }], hold: 3200 },
      { art: "rope", cap: "The rope is long and strong.", ar: "الحبل طويل وقوي.", say: [{ t: "The rope is long and strong.", lang: "en", rate: 0.8 }, { t: "الحبل طويل وقوي.", lang: "ar" }], hold: 3600 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الكلمة التي بها حركة طويلة:", options: ["slide", "sit", "pin"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي بها e صامتة:", options: ["gate", "bag", "bat"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي تنتهي بحرف e صامت:", options: ["stone", "stop", "sun"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن cube؟", art: "cube", options: ["cube", "stone"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن flute؟", art: "flute", options: ["flute", "rope"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "gate", label: "gate", ans: true },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "slide", label: "rope", ans: false },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "cube", w: "cube" }, { art: "slide", w: "slide" }, { art: "stone", w: "stone" }] },
      { type: "missing", prompt: "اكتب الحرف الناقص في الكلمة", art: "rope", word: "rope", idx: 3 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "My sister can play the flute." }
    ]
  },

  /* ======================= UNIT 5 · LESSON 6 ======================= */
  u5l6: {
    id: "u5l6", unit: 5, n: 6, kind: "reading", color: "purple",
    en: "Heroes Who Fight Fires", ar: "أبطال يكافحون النار", icon: "fireTruck",
    goals: [
      "أقرأ نصًا حقيقيًا عن رجل إطفاء وأفهمه.",
      "أعرف معاني: uniform · helmet · fire truck · ladder · protect.",
      "أقول لماذا يعتبر رجل الإطفاء بطلًا حقيقيًا."
    ],
    text: {
      title: "Heroes Who Fight Fires",
      ar: "أبطال يكافحون النار — نص حقيقي عن رجل إطفاء.",
      lines: [
        "My neighbour, Omar, is a firefighter at our local fire station.",
        "He wears a thick protective uniform with bright yellow stripes and a heavy helmet.",
        "Every day at the station, he checks his equipment and keeps the big red fire truck ready.",
        "He also makes sure everything is clean and in the right place.",
        "When the alarm rings, he quickly puts on his equipment and rides the truck with his team.",
        "He uses special tools like water hoses, ladders and oxygen tanks to fight fires and save people.",
        "Omar says the part he likes most about his job is saving lives and protecting our community.",
        "The work is dangerous, but he is proud to be a firefighter.",
        "He likes helping others and making a difference."
      ]
    },
    vocab: [
      { w: "firefighter", syl: ["fire", "fight", "er"], ar: "رجل إطفاء", art: "firefighter" },
      { w: "helmet", syl: ["hel", "met"], ar: "خوذة", art: "helmet" },
      { w: "fire truck", syl: ["fire truck"], ar: "سيارة إطفاء", art: "fireTruck" },
      { w: "ladder", syl: ["lad", "der"], ar: "سلم", art: "ladder" },
      { w: "uniform", syl: ["u", "ni", "form"], ar: "زي رسمي", art: "vest" },
      { w: "protect", syl: ["pro", "tect"], ar: "يحمي", art: "protect" }
    ],
    phrases: [
      { en: "He wears a thick uniform and a heavy helmet.", ar: "يرتدي زيًا سميكًا وخوذة ثقيلة." },
      { en: "He keeps the big red fire truck ready.", ar: "يبقي سيارة الإطفاء الحمراء الكبيرة جاهزة." },
      { en: "He uses water hoses and ladders to fight fires.", ar: "يستخدم خراطيم المياه والسلالم لمكافحة الحرائق." },
      { en: "The work is dangerous, but he is proud of it.", ar: "العمل خطير، لكنه فخور به." }
    ],
    video: [
      { art: "fireTruck", cap: "The big red fire truck is always ready.", ar: "سيارة الإطفاء الحمراء الكبيرة جاهزة دائمًا.", say: [{ t: "The big red fire truck is always ready.", lang: "en", rate: 0.85 }, { t: "سيارة الإطفاء الحمراء الكبيرة جاهزة دائمًا.", lang: "ar" }], hold: 4600 },
      { art: "helmet", cap: "He wears a heavy helmet.", ar: "يرتدي خوذة ثقيلة.", say: [{ t: "He wears a heavy helmet.", lang: "en", rate: 0.85 }, { t: "يرتدي خوذة ثقيلة.", lang: "ar" }], hold: 3600 },
      { art: "ladder", cap: "He uses a ladder to reach high windows.", ar: "يستخدم سلمًا للوصول إلى النوافذ العالية.", say: [{ t: "He uses a ladder to reach high windows.", lang: "en", rate: 0.85 }, { t: "يستخدم سلمًا للوصول إلى النوافذ العالية.", lang: "ar" }], hold: 4600 },
      { art: "protect", cap: "Firefighters protect our community.", ar: "رجال الإطفاء يحمون مجتمعنا.", say: [{ t: "Firefighters protect our community.", lang: "en", rate: 0.85 }, { t: "رجال الإطفاء يحمون مجتمعنا.", lang: "ar" }], hold: 4000 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Omar is a ___.", options: ["firefighter", "farmer", "pilot"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: He wears a thick uniform with yellow ___.", options: ["stripes", "shoes", "hats"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: When the alarm rings, he rides the ___.", options: ["fire truck", "bus", "bike"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: He uses water hoses and ___ to fight fires.", options: ["ladders", "pencils", "plates"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن fire truck؟", art: "fireTruck", options: ["fire truck", "ladder"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن helmet؟", art: "helmet", options: ["helmet", "vest"], ans: 0 },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: Omar's job is safe and easy.", label: "Omar's job is safe and easy.", ans: false },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: He checks his equipment every day.", label: "He checks his equipment every day.", ans: true },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "fireTruck", w: "fire truck" }, { art: "helmet", w: "helmet" }, { art: "ladder", w: "ladder" }] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "He likes helping others and making a difference." }
    ]
  },

  /* ======================= UNIT 5 · LESSON 7 ======================= */
  u5l7: {
    id: "u5l7", unit: 5, n: 7, kind: "writing", color: "coral",
    en: "Writing: Non-Fiction", ar: "الكتابة: نص حقيقي", icon: "facts",
    goals: [
      "أعرف أن النص غير الخيالي معلوماته حقيقية.",
      "أعرف أجزاءه: جملة افتتاحية · تفاصيل حقيقية · صفات · جملة ختامية.",
      "أكتب نصًا حقيقيًا عن شخص يعمل عملًا مفيدًا."
    ],
    writing: {
      title: "Heroes Who Help Us",
      model: [
        "Heroes Who Help Us",
        "My neighbour, Omar, is a firefighter at our local fire station.",
        "He wears a thick protective uniform with bright yellow stripes.",
        "He keeps the big red fire truck clean and ready every day.",
        "When the alarm rings, he rides the truck with his team and uses special tools.",
        "The work is dangerous, but he is proud to be a firefighter.",
        "He likes helping others and making a difference."
      ],
      task: "اكتب نصًا حقيقيًا عن شخص تعرفه ويعمل عملًا مفيدًا: جملة افتتاحية تقول من هو وما عمله، ثم تفاصيل حقيقية، ثم صفات قوية تصف الزي والأدوات، ثم جملة ختامية تقول لماذا عمله مهم."
    },
    vocab: [
      { w: "non-fiction", syl: ["non-fic", "tion"], ar: "نص حقيقي", art: "facts" },
      { w: "title", syl: ["ti", "tle"], ar: "عنوان", art: "title" },
      { w: "details", syl: ["de", "tails"], ar: "تفاصيل", art: "report" },
      { w: "adjectives", syl: ["ad", "jec", "tives"], ar: "صفات", art: "pencil" },
      { w: "conclusion", syl: ["con", "clu", "sion"], ar: "خاتمة", art: "conclusion" }
    ],
    phrases: [
      { en: "Non-fiction writing tells true information.", ar: "النص غير الخيالي يقدم معلومات حقيقية." },
      { en: "Start with an introductory sentence.", ar: "ابدأ بجملة افتتاحية." },
      { en: "Use adjectives like thick, special and big.", ar: "استخدم صفات مثل سميك وخاص وكبير." },
      { en: "Finish with a closing sentence.", ar: "اختم بجملة ختامية." }
    ],
    video: [
      { art: "facts", cap: "Non-fiction writing is all true.", ar: "النص غير الخيالي كله حقيقي.", say: [{ t: "Non-fiction writing is all true.", lang: "en", rate: 0.85 }, { t: "النص غير الخيالي كله حقيقي.", lang: "ar" }], hold: 4000 },
      { art: "title", cap: "Give your text a clear title.", ar: "أعطِ نصك عنوانًا واضحًا.", say: [{ t: "Give your text a clear title.", lang: "en", rate: 0.85 }, { t: "أعطِ نصك عنوانًا واضحًا.", lang: "ar" }], hold: 4000 },
      { art: "report", cap: "Add true details about the person.", ar: "أضف تفاصيل حقيقية عن الشخص.", say: [{ t: "Add true details about the person.", lang: "en", rate: 0.85 }, { t: "أضف تفاصيل حقيقية عن الشخص.", lang: "ar" }], hold: 4400 },
      { art: "conclusion", cap: "End with a closing sentence.", ar: "اختم بجملة ختامية.", say: [{ t: "End with a closing sentence.", lang: "en", rate: 0.85 }, { t: "اختم بجملة ختامية.", lang: "ar" }], hold: 4000 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Non-fiction writing must be ___.", options: ["true", "funny", "short"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A non-fiction text starts with an ___ sentence.", options: ["introductory", "angry", "old"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Thick, special and big are ___.", options: ["adjectives", "numbers", "verbs"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The last sentence of the text is the ___.", options: ["closing sentence", "title", "picture"], ans: 0 },
      { type: "word", prompt: "أي كلمة تعني نصًا حقيقيًا؟", art: "facts", options: ["non-fiction", "story"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "title", label: "title", ans: true },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "facts", w: "non-fiction" }, { art: "title", w: "title" }, { art: "conclusion", w: "conclusion" }] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "He is proud to be a firefighter." }
    ]
  },

  /* ======================= UNIT 5 · LESSON 8 ======================= */
  u5l8: {
    id: "u5l8", unit: 5, n: 8, kind: "project", color: "purple",
    en: "Think and Create: Origami Art", ar: "فكر وابتكر: فن الأوريجامي", icon: "origami",
    goals: [
      "أعرف أن الأوريجامي فن طي الورق.",
      "أعرف الأدوات: coloured paper · scissors · glue · ruler · markers.",
      "أصنع زيًا ورقيًا لمهنة أعرفها."
    ],
    project: {
      title: "Origami Art: A Paper Uniform",
      steps: [
        "اختر مهنة تحبها: doctor · nurse · teacher · firefighter.",
        "اختر ورقة مربعة بلون زي هذه المهنة: أبيض للطبيب، أزرق للممرضة.",
        "استخدم المسطرة لتحديد الخطوط، ثم اطوِ الورقة على شكل الزي.",
        "قص ما يزيد بالمقص وضع القليل من الصمغ لتثبيت الطيات.",
        "أضف التفاصيل بالأقلام: صليب أحمر، جيب، طاقية.",
        "اعرض عملك مع زميلك، وتبادلا ملاحظات: طيّات جيدة · ألوان صحيحة · زخرفة جميلة."
      ]
    },
    vocab: [
      { w: "origami", syl: ["o", "ri", "ga", "mi"], ar: "أوريجامي", art: "origami" },
      { w: "paper", syl: ["pa", "per"], ar: "ورق", art: "poster" },
      { w: "scissors", syl: ["scis", "sors"], ar: "مقص", art: "scissors" },
      { w: "glue", syl: ["glue"], ar: "صمغ", art: "glue" },
      { w: "folds", syl: ["folds"], ar: "طيّات", art: "origami" }
    ],
    phrases: [
      { en: "Origami is the art of folding paper.", ar: "الأوريجامي فن طي الورق." },
      { en: "Pick coloured paper that matches the uniform.", ar: "اختر ورقة بلون الزي." },
      { en: "Add details with markers, like a red cross.", ar: "أضف تفاصيل بالأقلام، مثل صليب أحمر." }
    ],
    video: [
      { art: "origami", cap: "This is a paper uniform for a nurse.", ar: "هذا زي ورقي لممرضة.", say: [{ t: "This is a paper uniform for a nurse.", lang: "en", rate: 0.85 }, { t: "هذا زي ورقي لممرضة.", lang: "ar" }], hold: 4400 },
      { art: "scissors", cap: "Use scissors carefully.", ar: "استخدم المقص بحرص.", say: [{ t: "Use scissors carefully.", lang: "en", rate: 0.85 }, { t: "استخدم المقص بحرص.", lang: "ar" }], hold: 3600 },
      { art: "glue", cap: "A little glue holds the folds.", ar: "قليل من الصمغ يثبت الطيّات.", say: [{ t: "A little glue holds the folds.", lang: "en", rate: 0.85 }, { t: "قليل من الصمغ يثبت الطيّات.", lang: "ar" }], hold: 4000 }
    ],
    quiz: [
      { type: "word", prompt: "أي صورة تعبّر عن origami؟", art: "origami", options: ["origami", "scissors"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Origami is the art of folding ___.", options: ["paper", "wood", "glass"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We cut paper with ___.", options: ["scissors", "a ruler", "glue"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We stick the folds with ___.", options: ["glue", "water", "sand"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "scissors", label: "scissors", ans: true },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "origami", w: "origami" }, { art: "scissors", w: "scissors" }, { art: "glue", w: "glue" }] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Pick paper that matches the uniform." }
    ]
  },

  /* ======================= UNIT 5 · LESSON 9 ======================= */
  u5l9: {
    id: "u5l9", unit: 5, n: 9, kind: "review", color: "mint",
    en: "Quick Review", ar: "مراجعة سريعة", icon: "star",
    goals: [
      "أراجع أسماء المهن وما يفعله أصحابها.",
      "أراجع صفات التفضيل.",
      "أتحقق مما تعلمته في الوحدة."
    ],
    vocab: [
      { w: "doctor", syl: ["doc", "tor"], ar: "طبيب", art: "doctor" },
      { w: "nurse", syl: ["nurse"], ar: "ممرضة", art: "nurse" },
      { w: "firefighter", syl: ["fire", "fight", "er"], ar: "رجل إطفاء", art: "firefighter" },
      { w: "engineer", syl: ["en", "gi", "neer"], ar: "مهندس", art: "engineer" }
    ],
    phrases: [
      { en: "A doctor checks the health of sick people.", ar: "الطبيب يفحص صحة المرضى." },
      { en: "An engineer designs new buildings.", ar: "المهندس يصمم مبانٍ جديدة." },
      { en: "The elephant is the biggest land animal.", ar: "الفيل أكبر حيوان على الأرض." }
    ],
    video: [
      { art: "doctor", cap: "A doctor checks the health of sick people.", ar: "الطبيب يفحص صحة المرضى.", say: [{ t: "A doctor checks the health of sick people.", lang: "en", rate: 0.85 }, { t: "الطبيب يفحص صحة المرضى.", lang: "ar" }], hold: 4400 },
      { art: "engineer", cap: "An engineer designs new buildings.", ar: "المهندس يصمم مبانٍ جديدة.", say: [{ t: "An engineer designs new buildings.", lang: "en", rate: 0.85 }, { t: "المهندس يصمم مبانٍ جديدة.", lang: "ar" }], hold: 4200 },
      { art: "star", cap: "Sami is the best carpenter in the village.", ar: "سامي أفضل نجار في القرية.", say: [{ t: "Sami is the best carpenter in the village.", lang: "en", rate: 0.85 }, { t: "سامي أفضل نجار في القرية.", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A ___ wears a white coat and helps sick people.", options: ["doctor", "carpenter", "pilot"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A ___ designs new buildings.", options: ["engineer", "nurse", "farmer"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: I think the teacher's job is the ___ job.", options: ["nicest", "nicer", "nice"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A firefighter carries the ___ tools.", options: ["heaviest", "heavier", "heavy"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Sami built the ___ house in the village.", options: ["weakest", "weaker", "weak"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن nurse؟", art: "nurse", options: ["nurse", "doctor"], ans: 0 },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: A police officer protects the people.", label: "A police officer protects the people.", ans: true },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: A nurse designs new buildings.", label: "A nurse designs new buildings.", ans: false },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Every job is important in our life." }
    ]
  }
};

/* ---------- wire unit 5 into the app ---------- */
Object.assign(LESSONS, U5_LESSONS);
UNITS.push({
  n: 5, ready: true, color: "teal", icon: "doctor",
  en: "Different Jobs", ar: "مهن مختلفة",
  lessons: ["u5l1", "u5l2", "u5l3", "u5l4", "u5l5", "u5l6", "u5l7", "u5l8", "u5l9"]
});

BANK.groups.push(
  {
    id: "u5q1", n: 25, back: "#/bank", kicker: "الوحدة 5 · تدريب 1",
    en: "Jobs and What They Wear", ar: "المهن وما يلبسه أصحابها",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A doctor wears a white ___.", options: ["coat", "helmet", "cap", "boot"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: An engineer wears a yellow ___.", options: ["helmet", "coat", "scarf", "apron"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A nurse wears a ___ uniform.", options: ["blue", "red", "green", "black"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A firefighter wears a helmet and a ___ jacket.", options: ["thick", "thin", "short", "small"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A police officer wears a blue uniform and a ___.", options: ["cap", "coat", "belt", "vest"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A ___ helps sick people and checks their health.", options: ["doctor", "carpenter", "pilot", "farmer"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A ___ designs new buildings.", options: ["engineer", "nurse", "mentor", "driver"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "A firefighter stops fires and saves people.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "A nurse designs new buildings.", ans: false },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "All jobs are important." }
    ]
  },
  {
    id: "u5q2", n: 26, back: "#/bank", kicker: "الوحدة 5 · تدريب 2",
    en: "When I Grow Up", ar: "عندما أكبر",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Ms. Hala is talking to her students about ___.", options: ["jobs", "sports", "food", "weather"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Sara says: I help sick people and check their ___.", options: ["health", "homework", "cars", "books"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Ali is an engineer. He designs new ___.", options: ["buildings", "cakes", "shoes", "stories"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Talia helps the doctors and cares for the ___.", options: ["patients", "plants", "planes", "pens"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Omar says: I ___ fires and save people.", options: ["stop", "start", "cook", "draw"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: What does an engineer wear?", options: ["a yellow helmet", "a white coat", "a blue cap", "a red scarf"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Why is a firefighter's job important?", options: ["He saves people", "He sells food", "He paints houses", "He writes books"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Talia is a nurse and she wears a blue uniform.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Sara is a teacher.", ans: false },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "What do you want to be when you grow up?" }
    ]
  },
  {
    id: "u5q3", n: 27, back: "#/bank", kicker: "الوحدة 5 · تدريب 3",
    en: "Four Amazing Jobs", ar: "أربع مهن مدهشة",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Noha is a ___ at school.", options: ["mentor", "pilot", "farmer", "baker"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Noha helps ___ students speak in class.", options: ["shy", "tall", "hungry", "late"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Amr is a wildlife ___.", options: ["photographer", "teacher", "driver", "doctor"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Amr needs a ___ to do his job.", options: ["camera", "ladder", "flute", "hammer"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Salma makes ___ that tell stories.", options: ["puppets", "cakes", "kites", "cars"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Adel is a ___ actor.", options: ["voice-over", "film", "stage", "radio"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Amr's job is dangerous but interesting.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "We see Adel's face on television.", ans: false },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Salma's puppets tell stories to children.", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "All four people love their jobs." }
    ]
  },
  {
    id: "u5q4", n: 28, back: "#/bank", kicker: "الوحدة 5 · تدريب 4",
    en: "Superlative Adjectives", ar: "صفات التفضيل",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: This is the ___ box in the room.", options: ["biggest", "bigger", "big", "more big"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: She is the ___ mentor.", options: ["kindest", "kinder", "kind", "more kind"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Omar takes the ___ photos.", options: ["greatest", "greater", "great", "more great"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: My bag is the ___ bag.", options: ["heaviest", "heavier", "heavy", "more heavy"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Nora is the ___ girl in the class.", options: ["happiest", "happier", "happy", "more happy"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Mona is the ___ friend I have.", options: ["nicest", "nicer", "nice", "more nice"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The giraffe is the ___ animal in the zoo.", options: ["tallest", "taller", "tall", "more tall"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Sami built the ___ house in the village.", options: ["weakest", "weaker", "weak", "more weak"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "We add est to tall to make the tallest.", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "He is the best firefighter in our city." }
    ]
  },
  {
    id: "u5q5", n: 29, back: "#/bank", kicker: "الوحدة 5 · تدريب 5",
    en: "The Last House", ar: "البيت الأخير",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Sami was a ___ carpenter.", options: ["skilled", "poor", "lazy", "young"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The king asked Sami to build ___.", options: ["one last house", "a new school", "a big boat", "a long road"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Sami used ___ wood for the house.", options: ["weak", "strong", "new", "clean"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The windows did not ___.", options: ["fit", "open", "close", "shine"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The house was a gift for ___.", options: ["Sami", "the king", "the village", "the children"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Sami's face turned red with ___.", options: ["regret", "happiness", "fear", "cold"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Sami repaired the house board by ___.", options: ["board", "day", "night", "hand"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "The doors of the last house were crooked.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Sami was proud of his last house at first.", ans: false },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Always do your best, even when no one is watching." }
    ]
  },
  {
    id: "u5q6", n: 30, back: "#/bank", kicker: "الوحدة 5 · تدريب 6",
    en: "Silent e and True Texts", ar: "حرف e الصامت والنصوص الحقيقية",
    quiz: [
      { type: "letter", prompt: "اختر الكلمة التي بها e صامتة:", options: ["stone", "stop", "sun", "sock"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي بها e صامتة:", options: ["slide", "sit", "sip", "six"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي بها حركة طويلة:", options: ["rope", "rob", "rot", "rock"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي بها حركة طويلة:", options: ["flute", "fun", "fuss", "frog"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Non-fiction texts give ___ information.", options: ["true", "funny", "made-up", "secret"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A firefighter uses water ___ to fight fires.", options: ["hoses", "bowls", "cups", "bags"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Origami is the art of folding ___.", options: ["paper", "wood", "cloth", "glass"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "A silent e at the end makes the vowel long.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "In non-fiction writing we can make things up.", ans: false },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "My sister can play the flute." }
    ]
  }
);
