/* ============================================================
   English for Grade 4 — Term 1
   Content data. Units and lessons are filled from the Ministry book
   as each one is built and reviewed.
   ============================================================ */

const APP = {
  author: "Mr. Sameh Zain El-Abedin Abdel Aziz El-Halawany",
  credit: "Mr. Sameh Zain El-Abedin Abdel Aziz El-Halawany",
  phone: "01005878067",
  en: "English for Grade 4",
  ar: "الصف الرابع الابتدائي",
  term: "الترم الأول",
  year: "2025 / 2026"
};

/* ---------- Units ---------- */
const UNITS = [
  {
    n: 1, ready: true, color: "coral", icon: "eyes",
    en: "The Five Senses", ar: "الحواس الخمس",
    lessons: ["u1l1", "u1l2", "u1l3", "u1l4", "u1l5", "u1l6", "u1l7", "u1l8"]
  }
];

/* ---------- Unit tests (built after the unit's lessons) ---------- */
const UNITTESTS = {};

/* ---------- Lessons ---------- */
const LESSONS = {

  /* ======================= UNIT 1 · LESSON 1 ======================= */
  u1l1: {
    id: "u1l1", unit: 1, n: 1, kind: "talk", color: "coral",
    en: "Let's Talk About Our Senses", ar: "لنتحدث عن حواسنا", icon: "eyes",
    goals: [
      "أسمع حوارًا عن الحواس الخمس وأفهمه.",
      "أستخدم: I can see · I can hear · I can smell · I can taste · I can touch.",
      "أعرف معاني: senses · sight · hearing · smell · taste · touch"
    ],
    dialog: [
      { who: "Ms. Mona", en: "Good morning, children! What a beautiful day in the school garden.", ar: "صباح الخير يا أولاد! يا له من يوم جميل في حديقة المدرسة." },
      { who: "Sami", en: "Good morning, Ms. Mona! What will we learn today?", ar: "صباح الخير يا مس مونا! ماذا سنتعلم اليوم؟" },
      { who: "Ms. Mona", en: "Today, we will learn about our amazing senses.", ar: "اليوم سنتعلم عن حواسنا الرائعة." },
      { who: "Salma", en: "What are senses, Ms. Mona?", ar: "ما هي الحواس يا مس مونا؟" },
      { who: "Ms. Mona", en: "Senses help us understand the world around us, like sight, hearing, and smell.", ar: "الحواس تساعدنا على فهم العالم من حولنا، مثل البصر والسمع والشم." },
      { who: "Sami", en: "I can hear birds singing!", ar: "أنا أسمع العصافير تغني!" },
      { who: "Ms. Mona", en: "Yes! That is your sense of hearing. What else can we use?", ar: "نعم! هذه حاسة السمع. وما الذي نستطيع استخدامه أيضًا؟" },
      { who: "Salma", en: "I can smell the flowers and see the colorful butterflies!", ar: "أنا أشم الزهور وأرى الفراشات الملونة!" },
      { who: "Ms. Mona", en: "Excellent, Salma! Those are your senses of smell and sight. Senses also help us stay safe.", ar: "ممتاز يا سلمى! هاتان حاستا الشم والبصر. والحواس تساعدنا أيضًا على البقاء في أمان." },
      { who: "Sami", en: "Ms. Mona, how do our senses help us stay safe?", ar: "مس مونا، كيف تساعدنا حواسنا على البقاء في أمان؟" },
      { who: "Ms. Mona", en: "That is a great question, Sami! For example, if we smell smoke, we know there is a fire.", ar: "سؤال رائع يا سامي! مثلًا، إذا شممنا دخانًا نعرف أن هناك حريقًا." }
    ],
    vocab: [
      { w: "senses", syl: ["sen", "ses"], ar: "الحواس", art: "head" },
      { w: "sight", syl: ["sight"], ar: "البصر", art: "eyes" },
      { w: "hearing", syl: ["hear", "ing"], ar: "السمع", art: "ears" },
      { w: "smell", syl: ["smell"], ar: "الشم", art: "nose" },
      { w: "taste", syl: ["taste"], ar: "التذوق", art: "tongue" },
      { w: "touch", syl: ["touch"], ar: "اللمس", art: "hand" }
    ],
    phrases: [
      { en: "I can see with my eyes.", ar: "أنا أرى بعينيّ." },
      { en: "I can hear with my ears.", ar: "أنا أسمع بأذنيّ." },
      { en: "I can smell with my nose.", ar: "أنا أشم بأنفي." },
      { en: "I can taste with my tongue.", ar: "أنا أتذوق بلساني." },
      { en: "I can touch with my hands.", ar: "أنا ألمس بيديّ." }
    ],
    video: [
      { art: "eyes", cap: "I can see with my eyes.", ar: "أرى بعينيّ.", say: [{ t: "I can see with my eyes.", lang: "en", rate: .85 }, { t: "أرى بعينيّ.", lang: "ar" }], hold: 4200 },
      { art: "ears", cap: "I can hear with my ears.", ar: "أسمع بأذنيّ.", say: [{ t: "I can hear with my ears.", lang: "en", rate: .85 }, { t: "أسمع بأذنيّ.", lang: "ar" }], hold: 4200 },
      { art: "nose", cap: "I can smell with my nose.", ar: "أشم بأنفي.", say: [{ t: "I can smell with my nose.", lang: "en", rate: .85 }, { t: "أشم بأنفي.", lang: "ar" }], hold: 4200 },
      { art: "tongue", cap: "I can taste with my tongue.", ar: "أتذوق بلساني.", say: [{ t: "I can taste with my tongue.", lang: "en", rate: .85 }, { t: "أتذوق بلساني.", lang: "ar" }], hold: 4200 },
      { art: "hand", cap: "I can touch with my hands.", ar: "ألمس بيديّ.", say: [{ t: "I can touch with my hands.", lang: "en", rate: .85 }, { t: "ألمس بيديّ.", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "word", prompt: "بأي عضو نرى؟ اختر الكلمة", art: "eyes", options: ["eyes", "ears"], ans: 0 },
      { type: "word", prompt: "بأي عضو نسمع؟ اختر الكلمة", art: "ears", options: ["nose", "ears"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "nose", label: "nose", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "hand", label: "tongue", ans: false },
      { type: "match", prompt: "صِل العضو بالحاسة", pairs: [
          { art: "eyes", w: "see" }, { art: "ears", w: "hear" }, { art: "nose", w: "smell" } ] },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "tongue", say: "taste", options: ["touch", "taste"], ans: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "nose", word: "smell", idx: 1 },
      { type: "letter", prompt: "اختر الجملة الصحيحة عن الصورة", art: "eyes", options: ["I can see with my eyes.", "I can hear with my ears."], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "I can hear birds singing." }
    ]
  },

  /* ======================= UNIT 1 · LESSON 2 ======================= */
  u1l2: {
    id: "u1l2", unit: 1, n: 2, kind: "reading", color: "mint",
    en: "Healthy Habits", ar: "عادات صحية", icon: "apple",
    goals: [
      "أقرأ نصًّا عن يوم سارة وأفهمه.",
      "أجيب عن أسئلة الفهم: صح أم خطأ، واختيار من متعدد.",
      "أعرف معاني: habits · energy · sharp · brush · exercise · sleep"
    ],
    text: {
      title: "My Healthy Day",
      ar: "يومي الصحي — تقرأ سارة كيف تحافظ على صحتها كل يوم.",
      lines: [
        "Sarah is a healthy ten-year-old girl.",
        "She follows good habits every day to stay strong and healthy.",
        "In the morning, Sarah wakes up early at six o'clock.",
        "She brushes her teeth and washes her face.",
        "Next, she does some simple exercises in the garden.",
        "For breakfast, she eats healthy food and drinks orange juice.",
        "At school, Sarah drinks plenty of water between classes.",
        "In the afternoon, she does her homework first.",
        "After that, she helps her mother in the garden.",
        "For dinner, she eats lots of vegetables and fruit.",
        "In the evening, she takes a shower and brushes her teeth again.",
        "She goes to bed early at half past eight.",
        "Getting enough sleep helps her body stay healthy and her mind stay sharp."
      ]
    },
    vocab: [
      { w: "habits", syl: ["hab", "its"], ar: "عادات", art: "calendar" },
      { w: "energy", syl: ["en", "er", "gy"], ar: "طاقة", art: "sun" },
      { w: "sharp", syl: ["sharp"], ar: "حادّ (ذهن)", art: "sharpMind" },
      { w: "brush", syl: ["brush"], ar: "يُنظّف بالفرشاة", art: "toothbrush" },
      { w: "exercise", syl: ["ex", "er", "cise"], ar: "تمرين", art: "step2" },
      { w: "sleep", syl: ["sleep"], ar: "نوم", art: "bed" }
    ],
    phrases: [
      { en: "She brushes her teeth every morning.", ar: "هي تنظّف أسنانها كل صباح." },
      { en: "She does exercises in the garden.", ar: "هي تمارس التمارين في الحديقة." },
      { en: "She goes to bed early.", ar: "هي تذهب إلى النوم مبكرًا." }
    ],
    video: [
      { art: "boy", cap: "Sarah has good habits every day.", ar: "سارة لديها عادات جيدة كل يوم.", say: [{ t: "Sarah has good habits every day.", lang: "en", rate: .85 }, { t: "سارة لديها عادات جيدة كل يوم.", lang: "ar" }], hold: 4400 },
      { art: "apple", cap: "She eats healthy food for breakfast.", ar: "تأكل طعامًا صحيًا في الفطور.", say: [{ t: "She eats healthy food for breakfast.", lang: "en", rate: .85 }, { t: "تأكل طعامًا صحيًا في الفطور.", lang: "ar" }], hold: 4400 },
      { art: "play", cap: "She does exercises in the garden.", ar: "تمارس التمارين في الحديقة.", say: [{ t: "She does exercises in the garden.", lang: "en", rate: .85 }, { t: "تمارس التمارين في الحديقة.", lang: "ar" }], hold: 4400 },
      { art: "couch", cap: "She goes to bed early every night.", ar: "تذهب إلى النوم مبكرًا كل ليلة.", say: [{ t: "She goes to bed early every night.", lang: "en", rate: .85 }, { t: "تذهب إلى النوم مبكرًا كل ليلة.", lang: "ar" }], hold: 4400 }
    ],
    quiz: [
      { type: "tf", prompt: "صح أم خطأ؟", label: "Sarah wakes up late every day.", ans: false },
      { type: "tf", prompt: "صح أم خطأ؟", label: "She drinks orange juice for breakfast.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "She drinks plenty of water at school.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "She goes to bed at ten o'clock.", ans: false },
      { type: "letter", prompt: "أين تمارس سارة التمارين؟", options: ["in the garden", "in the library", "at school"], ans: 0 },
      { type: "letter", prompt: "ماذا تشرب سارة بين الحصص؟", options: ["juice", "water", "milk"], ans: 1 },
      { type: "letter", prompt: "ما الذي يساعد جسمها على البقاء صحيًّا؟", options: ["watching TV", "getting enough sleep", "eating sweets"], ans: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "sun", word: "energy", idx: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "She brushes her teeth every morning." }
    ]
  },

  /* ======================= UNIT 1 · LESSON 3 ======================= */
  u1l3: {
    id: "u1l3", unit: 1, n: 3, kind: "grammar", color: "sun",
    en: "Language in Use: Present Simple", ar: "المضارع البسيط", icon: "pencil",
    goals: [
      "أعرف متى نستخدم المضارع البسيط: العادات والروتين اليومي.",
      "أضيف s أو es أو ies مع he و she و it.",
      "أكوّن جملًا صحيحة عن يومي."
    ],
    grammar: {
      title: "Present Simple · المضارع البسيط",
      rule: [
        "نستخدم المضارع البسيط للحديث عن العادات والروتين اليومي.",
        "مع I · you · we · they والاسم الجمع: الفعل بدون إضافة.",
        "مع he · she · it والاسم المفرد: نضيف s أو es أو ies للفعل.",
        "مثال: he plays · she brushes · she carries"
      ],
      examples: [
        "Some children play sports after school.",
        "He plays football every day.",
        "He brushes his teeth every day.",
        "She carries her backpack every day.",
        "My sister studies English every day."
      ]
    },
    vocab: [
      { w: "play", syl: ["play"], ar: "يلعب", art: "play" },
      { w: "brush", syl: ["brush"], ar: "ينظّف بالفرشاة", art: "toothbrush" },
      { w: "study", syl: ["stud", "y"], ar: "يدرس", art: "desk" },
      { w: "drink", syl: ["drink"], ar: "يشرب", art: "cup" },
      { w: "carry", syl: ["car", "ry"], ar: "يحمل", art: "bag" },
      { w: "read", syl: ["read"], ar: "يقرأ", art: "book" }
    ],
    video: [
      { art: "play", cap: "I play sports after school.", ar: "ألعب الرياضة بعد المدرسة.", say: [{ t: "I play sports after school.", lang: "en", rate: .85 }, { t: "ألعب الرياضة بعد المدرسة.", lang: "ar" }], hold: 4200 },
      { art: "play", cap: "He plays football every day.", ar: "هو يلعب كرة القدم كل يوم.", say: [{ t: "He plays football every day.", lang: "en", rate: .85 }, { t: "هو يلعب كرة القدم كل يوم.", lang: "ar" }], hold: 4400 },
      { art: "toothbrush", cap: "She brushes her teeth every day.", ar: "هي تنظّف أسنانها كل يوم.", say: [{ t: "She brushes her teeth every day.", lang: "en", rate: .85 }, { t: "هي تنظّف أسنانها كل يوم.", lang: "ar" }], hold: 4400 },
      { art: "bag", cap: "She carries her backpack every day.", ar: "هي تحمل حقيبتها كل يوم.", say: [{ t: "She carries her backpack every day.", lang: "en", rate: .85 }, { t: "هي تحمل حقيبتها كل يوم.", lang: "ar" }], hold: 4400 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الصيغة الصحيحة: She ___ vitamins every morning.", options: ["take", "takes", "taking"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: My brother and I ___ TV in the evening.", options: ["watches", "watch", "watching"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: My sister ___ English every day.", options: ["study", "studies", "studying"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: The nurse ___ sick people.", options: ["help", "helps", "helping"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: I ___ water every day.", options: ["drinks", "drink", "drinking"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: She ___ her backpack to school.", options: ["carry", "carries", "carrying"], ans: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "He plays football every day." }
    ]
  },

  /* ======================= UNIT 1 · LESSON 4 ======================= */
  u1l4: {
    id: "u1l4", unit: 1, n: 4, kind: "story", color: "purple",
    en: "Story Time: Goha's Great Meal", ar: "وقت القصة · وجبة جحا الكبيرة", icon: "grandfather",
    goals: [
      "أقرأ قصة ممتعة وأفهم أحداثها.",
      "أرتّب أحداث القصة باستخدام: first · next · then · finally",
      "أستخرج الدرس المستفاد من القصة."
    ],
    text: {
      title: "Goha's Great Meal",
      ar: "قصة جحا ووجبته الكبيرة. اقرأ واستمع سطرًا سطرًا.",
      lines: [
        "Goha was a clever man who loved good food.",
        "One day, he walked past a restaurant and smelled a delicious meal.",
        "The owner of the restaurant was cooking meat and rice.",
        "Goha had no money, so he stood near the door and enjoyed the smell.",
        "The owner saw him and said, \"You must pay me for the smell of my food!\"",
        "Goha smiled and took two coins from his pocket.",
        "He shook the coins near the owner's ear and put them back.",
        "The owner shouted, \"What are you doing?\"",
        "Goha answered, \"You asked for the smell of your food, so I paid you with the sound of my money.\"",
        "The people around them laughed and the owner went back to his kitchen.",
        "From that day, Goha always said, \"A clever answer is better than an angry one.\""
      ]
    },
    vocab: [
      { w: "owner", syl: ["own", "er"], ar: "صاحب (المكان)", art: "restaurant" },
      { w: "coin", syl: ["coin"], ar: "عملة معدنية", art: "goldCoin" },
      { w: "smell", syl: ["smell"], ar: "رائحة", art: "smellNose" },
      { w: "clever", syl: ["clev", "er"], ar: "ذكي", art: "sharpMind" },
      { w: "money", syl: ["mon", "ey"], ar: "نقود", art: "goldCoin" },
      { w: "kitchen", syl: ["kitch", "en"], ar: "مطبخ", art: "kitchen" }
    ],
    phrases: [
      { en: "He smelled a delicious meal.", ar: "شمّ وجبة لذيذة." },
      { en: "Goha had no money.", ar: "لم يكن مع جحا نقود." },
      { en: "A clever answer is better than an angry one.", ar: "الإجابة الذكية أفضل من الغضب." }
    ],
    video: [
      { art: "kitchen", cap: "A restaurant owner was cooking meat and rice.", ar: "كان صاحب مطعم يطبخ لحمًا وأرزًا.", say: [{ t: "A restaurant owner was cooking meat and rice.", lang: "en", rate: .85 }, { t: "كان صاحب مطعم يطبخ لحمًا وأرزًا.", lang: "ar" }], hold: 4600 },
      { art: "nose", cap: "Goha stood near the door and enjoyed the smell.", ar: "وقف جحا قرب الباب واستمتع بالرائحة.", say: [{ t: "Goha stood near the door and enjoyed the smell.", lang: "en", rate: .85 }, { t: "وقف جحا قرب الباب واستمتع بالرائحة.", lang: "ar" }], hold: 4600 },
      { art: "circle", cap: "He shook two coins near the owner's ear.", ar: "حرّك عملتين قرب أذن صاحب المطعم.", say: [{ t: "He shook two coins near the owner's ear.", lang: "en", rate: .85 }, { t: "حرّك عملتين قرب أذن صاحب المطعم.", lang: "ar" }], hold: 4600 },
      { art: "friends", cap: "The people laughed at Goha's clever answer.", ar: "ضحك الناس من إجابة جحا الذكية.", say: [{ t: "The people laughed at Goha's clever answer.", lang: "en", rate: .85 }, { t: "ضحك الناس من إجابة جحا الذكية.", lang: "ar" }], hold: 4600 }
    ],
    quiz: [
      { type: "tf", prompt: "صح أم خطأ؟", label: "Goha had a lot of money.", ans: false },
      { type: "tf", prompt: "صح أم خطأ؟", label: "The owner wanted money for the smell of his food.", ans: true },
      { type: "letter", prompt: "ماذا فعل جحا ليدفع؟", options: ["He gave the owner two coins.", "He shook the coins near the owner's ear.", "He ran away."], ans: 1 },
      { type: "letter", prompt: "لماذا ضحك الناس؟", options: ["Because Goha was funny and clever.", "Because the food was bad.", "Because it started to rain."], ans: 0 },
      { type: "letter", prompt: "ما الدرس المستفاد من القصة؟", options: ["Money is everything.", "A clever answer is better than an angry one.", "Never eat in restaurants."], ans: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "circle", word: "coin", idx: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "A clever answer is better than an angry one." }
    ]
  },

  /* ======================= UNIT 1 · LESSON 5 ======================= */
  u1l5: {
    id: "u1l5", unit: 1, n: 5, kind: "phonics", color: "mint",
    en: "Phonics: Short and Long Vowels", ar: "الصوتيات · الحروف المتحركة القصيرة والطويلة", icon: "letterA",
    goals: [
      "أفرّق بين صوت الحرف المتحرك القصير والطويل.",
      "أقرأ كلمات مثل: cat / cake · pin / pine · hop / hope.",
      "أرتّب الكلمات في مجموعتها الصحيحة."
    ],
    vocab: [
      { w: "cat", syl: ["cat"], ar: "قطة", art: "cat" },
      { w: "cake", syl: ["cake"], ar: "كعكة", art: "cake" },
      { w: "kite", syl: ["kite"], ar: "طائرة ورقية", art: "kite" },
      { w: "pine", syl: ["pine"], ar: "صنوبر", art: "tree" },
      { w: "hop", syl: ["hop"], ar: "يقفز", art: "rabbit" },
      { w: "dog", syl: ["dog"], ar: "كلب", art: "dog" }
    ],
    phrases: [
      { en: "The cat sat on the mat.", ar: "جلست القطة على السجادة." },
      { en: "I would like a big cake.", ar: "أريد كعكة كبيرة." },
      { en: "The pine tree is very tall.", ar: "شجرة الصنوبر طويلة جدًّا." }
    ],
    video: [
      { art: "cat", cap: "Short a: cat · hat · map", ar: "الصوت القصير a: cat · hat · map", say: [{ t: "Short a. Cat. Hat. Map.", lang: "en", rate: .8 }, { t: "الصوت القصير a: cat و hat و map.", lang: "ar" }], hold: 4600 },
      { art: "cake", cap: "Long a: cake · name · game", ar: "الصوت الطويل a: cake · name · game", say: [{ t: "Long a. Cake. Name. Game.", lang: "en", rate: .8 }, { t: "الصوت الطويل a: cake و name و game.", lang: "ar" }], hold: 4600 },
      { art: "tree", cap: "Long i: pine · bike · kite", ar: "الصوت الطويل i: pine · bike · kite", say: [{ t: "Long i. Pine. Bike. Kite.", lang: "en", rate: .8 }, { t: "الصوت الطويل i: pine و bike و kite.", lang: "ar" }], hold: 4600 },
      { art: "rabbit", cap: "Short o: hop · dog · box", ar: "الصوت القصير o: hop · dog · box", say: [{ t: "Short o. Hop. Dog. Box.", lang: "en", rate: .8 }, { t: "الصوت القصير o: hop و dog و box.", lang: "ar" }], hold: 4600 }
    ],
    quiz: [
      { type: "letter", prompt: "أي كلمة بها صوت a قصير؟", options: ["cake", "cat", "name"], ans: 1 },
      { type: "letter", prompt: "أي كلمة بها صوت a طويل؟", options: ["map", "game", "hat"], ans: 1 },
      { type: "letter", prompt: "أي كلمة بها صوت i طويل؟", options: ["pin", "bike", "sit"], ans: 1 },
      { type: "letter", prompt: "أي كلمة بها صوت o قصير؟", options: ["hope", "box", "bone"], ans: 1 },
      { type: "match", prompt: "صِل الكلمة بصورتها", pairs: [ { art: "cat", w: "cat" }, { art: "cake", w: "cake" }, { art: "tree", w: "pine" } ] },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "cake", word: "cake", idx: 2 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة", pic: "rabbit", say: "hop", options: ["hope", "hop"], ans: 1 }
    ]
  },

  /* ======================= UNIT 1 · LESSON 6 ======================= */
  u1l6: {
    id: "u1l6", unit: 1, n: 6, kind: "writing", color: "sun",
    en: "Writing: Sequence Words", ar: "الكتابة · كلمات الترتيب", icon: "pencil",
    goals: [
      "أستخدم كلمات الترتيب: first · next · then · after that · finally",
      "أكتب فقرة قصيرة عن روتيني اليومي.",
      "أرتّب الجمل في ترتيب منطقي."
    ],
    writing: {
      title: "Write About Your Day · اكتب عن يومك",
      model: [
        "First, I wake up early and brush my teeth.",
        "Next, I have breakfast with my family.",
        "Then, I go to school and learn English.",
        "After that, I do my homework and play with my sister.",
        "Finally, I go to bed at half past eight."
      ],
      task: "اكتب خمس جمل عن يومك مستخدمًا: first · next · then · after that · finally"
    },
    vocab: [
      { w: "first", syl: ["first"], ar: "أولًا", art: "step1" },
      { w: "next", syl: ["next"], ar: "بعد ذلك", art: "step2" },
      { w: "then", syl: ["then"], ar: "ثم", art: "step3" },
      { w: "finally", syl: ["fi", "nal", "ly"], ar: "أخيرًا", art: "step4" }
    ],
    phrases: [
      { en: "First, I wake up early.", ar: "أولًا، أستيقظ مبكرًا." },
      { en: "Next, I have breakfast.", ar: "بعد ذلك، أتناول الفطور." },
      { en: "Finally, I go to bed.", ar: "أخيرًا، أذهب إلى النوم." }
    ],
    video: [
      { art: "count1", cap: "First, I wake up early.", ar: "أولًا، أستيقظ مبكرًا.", say: [{ t: "First, I wake up early.", lang: "en", rate: .85 }, { t: "أولًا، أستيقظ مبكرًا.", lang: "ar" }], hold: 4200 },
      { art: "count4", cap: "Next, I have breakfast with my family.", ar: "بعد ذلك، أتناول الفطور مع أسرتي.", say: [{ t: "Next, I have breakfast with my family.", lang: "en", rate: .85 }, { t: "بعد ذلك، أتناول الفطور مع أسرتي.", lang: "ar" }], hold: 4400 },
      { art: "count6", cap: "Then, I go to school and learn English.", ar: "ثم أذهب إلى المدرسة وأتعلم الإنجليزية.", say: [{ t: "Then, I go to school and learn English.", lang: "en", rate: .85 }, { t: "ثم أذهب إلى المدرسة وأتعلم الإنجليزية.", lang: "ar" }], hold: 4400 },
      { art: "count9", cap: "Finally, I go to bed at half past eight.", ar: "أخيرًا، أذهب إلى النوم في الثامنة والنصف.", say: [{ t: "Finally, I go to bed at half past eight.", lang: "en", rate: .85 }, { t: "أخيرًا، أذهب إلى النوم في الثامنة والنصف.", lang: "ar" }], hold: 4400 }
    ],
    quiz: [
      { type: "letter", prompt: "أي كلمة نبدأ بها ترتيب الأحداث؟", options: ["Finally", "First", "Then"], ans: 1 },
      { type: "letter", prompt: "أكمل: First, I wake up. ___ , I brush my teeth.", options: ["Next", "Finally", "Last"], ans: 0 },
      { type: "letter", prompt: "أكمل: Then, I go to school. ___ , I do my homework.", options: ["First", "After that", "Next week"], ans: 1 },
      { type: "letter", prompt: "أي كلمة تأتي في نهاية الترتيب؟", options: ["Finally", "First", "Next"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "First, I wake up early and brush my teeth." },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Finally, I go to bed at half past eight." }
    ]
  },

  /* ======================= UNIT 1 · LESSON 7 ======================= */
  u1l7: {
    id: "u1l7", unit: 1, n: 7, kind: "project", color: "coral",
    en: "Think and Create: A Healthy Eating Presentation", ar: "فكّر وابتكر · عرض عن الأكل الصحي", icon: "apple",
    goals: [
      "أخطّط لعرض قصير عن الأكل الصحي.",
      "أستخدم الحواس الخمس لوصف الطعام.",
      "أقدّم عرضي أمام زملائي بثقة."
    ],
    project: {
      title: "My Healthy Plate · طبقي الصحي",
      steps: [
        "اختر خمسة أطعمة صحية تحبها.",
        "اكتب اسم كل طعام بجانب صورته.",
        "اكتب جملة عن كل طعام: I can smell it. · I can taste it.",
        "رتّب بطاقتك: العنوان · الأطعمة · الجمل · صورتك.",
        "قدّم عرضك في دقيقة واحدة أمام الفصل."
      ]
    },
    vocab: [
      { w: "healthy", syl: ["health", "y"], ar: "صحي", art: "apple" },
      { w: "vegetables", syl: ["veg", "e", "ta", "bles"], ar: "خضروات", art: "carrot" },
      { w: "fruit", syl: ["fruit"], ar: "فاكهة", art: "grapes" },
      { w: "plate", syl: ["plate"], ar: "طبق", art: "plate" },
      { w: "presentation", syl: ["pre", "sen", "ta", "tion"], ar: "عرض تقديمي", art: "board" }
    ],
    phrases: [
      { en: "I like healthy food.", ar: "أنا أحب الطعام الصحي." },
      { en: "This is my healthy plate.", ar: "هذا هو طبقي الصحي." },
      { en: "I can smell the fresh fruit.", ar: "أستطيع شمّ الفاكهة الطازجة." }
    ],
    video: [
      { art: "apple", cap: "I like healthy food.", ar: "أنا أحب الطعام الصحي.", say: [{ t: "I like healthy food.", lang: "en", rate: .85 }, { t: "أنا أحب الطعام الصحي.", lang: "ar" }], hold: 4200 },
      { art: "carrot", cap: "I can taste the carrots.", ar: "أستطيع تذوّق الجزر.", say: [{ t: "I can taste the carrots.", lang: "en", rate: .85 }, { t: "أستطيع تذوّق الجزر.", lang: "ar" }], hold: 4200 },
      { art: "grapes", cap: "I can smell the fresh fruit.", ar: "أستطيع شمّ الفاكهة الطازجة.", say: [{ t: "I can smell the fresh fruit.", lang: "en", rate: .85 }, { t: "أستطيع شمّ الفاكهة الطازجة.", lang: "ar" }], hold: 4200 },
      { art: "board", cap: "This is my healthy plate.", ar: "هذا هو طبقي الصحي.", say: [{ t: "This is my healthy plate.", lang: "en", rate: .85 }, { t: "هذا هو طبقي الصحي.", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "letter", prompt: "أي طعام صحي أكثر؟", options: ["carrots and grapes", "sweets and cola", "chips and cake"], ans: 0 },
      { type: "letter", prompt: "ماذا نقول عندما نشمّ الطعام؟", options: ["I can hear it.", "I can smell it.", "I can touch it."], ans: 1 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Vegetables and fruit are healthy food.", ans: true },
      { type: "match", prompt: "صِل الطعام بصورته", pairs: [ { art: "carrot", w: "carrot" }, { art: "grapes", w: "grapes" }, { art: "apple", w: "apple" } ] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "This is my healthy plate." }
    ]
  },

  /* ======================= UNIT 1 · LESSON 8 ======================= */
  u1l8: {
    id: "u1l8", unit: 1, n: 8, kind: "review", color: "purple",
    en: "Quick Review: Unit 1", ar: "مراجعة سريعة · الوحدة الأولى", icon: "star",
    goals: [
      "أراجع الحواس الخمس ومفردات الوحدة.",
      "أراجع المضارع البسيط وكلمات الترتيب.",
      "أقيّم نفسي: ما الذي أتقنته وما الذي أحتاج مراجعته."
    ],
    vocab: [
      { w: "senses", syl: ["sen", "ses"], ar: "الحواس", art: "head" },
      { w: "habits", syl: ["hab", "its"], ar: "عادات", art: "boy" },
      { w: "healthy", syl: ["health", "y"], ar: "صحي", art: "apple" },
      { w: "energy", syl: ["en", "er", "gy"], ar: "طاقة", art: "sun" }
    ],
    phrases: [
      { en: "I can see, hear, smell, taste and touch.", ar: "أستطيع أن أرى وأسمع وأشم وأتذوق وألمس." },
      { en: "Good habits keep me healthy.", ar: "العادات الجيدة تحافظ على صحتي." },
      { en: "First, next, then, finally.", ar: "أولًا، بعد ذلك، ثم، أخيرًا." }
    ],
    video: [
      { art: "head", cap: "I know my five senses.", ar: "أعرف حواسي الخمس.", say: [{ t: "I know my five senses.", lang: "en", rate: .85 }, { t: "أعرف حواسي الخمس.", lang: "ar" }], hold: 4000 },
      { art: "apple", cap: "Good habits keep me healthy.", ar: "العادات الجيدة تحافظ على صحتي.", say: [{ t: "Good habits keep me healthy.", lang: "en", rate: .85 }, { t: "العادات الجيدة تحافظ على صحتي.", lang: "ar" }], hold: 4200 },
      { art: "star", cap: "A clever answer is better than an angry one.", ar: "الإجابة الذكية أفضل من الغضب.", say: [{ t: "A clever answer is better than an angry one.", lang: "en", rate: .85 }, { t: "الإجابة الذكية أفضل من الغضب.", lang: "ar" }], hold: 4600 }
    ],
    quiz: [
      { type: "letter", prompt: "بأي حاسة نعرف طعم الطعام؟", options: ["sight", "taste", "hearing"], ans: 1 },
      { type: "letter", prompt: "بأي حاسة نعرف رائحة الزهور؟", options: ["smell", "touch", "sight"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Sleep helps your body stay healthy.", ans: true },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: She ___ her teeth every day.", options: ["brush", "brushes", "brushing"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: They ___ football after school.", options: ["plays", "play", "playing"], ans: 1 },
      { type: "letter", prompt: "أي كلمة بها صوت a طويل؟", options: ["cat", "cake", "map"], ans: 1 },
      { type: "letter", prompt: "أي كلمة ترتيب نستخدمها في النهاية؟", options: ["First", "Then", "Finally"], ans: 2 },
      { type: "match", prompt: "صِل العضو بالحاسة", pairs: [ { art: "eyes", w: "see" }, { art: "nose", w: "smell" }, { art: "tongue", w: "taste" } ] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Good habits keep me healthy." }
    ]
  }

};
