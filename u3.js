/* ============================================================
   Unit 3 · Animals In Our World — lessons and assessments
   Written from the Ministry book (unit 3, pages 39-60) and the
   assessment book. Every picture is drawn in art4.js.
   ============================================================ */

const U3_LESSONS = {

  /* ======================= UNIT 3 · LESSON 1 ======================= */
  u3l1: {
    id: "u3l1", unit: 3, n: 1, kind: "talk", color: "coral",
    en: "Let's Meet the Animals!", ar: "لنتعرف على الحيوانات", icon: "pawPrint",
    goals: [
      "أسمع حوارًا عن حديقة الغابة وأفهمه.",
      "أسمّي ستة حيوانات: lion · monkey · elephant · giraffe · zebra · bear.",
      "أصف الحيوان بجملة: It has a long neck · It runs in groups · It hunts at night."
    ],
    dialog: [
      { who: "Omar", en: "Hi, Nadia! What does your dad do at the forest park?", ar: "أهلاً يا نادية! ماذا يعمل أبوك في حديقة الغابة؟" },
      { who: "Nadia", en: "He works as a forest guide. He shows visitors the animals.", ar: "يعمل مرشدًا للغابة. يعرّف الزائرين بالحيوانات." },
      { who: "Omar", en: "Do you usually go with him?", ar: "هل تذهبين معه عادةً؟" },
      { who: "Nadia", en: "Sometimes. I like the morning best.", ar: "أحيانًا. أحب الصباح أكثر." },
      { who: "Omar", en: "What animals do visitors see?", ar: "ما الحيوانات التي يراها الزائرون؟" },
      { who: "Nadia", en: "Lots of them! They see elephants drinking water and monkeys climbing trees.", ar: "كثيرًا جدًا! يرون الفيلة تشرب الماء والقرود تتسلق الأشجار." },
      { who: "Omar", en: "That's interesting! Do they see lions, too?", ar: "هذا مثير! هل يرون الأسود أيضًا؟" },
      { who: "Nadia", en: "Yes, and giraffes as well. The giraffe eats leaves from tall trees.", ar: "نعم، والزرافات أيضًا. الزرافة تأكل الأوراق من الأشجار العالية." },
      { who: "Omar", en: "Lions often hunt at night and sleep during the day.", ar: "الأسود تصطاد غالبًا في الليل وتنام في النهار." },
      { who: "Nadia", en: "That's right! How do you know all of this?", ar: "صحيح! كيف تعرف كل هذا؟" },
      { who: "Omar", en: "I watch a TV program about animals.", ar: "أشاهد برنامجًا تلفزيونيًا عن الحيوانات." },
      { who: "Nadia", en: "Would you like to visit the forest park? You can see the zebra and the bear too.", ar: "هل تحب أن تزور حديقة الغابة؟ يمكنك أن ترى الحمار الوحشي والدب أيضًا." },
      { who: "Omar", en: "Sure! It must be amazing to see all those animals up close.", ar: "بالتأكيد! لا بد أنه رائع أن نرى كل هذه الحيوانات عن قرب." }
    ],
    vocab: [
      { w: "lion", syl: ["li", "on"], ar: "أسد", art: "lion" },
      { w: "monkey", syl: ["mon", "key"], ar: "قرد", art: "monkey" },
      { w: "elephant", syl: ["el", "e", "phant"], ar: "فيل", art: "elephant" },
      { w: "giraffe", syl: ["gi", "raffe"], ar: "زرافة", art: "giraffe" },
      { w: "zebra", syl: ["ze", "bra"], ar: "حمار وحشي", art: "zebra" },
      { w: "bear", syl: ["bear"], ar: "دب", art: "bear" }
    ],
    phrases: [
      { en: "The giraffe has a long neck.", ar: "الزرافة لها رقبة طويلة." },
      { en: "The elephant uses its trunk to spray water.", ar: "الفيل يستخدم خرطومه لرش الماء." },
      { en: "The zebra has a striped coat and runs in groups.", ar: "الحمار الوحشي له فرو مخطط ويجري في مجموعات." },
      { en: "The lion hunts animals at night.", ar: "الأسد يصطاد الحيوانات في الليل." },
      { en: "The monkey has a long tail and climbs trees.", ar: "القرد له ذيل طويل ويتسلق الأشجار." }
    ],
    video: [
      { art: "giraffe", cap: "The giraffe has a long neck.", ar: "الزرافة لها رقبة طويلة.", say: [{ t: "The giraffe has a long neck.", lang: "en", rate: 0.85 }, { t: "الزرافة لها رقبة طويلة.", lang: "ar" }], hold: 4200 },
      { art: "elephant", cap: "The elephant sprays water with its trunk.", ar: "الفيل يرش الماء بخرطومه.", say: [{ t: "The elephant sprays water with its trunk.", lang: "en", rate: 0.85 }, { t: "الفيل يرش الماء بخرطومه.", lang: "ar" }], hold: 4400 },
      { art: "monkey", cap: "The monkey climbs trees.", ar: "القرد يتسلق الأشجار.", say: [{ t: "The monkey climbs trees.", lang: "en", rate: 0.85 }, { t: "القرد يتسلق الأشجار.", lang: "ar" }], hold: 3800 },
      { art: "zebra", cap: "The zebra has a striped coat.", ar: "الحمار الوحشي له فرو مخطط.", say: [{ t: "The zebra has a striped coat.", lang: "en", rate: 0.85 }, { t: "الحمار الوحشي له فرو مخطط.", lang: "ar" }], hold: 4000 },
      { art: "lion", cap: "The lion hunts at night.", ar: "الأسد يصطاد في الليل.", say: [{ t: "The lion hunts at night.", lang: "en", rate: 0.85 }, { t: "الأسد يصطاد في الليل.", lang: "ar" }], hold: 3800 }
    ],
    quiz: [
      { type: "word", prompt: "أي حيوان له رقبة طويلة؟", art: "giraffe", options: ["giraffe", "bear"], ans: 0 },
      { type: "word", prompt: "أي حيوان يستخدم خرطومه؟", art: "elephant", options: ["zebra", "elephant"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "zebra", label: "zebra", ans: true },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "monkey", label: "lion", ans: false },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "lion", w: "lion" }, { art: "bear", w: "bear" }, { art: "giraffe", w: "giraffe" }] },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "elephant", say: "elephant", options: ["elephant", "zebra"], ans: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص في الكلمة", art: "monkey", word: "monkey", idx: 3 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ has a striped coat.", options: ["zebra", "bear", "monkey"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The giraffe eats leaves from tall trees." }
    ]
  },

  /* ======================= UNIT 3 · LESSON 2 ======================= */
  u3l2: {
    id: "u3l2", unit: 3, n: 2, kind: "reading", color: "mint",
    en: "Taking Care of Animals", ar: "العناية بالحيوانات", icon: "vet",
    goals: [
      "أقرأ نصًّا عن العناية بالحيوانات وأفهمه.",
      "أعرف معاني: vet · owner · zoo · cage · wild · forest officer.",
      "أقول كيف أساعد حيوانًا في بيتي أو في الشارع."
    ],
    text: {
      title: "Helping Animals",
      ar: "نساعد الحيوانات — كل حيوان يحتاج إلى رعاية، في البيت أو في الغابة.",
      lines: [
        "Animals need our help to stay healthy and safe.",
        "Some animals live in the wild, and some live in zoos or in our homes.",
        "Zoo animals need special care.",
        "Elephants need big spaces, and lions need a lot of food.",
        "Vets check the animals and keep them healthy.",
        "Wild animals have a hard life, because their homes are getting smaller.",
        "Forest officers work hard to protect the trees and the animals.",
        "Pets need care from their owners every day: food, water and exercise.",
        "A rabbit needs fresh vegetables, and a bird needs a clean cage.",
        "Small acts of kindness make our world better for animals.",
        "When we care for animals, we make a safer place for them."
      ]
    },
    vocab: [
      { w: "vet", syl: ["vet"], ar: "طبيب بيطري", art: "vet" },
      { w: "owner", syl: ["own", "er"], ar: "صاحب الحيوان", art: "owner" },
      { w: "zoo", syl: ["zoo"], ar: "حديقة الحيوان", art: "zoo" },
      { w: "cage", syl: ["cage"], ar: "قفص", art: "cage" },
      { w: "wild", syl: ["wild"], ar: "بري", art: "forest" },
      { w: "forest officer", syl: ["for", "est of", "fi", "cer"], ar: "حارس الغابة", art: "forestOfficer" }
    ],
    phrases: [
      { en: "Vets check the animals and keep them healthy.", ar: "الأطباء البيطريون يفحصون الحيوانات ويحفظون صحتها." },
      { en: "Pets need care from their owners every day.", ar: "الحيوانات الأليفة تحتاج إلى رعاية أصحابها كل يوم." },
      { en: "Forest officers protect the animals and their homes.", ar: "حُرّاس الغابة يحمون الحيوانات وبيوتها." }
    ],
    video: [
      { art: "vet", cap: "The vet checks the animals.", ar: "الطبيب البيطري يفحص الحيوانات.", say: [{ t: "The vet checks the animals.", lang: "en", rate: 0.85 }, { t: "الطبيب البيطري يفحص الحيوانات.", lang: "ar" }], hold: 4000 },
      { art: "owner", cap: "The owner takes the dog for a walk.", ar: "صاحب الكلب يأخذه في نزهة.", say: [{ t: "The owner takes the dog for a walk.", lang: "en", rate: 0.85 }, { t: "صاحب الكلب يأخذه في نزهة.", lang: "ar" }], hold: 4400 },
      { art: "zoo", cap: "Elephants need big spaces in the zoo.", ar: "الفيلة تحتاج مساحات كبيرة في حديقة الحيوان.", say: [{ t: "Elephants need big spaces in the zoo.", lang: "en", rate: 0.85 }, { t: "الفيلة تحتاج مساحات كبيرة في حديقة الحيوان.", lang: "ar" }], hold: 4600 },
      { art: "cage", cap: "A bird needs a clean cage.", ar: "الطائر يحتاج إلى قفص نظيف.", say: [{ t: "A bird needs a clean cage.", lang: "en", rate: 0.85 }, { t: "الطائر يحتاج إلى قفص نظيف.", lang: "ar" }], hold: 4000 },
      { art: "forestOfficer", cap: "Forest officers protect the animals.", ar: "حُرّاس الغابة يحمون الحيوانات.", say: [{ t: "Forest officers protect the animals.", lang: "en", rate: 0.85 }, { t: "حُرّاس الغابة يحمون الحيوانات.", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: ___ check the animals and keep them healthy.", options: ["Vets", "Owners", "Visitors"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Pets need care from their ___ every day.", options: ["owners", "cages", "zoos"], ans: 0 },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: Elephants need small spaces.", label: "Elephants need small spaces.", ans: false },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: A bird needs a clean cage.", label: "A bird needs a clean cage.", ans: true },
      { type: "word", prompt: "من يفحص الحيوان ويعالجه؟", art: "vet", options: ["vet", "owner"], ans: 0 },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "cage", w: "cage" }, { art: "zoo", w: "zoo" }, { art: "owner", w: "owner" }] },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "vet", say: "vet", options: ["vet", "cage"], ans: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص في الكلمة", art: "zoo", word: "zoo", idx: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "When we care for animals, we make a safer place for them." }
    ]
  },

  /* ======================= UNIT 3 · LESSON 3 ======================= */
  u3l3: {
    id: "u3l3", unit: 3, n: 3, kind: "grammar", color: "sun",
    en: "Comparative Adjectives", ar: "صفة المقارنة", icon: "zebra",
    goals: [
      "أقارن بين شيئين أو حيوانين باستخدام صفة المقارنة.",
      "أضيف er للصفة القصيرة ثم than: taller than · bigger than.",
      "أحوّل y إلى i قبل er: healthy → healthier."
    ],
    grammar: {
      title: "Comparative Adjectives — صفة المقارنة",
      rule: [
        "نستخدم صفة المقارنة عند مقارنة شيئين أو شخصين أو حيوانين: A giraffe is taller than a zebra.",
        "الصفة القصيرة نضيف لها er ثم than: short → shorter · clean → cleaner · tall → taller.",
        "إذا انتهت الصفة بحرف ساكن واحد بعد حرف متحرك واحد، نضاعف الحرف الساكن: big → bigger · hot → hotter.",
        "إذا انتهت الصفة بحرف e نضيف r فقط: safe → safer · nice → nicer.",
        "إذا انتهت الصفة بحرف y بعد حرف ساكن نحوّل y إلى i ثم نضيف er: healthy → healthier · lazy → lazier."
      ],
      examples: [
        "A zebra is shorter than a giraffe.",
        "Bears are bigger than dogs.",
        "Cats are safer than lions.",
        "Rabbits are healthier than other animals.",
        "The elephant is heavier than the monkey."
      ]
    },
    vocab: [
      { w: "taller", syl: ["tall", "er"], ar: "أطول", art: "giraffe" },
      { w: "shorter", syl: ["short", "er"], ar: "أقصر", art: "turtle" },
      { w: "bigger", syl: ["big", "ger"], ar: "أكبر", art: "elephant" },
      { w: "smaller", syl: ["small", "er"], ar: "أصغر", art: "mouse" },
      { w: "heavier", syl: ["heav", "i", "er"], ar: "أثقل", art: "bear" },
      { w: "healthier", syl: ["health", "i", "er"], ar: "أكثر صحة", art: "apple" }
    ],
    phrases: [
      { en: "A giraffe is taller than a zebra.", ar: "الزرافة أطول من الحمار الوحشي." },
      { en: "An elephant is bigger than a bear.", ar: "الفيل أكبر من الدب." },
      { en: "A turtle is slower than a mouse.", ar: "السلحفاة أبطأ من الفأر." }
    ],
    video: [
      { art: "giraffe", cap: "A giraffe is taller than a zebra.", ar: "الزرافة أطول من الحمار الوحشي.", say: [{ t: "A giraffe is taller than a zebra.", lang: "en", rate: 0.85 }, { t: "الزرافة أطول من الحمار الوحشي.", lang: "ar" }], hold: 4400 },
      { art: "elephant", cap: "An elephant is bigger than a bear.", ar: "الفيل أكبر من الدب.", say: [{ t: "An elephant is bigger than a bear.", lang: "en", rate: 0.85 }, { t: "الفيل أكبر من الدب.", lang: "ar" }], hold: 4200 },
      { art: "mouse", cap: "A mouse is smaller than a rabbit.", ar: "الفأر أصغر من الأرنب.", say: [{ t: "A mouse is smaller than a rabbit.", lang: "en", rate: 0.85 }, { t: "الفأر أصغر من الأرنب.", lang: "ar" }], hold: 4200 },
      { art: "apple", cap: "Vegetables are healthier than sweets.", ar: "الخضروات أكثر صحة من الحلوى.", say: [{ t: "Vegetables are healthier than sweets.", lang: "en", rate: 0.85 }, { t: "الخضروات أكثر صحة من الحلوى.", lang: "ar" }], hold: 4400 },
      { art: "cage", cap: "A garden is safer than a cage for a bird.", ar: "الحديقة أكثر أمانًا للطائر من القفص.", say: [{ t: "A garden is safer than a cage for a bird.", lang: "en", rate: 0.85 }, { t: "الحديقة أكثر أمانًا للطائر من القفص.", lang: "ar" }], hold: 4800 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الصيغة الصحيحة: Elephants are ___ than monkeys.", options: ["big", "bigger", "biggest"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: The weather today is ___ than yesterday.", options: ["cold", "colder", "coldest"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: He is ___ than his brother.", options: ["tall", "taller", "tallest"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: Marwa is ___ than her sister.", options: ["lazyer", "lazier", "lazy"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: Cats are ___ than lions.", options: ["safe", "safer", "safest"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: Rabbits are ___ than other animals.", options: ["healthier", "healthy", "healthiest"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن taller؟", art: "giraffe", options: ["taller", "shorter"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "mouse", label: "smaller", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "A giraffe is taller than a zebra." }
    ]
  },

  /* ======================= UNIT 3 · LESSON 4 ======================= */
  u3l4: {
    id: "u3l4", unit: 3, n: 4, kind: "reading", color: "purple",
    en: "Story Time: The Old Lion and the Fox", ar: "قصة: الأسد العجوز والثعلب", icon: "fox",
    goals: [
      "أقرأ قصة قصيرة وأفهم أحداثها.",
      "أعرف معاني: cave · footprints · hunt · trick · wise · moral.",
      "أستخرج العبرة من القصة: أتعلّم من أخطاء الآخرين."
    ],
    text: {
      title: "The Old Lion and the Fox",
      ar: "الأسد العجوز والثعلب — قصة عن الحيلة والعقل.",
      lines: [
        "Once there was an old lion who could not hunt any more.",
        "He was too weak to catch animals for food, so he thought of a clever trick.",
        "The lion went into his cave and pretended to be very sick.",
        "He lay down and called out: I am so sick! Please come and visit me before I die!",
        "Many animals heard about the sick lion and went into his cave.",
        "But none of them came out, because the lion caught and ate each visitor.",
        "A wise fox came near the cave and saw many footprints going in, but none coming out.",
        "The fox stood at the cave entrance and said: Hello, dear lion! How are you feeling?",
        "The lion answered: I am very sick. Please come in and visit me!",
        "The fox looked at the footprints again and said: Thank you, but many animals went into your cave, and none came out.",
        "I learn from the mistakes of others!",
        "And the wise fox ran away safely, laughing at the lion's trick."
      ]
    },
    vocab: [
      { w: "cave", syl: ["cave"], ar: "كهف", art: "cave" },
      { w: "footprints", syl: ["foot", "prints"], ar: "آثار الأقدام", art: "footprints" },
      { w: "hunt", syl: ["hunt"], ar: "يصطاد", art: "hunt" },
      { w: "trick", syl: ["trick"], ar: "حيلة", art: "trick" },
      { w: "wise", syl: ["wise"], ar: "حكيم", art: "wise" },
      { w: "moral", syl: ["mor", "al"], ar: "العبرة", art: "moral" }
    ],
    phrases: [
      { en: "A cave is a large hole in a mountain.", ar: "الكهف فتحة كبيرة في الجبل." },
      { en: "Footprints are marks left by feet.", ar: "آثار الأقدام علامات تتركها الأقدام." },
      { en: "The moral of the story: learn from the mistakes of others.", ar: "عبرة القصة: أتعلّم من أخطاء الآخرين." }
    ],
    video: [
      { art: "cave", cap: "The old lion lived in a cave.", ar: "عاش الأسد العجوز في كهف.", say: [{ t: "The old lion lived in a cave.", lang: "en", rate: 0.85 }, { t: "عاش الأسد العجوز في كهف.", lang: "ar" }], hold: 4000 },
      { art: "hunt", cap: "He was too weak to hunt.", ar: "كان ضعيفًا جدًا على الصيد.", say: [{ t: "He was too weak to hunt.", lang: "en", rate: 0.85 }, { t: "كان ضعيفًا جدًا على الصيد.", lang: "ar" }], hold: 3800 },
      { art: "trick", cap: "So he thought of a clever trick.", ar: "ففكّر في حيلة ذكية.", say: [{ t: "So he thought of a clever trick.", lang: "en", rate: 0.85 }, { t: "ففكّر في حيلة ذكية.", lang: "ar" }], hold: 4000 },
      { art: "footprints", cap: "The fox saw footprints going in, but none coming out.", ar: "رأى الثعلب آثار أقدام داخلة، ولا شيء خارجًا.", say: [{ t: "The fox saw footprints going in, but none coming out.", lang: "en", rate: 0.85 }, { t: "رأى الثعلب آثار أقدام داخلة، ولا شيء خارجًا.", lang: "ar" }], hold: 5200 },
      { art: "wise", cap: "The wise fox ran away safely.", ar: "هرب الثعلب الحكيم بسلام.", say: [{ t: "The wise fox ran away safely.", lang: "en", rate: 0.85 }, { t: "هرب الثعلب الحكيم بسلام.", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The lion was old and ___.", options: ["strong", "weak", "young"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The lion pretended to be ___.", options: ["sick", "happy", "hungry"], ans: 0 },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: The fox went into the cave.", label: "The fox went into the cave.", ans: false },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: Many animals went into the cave and did not come out.", label: "Many animals went into the cave and did not come out.", ans: true },
      { type: "word", prompt: "أين عاش الأسد العجوز؟", art: "cave", options: ["cave", "zoo"], ans: 0 },
      { type: "word", prompt: "ما الذي رأى الثعلب على الأرض؟", art: "footprints", options: ["footprints", "fruit"], ans: 0 },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "cave", w: "cave" }, { art: "trick", w: "trick" }, { art: "wise", w: "wise" }] },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: What is the moral of the story?", options: ["Learn from the mistakes of others.", "Eat a good breakfast.", "Play in the park."], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "I learn from the mistakes of others." }
    ]
  },

  /* ======================= UNIT 3 · LESSON 5 ======================= */
  u3l5: {
    id: "u3l5", unit: 3, n: 5, kind: "phonics", color: "mint",
    en: "Phonics: Blends fr · dr · pl", ar: "الصوتيات: مجموعات الحروف fr · dr · pl", icon: "frog",
    goals: [
      "أقرأ كلمات بها الصوتان /fr/ و /dr/ مثل frog · drum.",
      "أقرأ كلمات بها الصوت /pl/ مثل plant · plane.",
      "أصنّف الكلمات حسب بداية الكلمة."
    ],
    vocab: [
      { w: "frog", syl: ["frog"], ar: "ضفدع", art: "frog" },
      { w: "fruit", syl: ["fruit"], ar: "فاكهة", art: "fruit" },
      { w: "drum", syl: ["drum"], ar: "طبل", art: "drum" },
      { w: "plant", syl: ["plant"], ar: "نبات", art: "seedling" },
      { w: "plane", syl: ["plane"], ar: "طائرة", art: "plane" },
      { w: "plate", syl: ["plate"], ar: "طبق", art: "plate" }
    ],
    phrases: [
      { en: "fr: frog · fruit · frown", ar: "الصوتان /fr/: frog · fruit · frown" },
      { en: "dr: drum · draw · dress", ar: "الصوتان /dr/: drum · draw · dress" },
      { en: "pl: plant · plane · plate", ar: "الصوتان /pl/: plant · plane · plate" }
    ],
    video: [
      { art: "frog", cap: "The frog jumps in the pond.", ar: "الضفدع يقفز في البركة.", say: [{ t: "The frog jumps in the pond.", lang: "en", rate: 0.82 }, { t: "الضفدع يقفز في البركة.", lang: "ar" }], hold: 3800 },
      { art: "fruit", cap: "Fruit is good for your body.", ar: "الفاكهة مفيدة لجسمك.", say: [{ t: "Fruit is good for your body.", lang: "en", rate: 0.82 }, { t: "الفاكهة مفيدة لجسمك.", lang: "ar" }], hold: 4000 },
      { art: "drum", cap: "I can hit the drum easily.", ar: "أستطيع أن أضرب الطبل بسهولة.", say: [{ t: "I can hit the drum easily.", lang: "en", rate: 0.82 }, { t: "أستطيع أن أضرب الطبل بسهولة.", lang: "ar" }], hold: 4200 },
      { art: "seedling", cap: "She has a nice plant in her room.", ar: "لديها نبات جميل في غرفتها.", say: [{ t: "She has a nice plant in her room.", lang: "en", rate: 0.82 }, { t: "لديها نبات جميل في غرفتها.", lang: "ar" }], hold: 4200 },
      { art: "plane", cap: "The plane flies above the clouds.", ar: "الطائرة تطير فوق السحاب.", say: [{ t: "The plane flies above the clouds.", lang: "en", rate: 0.82 }, { t: "الطائرة تطير فوق السحاب.", lang: "ar" }], hold: 4000 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /fr/:", options: ["drum", "frog", "plant"], ans: 1 },
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /dr/:", options: ["draw", "frown", "plate"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /pl/:", options: ["fruit", "dress", "plant"], ans: 2 },
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /fr/:", options: ["fruit", "drum", "plane"], ans: 0 },
      { type: "word", prompt: "أي صورة تبدأ كلمتها بالصوت /pl/؟", art: "plane", options: ["plane", "frog"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "drum", label: "drum", ans: true },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "frog", w: "frog" }, { art: "drum", w: "drum" }, { art: "plate", w: "plate" }] },
      { type: "missing", prompt: "اكتب الحرف الناقص في الكلمة", art: "fruit", word: "fruit", idx: 2 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Adam likes eating fruit every day." }
    ]
  },

  /* ======================= UNIT 3 · LESSON 6 ======================= */
  u3l6: {
    id: "u3l6", unit: 3, n: 6, kind: "reading", color: "purple",
    en: "Endangered Animals", ar: "حيوانات مهددة بالانقراض", icon: "leopard",
    goals: [
      "أقرأ نصًّا عن الحيوانات المهددة بالانقراض.",
      "أعرف معاني: endangered · leopard · dugong · habitat · pollution · protect.",
      "أقول كيف أحمي هذه الحيوانات."
    ],
    text: {
      title: "Endangered Animals",
      ar: "حيوانات في خطر — بعض الحيوانات قد تختفي إلى الأبد إن لم نساعدها.",
      lines: [
        "Some animals are in danger of disappearing forever.",
        "These animals are called endangered animals.",
        "The Arabian leopard is one of the most endangered animals in Egypt.",
        "Fewer than two hundred of them live in the wild today.",
        "Their homes are getting smaller because people build new houses in their habitat.",
        "The dugong is another endangered animal in Egypt.",
        "It lives in the Red Sea and eats sea grass.",
        "Pollution and fishing nets are dangerous for the dugong.",
        "We can help: protect their homes and stop pollution.",
        "We can make safe places for animals and teach people about them.",
        "If we do not act now, these amazing animals could disappear forever."
      ]
    },
    vocab: [
      { w: "endangered", syl: ["en", "dan", "gered"], ar: "مهدد بالانقراض", art: "leopard" },
      { w: "leopard", syl: ["leop", "ard"], ar: "فهد", art: "leopard" },
      { w: "dugong", syl: ["du", "gong"], ar: "أطوم (بقرة البحر)", art: "dugong" },
      { w: "habitat", syl: ["hab", "i", "tat"], ar: "بيئة طبيعية", art: "habitat" },
      { w: "pollution", syl: ["pol", "lu", "tion"], ar: "تلوث", art: "pollution" },
      { w: "protect", syl: ["pro", "tect"], ar: "أحمي", art: "protect" }
    ],
    phrases: [
      { en: "The Arabian leopard is an endangered animal.", ar: "الفهد العربي حيوان مهدد بالانقراض." },
      { en: "The dugong eats sea grass in the Red Sea.", ar: "الأطوم يأكل عشب البحر في البحر الأحمر." },
      { en: "We must protect their habitat and stop pollution.", ar: "يجب أن نحمي بيئتها ونوقف التلوث." }
    ],
    video: [
      { art: "leopard", cap: "The Arabian leopard is endangered.", ar: "الفهد العربي مهدد بالانقراض.", say: [{ t: "The Arabian leopard is endangered.", lang: "en", rate: 0.85 }, { t: "الفهد العربي مهدد بالانقراض.", lang: "ar" }], hold: 4400 },
      { art: "habitat", cap: "Their habitat is getting smaller.", ar: "بيئتها الطبيعية تصغر.", say: [{ t: "Their habitat is getting smaller.", lang: "en", rate: 0.85 }, { t: "بيئتها الطبيعية تصغر.", lang: "ar" }], hold: 4200 },
      { art: "dugong", cap: "The dugong eats sea grass.", ar: "الأطوم يأكل عشب البحر.", say: [{ t: "The dugong eats sea grass.", lang: "en", rate: 0.85 }, { t: "الأطوم يأكل عشب البحر.", lang: "ar" }], hold: 4000 },
      { art: "pollution", cap: "Pollution is dangerous for sea animals.", ar: "التلوث خطر على حيوانات البحر.", say: [{ t: "Pollution is dangerous for sea animals.", lang: "en", rate: 0.85 }, { t: "التلوث خطر على حيوانات البحر.", lang: "ar" }], hold: 4400 },
      { art: "protect", cap: "We protect animals and their homes.", ar: "نحمي الحيوانات وبيوتها.", say: [{ t: "We protect animals and their homes.", lang: "en", rate: 0.85 }, { t: "نحمي الحيوانات وبيوتها.", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Animals in danger of disappearing are ___.", options: ["endangered", "happy", "friendly"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The dugong lives in the ___.", options: ["desert", "Red Sea", "forest"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Pollution and fishing nets are ___ for the dugong.", options: ["safe", "dangerous", "funny"], ans: 1 },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: The Arabian leopard lives in Egypt.", label: "The Arabian leopard lives in Egypt.", ans: true },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: Fewer than two hundred Arabian leopards live in the wild.", label: "Fewer than two hundred Arabian leopards live in the wild.", ans: true },
      { type: "word", prompt: "أي صورة تعبّر عن animal in danger؟", art: "leopard", options: ["leopard", "apple"], ans: 0 },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "dugong", w: "dugong" }, { art: "pollution", w: "pollution" }, { art: "protect", w: "protect" }] },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We can help animals by ___ their homes.", options: ["protecting", "burning", "selling"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "If we do not act now, these animals could disappear forever." }
    ]
  },

  /* ======================= UNIT 3 · LESSON 7 ======================= */
  u3l7: {
    id: "u3l7", unit: 3, n: 7, kind: "writing", color: "coral",
    en: "Writing: A Research Report", ar: "الكتابة: تقرير بحثي", icon: "report",
    goals: [
      "أقرأ تقريرًا بحثيًا عن حيوان مهدد بالانقراض.",
      "أعرف أجزاء التقرير: title · introduction · facts · conclusion.",
      "أكتب تقريرًا قصيرًا عن حيوان أختاره."
    ],
    writing: {
      title: "A Research Report: The Arabian Leopard",
      model: [
        "Title: The Arabian Leopard",
        "Introduction: The Arabian leopard is a beautiful wild cat. It lives in the mountains of Egypt.",
        "Facts: Fewer than two hundred leopards live in the wild today.",
        "Why it is endangered: People build houses in their habitat, and their homes are getting smaller.",
        "How we can help: We can protect their homes, stop pollution and teach people about them.",
        "Conclusion: If we do not help them, the Arabian leopard could disappear forever."
      ],
      task: "اكتب تقريرًا عن حيوان مهدد بالانقراض اخترته: عنوان واضح، ثم مقدمة تعرّف بالحيوان، ثم حقائق عنه، ثم لماذا هو في خطر، ثم كيف نساعده، وأنهِ بخاتمة."
    },
    vocab: [
      { w: "report", syl: ["re", "port"], ar: "تقرير", art: "report" },
      { w: "title", syl: ["ti", "tle"], ar: "عنوان", art: "title" },
      { w: "facts", syl: ["facts"], ar: "حقائق", art: "facts" },
      { w: "conclusion", syl: ["con", "clu", "sion"], ar: "خاتمة", art: "conclusion" }
    ],
    phrases: [
      { en: "A good report has a clear title.", ar: "التقرير الجيد له عنوان واضح." },
      { en: "Write the facts in order.", ar: "اكتب الحقائق بالترتيب." },
      { en: "Finish your report with a conclusion.", ar: "أنهِ تقريرك بخاتمة." }
    ],
    video: [
      { art: "report", cap: "I write a report about an animal.", ar: "أكتب تقريرًا عن حيوان.", say: [{ t: "I write a report about an animal.", lang: "en", rate: 0.85 }, { t: "أكتب تقريرًا عن حيوان.", lang: "ar" }], hold: 4000 },
      { art: "title", cap: "A good report has a clear title.", ar: "التقرير الجيد له عنوان واضح.", say: [{ t: "A good report has a clear title.", lang: "en", rate: 0.85 }, { t: "التقرير الجيد له عنوان واضح.", lang: "ar" }], hold: 4200 },
      { art: "facts", cap: "Write the facts about the animal.", ar: "اكتب الحقائق عن الحيوان.", say: [{ t: "Write the facts about the animal.", lang: "en", rate: 0.85 }, { t: "اكتب الحقائق عن الحيوان.", lang: "ar" }], hold: 4200 },
      { art: "conclusion", cap: "Finish with a conclusion.", ar: "أنهِ بخاتمة.", say: [{ t: "Finish with a conclusion.", lang: "en", rate: 0.85 }, { t: "أنهِ بخاتمة.", lang: "ar" }], hold: 3800 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A report starts with a clear ___.", options: ["title", "cage", "trick"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A report ends with a ___.", options: ["conclusion", "title", "footprint"], ans: 0 },
      { type: "word", prompt: "أي كلمة تعني تقرير؟", art: "report", options: ["report", "facts"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "title", label: "title", ans: true },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "report", w: "report" }, { art: "facts", w: "facts" }, { art: "conclusion", w: "conclusion" }] },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "title", say: "title", options: ["title", "turtle"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "If we do not help them, they could disappear forever." }
    ]
  },

  /* ======================= UNIT 3 · LESSON 8 ======================= */
  u3l8: {
    id: "u3l8", unit: 3, n: 8, kind: "project", color: "purple",
    en: "Think and Create: A Collage", ar: "فكر وابتكر: كولاج", icon: "collage",
    goals: [
      "أعرف معنى الكولاج: صور وقصاصات تُلصق على صفحة واحدة.",
      "أجمع صور حيوانات مهددة بالانقراض وأقصّها وألصقها.",
      "أكتب اسم كل حيوان تحت صورته."
    ],
    project: {
      title: "A Collage of Endangered Animals",
      steps: [
        "اجمع صورًا أو ارسم رسومات لحيوانات مهددة بالانقراض.",
        "اقصص الصور بعناية بمقص آمن.",
        "ألصق الصور على صفحة واحدة، ويمكن أن تتراكب.",
        "اكتب اسم كل حيوان تحت صورته بجملة قصيرة.",
        "اكتب عنوانًا واضحًا في الأعلى: Endangered Animals.",
        "اعرض الكولاج على مجموعتك واشرح لماذا هذا الحيوان في خطر."
      ]
    },
    vocab: [
      { w: "collage", syl: ["col", "lage"], ar: "كولاج (لصق الصور)", art: "collage" },
      { w: "scissors", syl: ["scis", "sors"], ar: "مقص", art: "scissors" },
      { w: "glue", syl: ["glue"], ar: "صمغ", art: "glue" },
      { w: "picture", syl: ["pic", "ture"], ar: "صورة", art: "picture" }
    ],
    phrases: [
      { en: "A collage is made by cutting and pasting.", ar: "الكولاج يُصنع بالقص واللصق." },
      { en: "Cut the pictures with scissors.", ar: "اقصص الصور بالمقص." },
      { en: "Write the name of each animal under its picture.", ar: "اكتب اسم كل حيوان تحت صورته." }
    ],
    video: [
      { art: "collage", cap: "This is our collage of endangered animals.", ar: "هذا كولاج الحيوانات المهددة بالانقراض.", say: [{ t: "This is our collage of endangered animals.", lang: "en", rate: 0.85 }, { t: "هذا كولاج الحيوانات المهددة بالانقراض.", lang: "ar" }], hold: 4800 },
      { art: "scissors", cap: "Cut the pictures with scissors.", ar: "اقصص الصور بالمقص.", say: [{ t: "Cut the pictures with scissors.", lang: "en", rate: 0.85 }, { t: "اقصص الصور بالمقص.", lang: "ar" }], hold: 4000 },
      { art: "glue", cap: "Paste them with glue.", ar: "ألصقها بالصمغ.", say: [{ t: "Paste them with glue.", lang: "en", rate: 0.85 }, { t: "ألصقها بالصمغ.", lang: "ar" }], hold: 3800 },
      { art: "picture", cap: "Write the name under each picture.", ar: "اكتب الاسم تحت كل صورة.", say: [{ t: "Write the name under each picture.", lang: "en", rate: 0.85 }, { t: "اكتب الاسم تحت كل صورة.", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "word", prompt: "بأي أداة نقص الصور؟", art: "scissors", options: ["scissors", "glue"], ans: 0 },
      { type: "word", prompt: "بأي أداة نلصق الصور؟", art: "glue", options: ["glue", "scissors"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "collage", label: "collage", ans: true },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "collage", w: "collage" }, { art: "scissors", w: "scissors" }, { art: "glue", w: "glue" }] },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A collage is made by cutting and ___.", options: ["pasting", "eating", "running"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Our collage shows endangered animals." }
    ]
  },

  /* ======================= UNIT 3 · LESSON 9 ======================= */
  u3l9: {
    id: "u3l9", unit: 3, n: 9, kind: "review", color: "mint",
    en: "Quick Review", ar: "مراجعة سريعة", icon: "pawPrint",
    goals: [
      "أراجع أسماء الحيوانات في الوحدة الثالثة.",
      "أراجع صفة المقارنة er و than.",
      "أتحقق مما تعلمته في الوحدة."
    ],
    vocab: [
      { w: "elephant", syl: ["el", "e", "phant"], ar: "فيل", art: "elephant" },
      { w: "zebra", syl: ["ze", "bra"], ar: "حمار وحشي", art: "zebra" },
      { w: "leopard", syl: ["leop", "ard"], ar: "فهد", art: "leopard" },
      { w: "vet", syl: ["vet"], ar: "طبيب بيطري", art: "vet" }
    ],
    phrases: [
      { en: "A giraffe is taller than a zebra.", ar: "الزرافة أطول من الحمار الوحشي." },
      { en: "Vets keep animals healthy.", ar: "الأطباء البيطريون يحفظون صحة الحيوانات." },
      { en: "We learn from the mistakes of others.", ar: "نتعلم من أخطاء الآخرين." }
    ],
    video: [
      { art: "pawPrint", cap: "Animals live all around us.", ar: "الحيوانات تعيش حولنا في كل مكان.", say: [{ t: "Animals live all around us.", lang: "en", rate: 0.85 }, { t: "الحيوانات تعيش حولنا في كل مكان.", lang: "ar" }], hold: 4000 },
      { art: "leopard", cap: "Some animals are endangered.", ar: "بعض الحيوانات مهددة بالانقراض.", say: [{ t: "Some animals are endangered.", lang: "en", rate: 0.85 }, { t: "بعض الحيوانات مهددة بالانقراض.", lang: "ar" }], hold: 4200 },
      { art: "protect", cap: "We protect animals and their homes.", ar: "نحمي الحيوانات وبيوتها.", say: [{ t: "We protect animals and their homes.", lang: "en", rate: 0.85 }, { t: "نحمي الحيوانات وبيوتها.", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ is black and white.", options: ["monkey", "zebra", "bear"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A mouse is ___ than a rabbit.", options: ["smaller", "small", "smallest"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: His house is ___ than mine.", options: ["big", "bigger", "biggest"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The fox was ___ and did not go into the cave.", options: ["wise", "sick", "weak"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: ___ check the animals and keep them healthy.", options: ["Vets", "Visitors", "Pilots"], ans: 0 },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: We learn from the mistakes of others.", label: "We learn from the mistakes of others.", ans: true },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: The elephant is smaller than the monkey.", label: "The elephant is smaller than the monkey.", ans: false },
      { type: "word", prompt: "أي كلمة تعني فهد؟", art: "leopard", options: ["leopard", "lemon"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "A giraffe is taller than a zebra." }
    ]
  }
};

/* ---------- wire unit 3 into the app ---------- */
Object.assign(LESSONS, U3_LESSONS);
UNITS.push({
  n: 3, ready: true, color: "coral", icon: "pawPrint",
  en: "Animals In Our World", ar: "الحيوانات في عالمنا",
  lessons: ["u3l1", "u3l2", "u3l3", "u3l4", "u3l5", "u3l6", "u3l7", "u3l8", "u3l9"]
});

BANK.groups.push(
  {
    id: "u3q1", n: 13, back: "#/bank", kicker: "الوحدة 3 · تدريب 1",
    en: "Amazing Animals", ar: "حيوانات رائعة",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ has a long neck and eats leaves from tall trees.", options: ["giraffe", "zebra", "bear", "lion"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ uses its trunk to spray water.", options: ["monkey", "elephant", "lion", "bear"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ has a striped coat and runs in groups.", options: ["zebra", "giraffe", "monkey", "elephant"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ hunts animals at night.", options: ["bear", "monkey", "lion", "zebra"], ans: 2 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ climbs trees and has a long tail.", options: ["elephant", "monkey", "giraffe", "zebra"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ has thick fur and sharp claws.", options: ["bear", "giraffe", "zebra", "lion"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A ___ is big and gray.", options: ["monkey", "bear", "elephant", "zebra"], ans: 2 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Nadia's dad works as a forest ___.", options: ["guide", "vet", "owner", "pilot"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Visitors see monkeys ___ trees.", options: ["drinking", "climbing", "sleeping", "eating"], ans: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The giraffe eats leaves from tall trees." }
    ]
  },
  {
    id: "u3q2", n: 14, back: "#/bank", kicker: "الوحدة 3 · تدريب 2",
    en: "Taking Care of Animals", ar: "العناية بالحيوانات",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: ___ check the animals and keep them healthy.", options: ["Vets", "Visitors", "Pilots", "Farmers"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Pets need care from their ___ every day.", options: ["cages", "owners", "zoos", "nets"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Elephants need ___ spaces than monkeys.", options: ["smaller", "bigger", "hotter", "colder"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wild animals need clean water and ___ places.", options: ["safe", "noisy", "dark", "small"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A bird needs a clean ___.", options: ["cage", "cave", "carpet", "cup"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: ___ officers protect the trees and the animals.", options: ["Forest", "Police", "Post", "Bus"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Dogs need ___.", options: ["exercise", "sweets", "paint", "books"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Rabbits eat fresh ___.", options: ["meat", "vegetables", "bread", "cheese"], ans: 1 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Being kind to animals makes our world better.", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "When we care for animals, we make a safer place for them." }
    ]
  },
  {
    id: "u3q3", n: 15, back: "#/bank", kicker: "الوحدة 3 · تدريب 3",
    en: "Comparative Adjectives", ar: "صفة المقارنة",
    quiz: [
      { type: "letter", prompt: "اختر الصيغة الصحيحة: Elephants are ___ than monkeys.", options: ["big", "bigger", "biggest", "bigly"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: The weather today is ___ than yesterday.", options: ["cold", "colder", "coldest", "colds"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: He is ___ than his brother.", options: ["tall", "taller", "tallest", "tally"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: Marwa is ___ than her sister.", options: ["lazyer", "lazier", "lazy", "laziest"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: Cats are ___ than lions.", options: ["safe", "safer", "safest", "safes"], ans: 1 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: Rabbits are ___ than other animals.", options: ["healthier", "healthy", "healthiest", "health"], ans: 0 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: A mouse is ___ than a rabbit.", options: ["smaller", "small", "smallest", "smally"], ans: 0 },
      { type: "letter", prompt: "اختر الصيغة الصحيحة: A cheetah is ___ than a turtle.", options: ["fast", "faster", "fastest", "fasts"], ans: 1 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "We add -er to short adjectives to compare two things.", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "A giraffe is taller than a zebra." }
    ]
  },
  {
    id: "u3q4", n: 16, back: "#/bank", kicker: "الوحدة 3 · تدريب 4",
    en: "The Old Lion and the Fox", ar: "الأسد العجوز والثعلب",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The lion was old and ___.", options: ["strong", "weak", "young", "fast"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The lion pretended to be ___.", options: ["sick", "happy", "hungry", "angry"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The fox did not go into the ___.", options: ["cave", "zoo", "park", "garden"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The fox saw many ___ going into the cave.", options: ["footprints", "baskets", "pictures", "letters"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: None of the animals came ___ of the cave.", options: ["out", "in", "up", "on"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The fox was ___ than the other animals.", options: ["wiser", "weaker", "slower", "hungrier"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: What is the moral of the story?", options: ["Learn from the mistakes of others.", "Always visit a sick lion.", "Never walk in the forest.", "Eat a good breakfast."], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The lion used a clever ___.", options: ["trick", "song", "book", "hat"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: To pretend means to ___.", options: ["act like something is true when it is not", "run very fast", "eat a lot of food", "sleep all day"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "I learn from the mistakes of others." }
    ]
  },
  {
    id: "u3q5", n: 17, back: "#/bank", kicker: "الوحدة 3 · تدريب 5",
    en: "Blends and Endangered Animals", ar: "الأصوات والحيوانات المهددة",
    quiz: [
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /fr/:", options: ["drum", "fruit", "plant", "plate"], ans: 1 },
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /dr/:", options: ["drum", "frog", "plane", "flag"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /pl/:", options: ["plant", "fruit", "draw", "frog"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي بها الصوت /dr/:", options: ["draw", "plate", "fruit", "frog"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The Arabian ___ is one of the most endangered animals in Egypt.", options: ["leopard", "rabbit", "monkey", "zebra"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ lives in the Red Sea and eats sea grass.", options: ["dugong", "bear", "lion", "giraffe"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We must ___ their homes.", options: ["protect", "sell", "burn", "close"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: ___ is dangerous for sea animals.", options: ["Pollution", "Water", "Grass", "Sand"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Animals' homes are getting ___.", options: ["smaller", "bigger", "colder", "newer"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "If we do not act now, these animals could disappear forever." }
    ]
  },
  {
    id: "u3q6", n: 18, back: "#/bank", kicker: "الوحدة 3 · تدريب 6",
    en: "Unit 3 Review", ar: "مراجعة الوحدة 3",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ has a striped coat.", options: ["zebra", "bear", "lion", "elephant"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A giraffe is ___ than a zebra.", options: ["taller", "tall", "tallest", "tallness"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Vets keep animals ___.", options: ["healthy", "angry", "hungry", "noisy"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The fox was wise and stayed ___.", options: ["safe", "sick", "late", "cold"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A bird needs a clean ___.", options: ["cage", "cave", "cup", "coat"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /pl/:", options: ["plane", "fruit", "drum", "frog"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Endangered animals are in danger of ___.", options: ["disappearing", "playing", "sleeping", "running"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The lion ___ to be sick.", options: ["pretended", "played", "walked", "slept"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We learn from the ___ of others.", options: ["mistakes", "baskets", "pictures", "footprints"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "A good report has a clear title." }
    ]
  }
);
