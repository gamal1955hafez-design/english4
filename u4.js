/* ============================================================
   Unit 4 · Egypt, My Homeland — lessons and assessments
   Written from the Ministry book (unit 4, pages 61-78).
   Every picture is drawn in art4.js.
   ============================================================ */

const U4_LESSONS = {

  /* ======================= UNIT 4 · LESSON 1 ======================= */
  u4l1: {
    id: "u4l1", unit: 4, n: 1, kind: "talk", color: "coral",
    en: "Exploring Egypt with Ali!", ar: "نكتشف مصر مع علي!", icon: "egyptMap",
    goals: [
      "أسمع حوارًا بين مرشد سياحي وسائح في مصر وأفهمه.",
      "أسمّي أماكن مشهورة: the Pyramids · the Nile · Cairo Tower · Khan Al-Khalili · Siwa Oasis · the Egyptian Museum.",
      "أقول ماذا يفعل السائح في كل مكان."
    ],
    dialog: [
      { who: "Ali", en: "Hi, I'm Ali! I work as a tour guide in Egypt. Welcome to Egypt!", ar: "أهلاً، أنا علي! أعمل مرشدًا سياحيًا في مصر. أهلاً بك في مصر!" },
      { who: "John", en: "Nice to meet you, Ali! I'm John. This is my first time in Egypt.", ar: "تشرفت يا علي! أنا جون. هذه أول مرة أزور فيها مصر." },
      { who: "Ali", en: "You will like it here! The Pyramids are very old and very big. Tourists take many pictures here.", ar: "ستحب المكان! الأهرامات قديمة جدًا وكبيرة جدًا. يأخذ السياح صورًا كثيرة هنا." },
      { who: "John", en: "Great! Can I ride a camel, too?", ar: "رائع! هل أستطيع ركوب جمل أيضًا؟" },
      { who: "Ali", en: "Yes! Many people ride camels near the Pyramids. It's fun!", ar: "نعم! كثير من الناس يركبون الجمال قرب الأهرامات. إنه ممتع!" },
      { who: "John", en: "What can we visit after the Pyramids?", ar: "ماذا نزور بعد الأهرامات؟" },
      { who: "Ali", en: "We can visit the Egyptian Museum. It is full of treasures and history.", ar: "يمكننا زيارة المتحف المصري. إنه مليء بالكنوز والتاريخ." },
      { who: "John", en: "I love history! Are there more places to visit?", ar: "أحب التاريخ! هل هناك أماكن أخرى للزيارة؟" },
      { who: "Ali", en: "Yes! We can go to Khan Al-Khalili to buy gifts, and we can see the Nile and Cairo Tower.", ar: "نعم! يمكننا الذهاب إلى خان الخليلي لشراء الهدايا، ويمكننا رؤية النيل وبرج القاهرة." },
      { who: "John", en: "What is the Nile like?", ar: "كيف يبدو النيل؟" },
      { who: "Ali", en: "It is a very long river. Boats sail on it, and it gives water to our country.", ar: "إنه نهر طويل جدًا. تبحر فيه المراكب، ويعطي الماء لبلدنا." },
      { who: "John", en: "That sounds wonderful! And Siwa Oasis?", ar: "يبدو رائعًا! وماذا عن واحة سيوة؟" },
      { who: "Ali", en: "Siwa is an oasis in the desert. It has lots of trees and water, and people go there to swim and take photos.", ar: "سيوة واحة في الصحراء. فيها أشجار وماء كثير، ويذهب الناس إليها للسباحة والتقاط الصور." },
      { who: "John", en: "I want to visit every place. Egypt is amazing!", ar: "أريد زيارة كل مكان. مصر رائعة!" }
    ],
    vocab: [
      { w: "pyramids", syl: ["pyr", "a", "mids"], ar: "الأهرامات", art: "pyramid" },
      { w: "Nile", syl: ["Nile"], ar: "النيل", art: "nileRiver" },
      { w: "Cairo Tower", syl: ["Cai", "ro Tow", "er"], ar: "برج القاهرة", art: "cairoTower" },
      { w: "Khan Al-Khalili", syl: ["Khan Al-Kha", "li", "li"], ar: "خان الخليلي", art: "bazaar" },
      { w: "Siwa Oasis", syl: ["Si", "wa O", "a", "sis"], ar: "واحة سيوة", art: "oasis" },
      { w: "museum", syl: ["mu", "se", "um"], ar: "متحف", art: "museum" }
    ],
    phrases: [
      { en: "Tourists take many pictures at the Pyramids.", ar: "يأخذ السياح صورًا كثيرة عند الأهرامات." },
      { en: "Boats sail on the Nile River.", ar: "المراكب تبحر في نهر النيل." },
      { en: "We can go to Khan Al-Khalili to buy gifts.", ar: "يمكننا الذهاب إلى خان الخليلي لشراء الهدايا." },
      { en: "The Egyptian Museum is full of history.", ar: "المتحف المصري مليء بالتاريخ." },
      { en: "Siwa Oasis has lots of trees and water.", ar: "واحة سيوة فيها أشجار وماء كثير." }
    ],
    video: [
      { art: "pyramid", cap: "The Pyramids are in Egypt.", ar: "الأهرامات في مصر.", say: [{ t: "The Pyramids are in Egypt.", lang: "en", rate: 0.85 }, { t: "الأهرامات في مصر.", lang: "ar" }], hold: 3800 },
      { art: "nileRiver", cap: "Boats sail on the Nile River.", ar: "المراكب تبحر في نهر النيل.", say: [{ t: "Boats sail on the Nile River.", lang: "en", rate: 0.85 }, { t: "المراكب تبحر في نهر النيل.", lang: "ar" }], hold: 4000 },
      { art: "museum", cap: "The Egyptian Museum is full of treasures.", ar: "المتحف المصري مليء بالكنوز.", say: [{ t: "The Egyptian Museum is full of treasures.", lang: "en", rate: 0.85 }, { t: "المتحف المصري مليء بالكنوز.", lang: "ar" }], hold: 4400 },
      { art: "bazaar", cap: "We buy gifts at Khan Al-Khalili.", ar: "نشتري الهدايا من خان الخليلي.", say: [{ t: "We buy gifts at Khan Al-Khalili.", lang: "en", rate: 0.85 }, { t: "نشتري الهدايا من خان الخليلي.", lang: "ar" }], hold: 4200 },
      { art: "cairoTower", cap: "We can see Cairo from the top of Cairo Tower.", ar: "نرى القاهرة من أعلى برج القاهرة.", say: [{ t: "We can see Cairo from the top of Cairo Tower.", lang: "en", rate: 0.85 }, { t: "نرى القاهرة من أعلى برج القاهرة.", lang: "ar" }], hold: 4600 }
    ],
    quiz: [
      { type: "word", prompt: "أين نرى آثار مصر القديمة؟", art: "pyramid", options: ["pyramids", "museum"], ans: 0 },
      { type: "word", prompt: "أي مكان فيه أشجار وماء في الصحراء؟", art: "oasis", options: ["oasis", "tower"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "nileRiver", label: "Nile", ans: true },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "cairoTower", label: "museum", ans: false },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "pyramid", w: "Pyramids" }, { art: "nileRiver", w: "Nile" }, { art: "bazaar", w: "bazaar" }] },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "museum", say: "museum", options: ["museum", "bazaar"], ans: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص في الكلمة", art: "oasis", word: "oasis", idx: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Tourists ride ___ near the Pyramids.", options: ["camels", "boats", "trains"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Egypt has many amazing places to visit." }
    ]
  },

  /* ======================= UNIT 4 · LESSON 2 ======================= */
  u4l2: {
    id: "u4l2", unit: 4, n: 2, kind: "reading", color: "mint",
    en: "The Places We Go in Our City", ar: "أماكن نذهب إليها في مدينتنا", icon: "hospital",
    goals: [
      "أقرأ نصًّا عن أماكن مهمة في المدينة وأفهمه.",
      "أعرف معاني: hospital · library · post office · shopping mall · museum · school.",
      "أقول لماذا كل مكان مهم."
    ],
    text: {
      title: "The Places We Go in Our City",
      ar: "أماكن مدينتنا — كل مكان يساعد الناس بطريقته.",
      lines: [
        "Our city has many important places that help people every day.",
        "One important place is the school.",
        "Students go there to learn and meet friends, and teachers help them.",
        "The library has many books to read or borrow.",
        "Another important place is the hospital.",
        "Doctors and nurses help sick people feel better.",
        "Next to the hospital is the post office.",
        "People send letters and packages there to stay connected.",
        "The shopping mall has many shops.",
        "People buy things and eat there.",
        "Behind it is a museum with treasures that teach us about our history.",
        "These places make our city a great place to live."
      ]
    },
    vocab: [
      { w: "school", syl: ["school"], ar: "مدرسة", art: "school" },
      { w: "library", syl: ["li", "bra", "ry"], ar: "مكتبة", art: "library" },
      { w: "hospital", syl: ["hos", "pi", "tal"], ar: "مستشفى", art: "hospital" },
      { w: "post office", syl: ["post of", "fice"], ar: "مكتب البريد", art: "postOffice" },
      { w: "shopping mall", syl: ["shop", "ping mall"], ar: "مول تجاري", art: "shoppingMall" },
      { w: "museum", syl: ["mu", "se", "um"], ar: "متحف", art: "museum" }
    ],
    phrases: [
      { en: "We borrow books from the library.", ar: "نستعير الكتب من المكتبة." },
      { en: "Doctors and nurses work in the hospital.", ar: "الأطباء والممرضات يعملون في المستشفى." },
      { en: "People send letters at the post office.", ar: "يرسل الناس الرسائل من مكتب البريد." },
      { en: "People buy things at the shopping mall.", ar: "يشتري الناس الأشياء من المول." }
    ],
    video: [
      { art: "school", cap: "Students learn at school.", ar: "الطلاب يتعلمون في المدرسة.", say: [{ t: "Students learn at school.", lang: "en", rate: 0.85 }, { t: "الطلاب يتعلمون في المدرسة.", lang: "ar" }], hold: 3800 },
      { art: "library", cap: "We borrow books from the library.", ar: "نستعير الكتب من المكتبة.", say: [{ t: "We borrow books from the library.", lang: "en", rate: 0.85 }, { t: "نستعير الكتب من المكتبة.", lang: "ar" }], hold: 4000 },
      { art: "hospital", cap: "Doctors help sick people in the hospital.", ar: "الأطباء يساعدون المرضى في المستشفى.", say: [{ t: "Doctors help sick people in the hospital.", lang: "en", rate: 0.85 }, { t: "الأطباء يساعدون المرضى في المستشفى.", lang: "ar" }], hold: 4400 },
      { art: "postOffice", cap: "We send letters at the post office.", ar: "نرسل الرسائل من مكتب البريد.", say: [{ t: "We send letters at the post office.", lang: "en", rate: 0.85 }, { t: "نرسل الرسائل من مكتب البريد.", lang: "ar" }], hold: 4200 },
      { art: "shoppingMall", cap: "People buy things at the shopping mall.", ar: "يشتري الناس الأشياء من المول.", say: [{ t: "People buy things at the shopping mall.", lang: "en", rate: 0.85 }, { t: "يشتري الناس الأشياء من المول.", lang: "ar" }], hold: 4400 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We borrow books from the ___.", options: ["library", "hospital", "post office"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Doctors and nurses work in the ___.", options: ["hospital", "school", "mall"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: People send letters at the ___.", options: ["post office", "museum", "library"], ans: 0 },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: The library has many books to borrow.", label: "The library has many books to borrow.", ans: true },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: The post office is next to the hospital.", label: "The post office is next to the hospital.", ans: true },
      { type: "word", prompt: "أين نشتري الأشياء ونأكل؟", art: "shoppingMall", options: ["shopping mall", "library"], ans: 0 },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "library", w: "library" }, { art: "hospital", w: "hospital" }, { art: "postOffice", w: "post office" }] },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "museum", say: "museum", options: ["museum", "mall"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "These places make our city a great place to live." }
    ]
  },

  /* ======================= UNIT 4 · LESSON 3 ======================= */
  u4l3: {
    id: "u4l3", unit: 4, n: 3, kind: "grammar", color: "sun",
    en: "Prepositions of Place", ar: "حروف الجر للمكان", icon: "prepIn",
    goals: [
      "أستخدم in · on · under · in front of · next to · between · behind.",
      "أصف مكان الأشياء في الصورة.",
      "أصحح حرف الجر الخطأ في الجملة."
    ],
    grammar: {
      title: "Prepositions of Place — حروف الجر للمكان",
      rule: [
        "in: داخل الشيء — The cat is in the box.",
        "on: على سطح الشيء — The cat is on the box.",
        "under: تحت الشيء — The cat is under the box.",
        "in front of: أمام الشيء — The cat is in front of the box.",
        "next to: بجانب الشيء — The cat is next to the box.",
        "between: بين شيئين — The cat is between the two boxes.",
        "behind: خلف الشيء — The cat is behind the box."
      ],
      examples: [
        "The cat is in the box.",
        "The cat is on the box.",
        "The cat is under the box.",
        "The cat is in front of the box.",
        "The cat is between the two boxes.",
        "The cat is behind the box."
      ]
    },
    vocab: [
      { w: "in front of", syl: ["in front", " of"], ar: "أمام", art: "prepInFront" },
      { w: "next to", syl: ["next", " to"], ar: "بجانب", art: "prepNextTo" },
      { w: "between", syl: ["be", "tween"], ar: "بين", art: "prepBetween" },
      { w: "behind", syl: ["be", "hind"], ar: "خلف", art: "prepBehind" },
      { w: "in", syl: ["in"], ar: "داخل", art: "prepIn" },
      { w: "on", syl: ["on"], ar: "على", art: "prepOn" }
    ],
    phrases: [
      { en: "The book is on the table.", ar: "الكتاب على الطاولة." },
      { en: "The bag is under the chair.", ar: "الحقيبة تحت الكرسي." },
      { en: "The school is next to the hospital.", ar: "المدرسة بجانب المستشفى." },
      { en: "The museum is between the mall and the library.", ar: "المتحف بين المول والمكتبة." }
    ],
    video: [
      { art: "prepInFront", cap: "The cat is in front of the box.", ar: "القطة أمام الصندوق.", say: [{ t: "The cat is in front of the box.", lang: "en", rate: 0.82 }, { t: "القطة أمام الصندوق.", lang: "ar" }], hold: 4200 },
      { art: "prepNextTo", cap: "The cat is next to the box.", ar: "القطة بجانب الصندوق.", say: [{ t: "The cat is next to the box.", lang: "en", rate: 0.82 }, { t: "القطة بجانب الصندوق.", lang: "ar" }], hold: 4000 },
      { art: "prepBetween", cap: "The cat is between the two boxes.", ar: "القطة بين الصندوقين.", say: [{ t: "The cat is between the two boxes.", lang: "en", rate: 0.82 }, { t: "القطة بين الصندوقين.", lang: "ar" }], hold: 4400 },
      { art: "prepBehind", cap: "The cat is behind the box.", ar: "القطة خلف الصندوق.", say: [{ t: "The cat is behind the box.", lang: "en", rate: 0.82 }, { t: "القطة خلف الصندوق.", lang: "ar" }], hold: 4000 },
      { art: "prepOn", cap: "The cat is on the box.", ar: "القطة على الصندوق.", say: [{ t: "The cat is on the box.", lang: "en", rate: 0.82 }, { t: "القطة على الصندوق.", lang: "ar" }], hold: 3800 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر حرف الجر الصحيح: The cat is ___ the box. (داخل)", options: ["in", "on", "under"], ans: 0 },
      { type: "letter", prompt: "اختر حرف الجر الصحيح: The cat is ___ the box. (على)", options: ["in", "on", "behind"], ans: 1 },
      { type: "letter", prompt: "اختر حرف الجر الصحيح: The cat is ___ the box. (تحت)", options: ["under", "on", "next to"], ans: 0 },
      { type: "letter", prompt: "اختر حرف الجر الصحيح: The cat is ___ the box. (أمام)", options: ["behind", "in front of", "between"], ans: 1 },
      { type: "letter", prompt: "اختر حرف الجر الصحيح: The cat is ___ the two boxes. (بين)", options: ["between", "next to", "on"], ans: 0 },
      { type: "letter", prompt: "اختر حرف الجر الصحيح: The cat is ___ the box. (خلف)", options: ["behind", "in", "under"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن next to؟", art: "prepNextTo", options: ["next to", "between"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "prepBetween", label: "between", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The cat is in front of the box." }
    ]
  },

  /* ======================= UNIT 4 · LESSON 4 ======================= */
  u4l4: {
    id: "u4l4", unit: 4, n: 4, kind: "reading", color: "purple",
    en: "The World of Big Numbers", ar: "عالم الأعداد الكبيرة", icon: "bigNumber",
    goals: [
      "أقرأ أعدادًا كبيرة: thousand · million · billion.",
      "أعرف أن البليون ألف مليون.",
      "أقرأ عددًا كبيرًا بالكلمات."
    ],
    text: {
      title: "Big Numbers",
      ar: "الأعداد الكبيرة — كيف نقول الأعداد الملايين والمليارات.",
      lines: [
        "A thousand is 1,000.",
        "A million is a thousand thousand: 1,000,000.",
        "A billion is a thousand million: 1,000,000,000.",
        "China has one of the world's largest populations.",
        "In 1980, the population of China reached about one billion people.",
        "Egypt has more than a hundred million people.",
        "We write big numbers with commas to read them easily.",
        "We read 8,199,590,341 as: eight billion, one hundred ninety-nine million, five hundred ninety thousand, three hundred and forty-one."
      ]
    },
    vocab: [
      { w: "thousand", syl: ["thou", "sand"], ar: "ألف", art: "bigNumber" },
      { w: "million", syl: ["mil", "lion"], ar: "مليون", art: "bigNumber" },
      { w: "billion", syl: ["bil", "lion"], ar: "مليار", art: "bigNumber" },
      { w: "population", syl: ["pop", "u", "la", "tion"], ar: "عدد السكان", art: "population" },
      { w: "number", syl: ["num", "ber"], ar: "عدد", art: "bigNumber" }
    ],
    phrases: [
      { en: "A billion is a thousand million.", ar: "المليار ألف مليون." },
      { en: "One million is 1,000,000.", ar: "المليون هو 1,000,000." },
      { en: "China has a very big population.", ar: "الصين عدد سكانها كبير جدًا." }
    ],
    video: [
      { art: "bigNumber", cap: "A billion is 1,000,000,000.", ar: "المليار هو 1,000,000,000.", say: [{ t: "A billion is one thousand million.", lang: "en", rate: 0.82 }, { t: "المليار ألف مليون.", lang: "ar" }], hold: 4200 },
      { art: "population", cap: "China has a very big population.", ar: "الصين عدد سكانها كبير جدًا.", say: [{ t: "China has a very big population.", lang: "en", rate: 0.85 }, { t: "الصين عدد سكانها كبير جدًا.", lang: "ar" }], hold: 4400 },
      { art: "egyptMap", cap: "Egypt has more than a hundred million people.", ar: "مصر عدد سكانها أكثر من مئة مليون.", say: [{ t: "Egypt has more than a hundred million people.", lang: "en", rate: 0.85 }, { t: "مصر عدد سكانها أكثر من مئة مليون.", lang: "ar" }], hold: 4600 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A million is ___ thousand.", options: ["a hundred", "a thousand", "ten"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A billion is ___ million.", options: ["a hundred", "ten", "a thousand"], ans: 2 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: 1,000,000 is ___.", options: ["a million", "a billion", "a thousand"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: 1,000,000,000 is ___.", options: ["a million", "a billion", "a thousand"], ans: 1 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ of China is very big.", options: ["population", "number", "billion"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن عدد كبير؟", art: "bigNumber", options: ["billion", "population"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "population", label: "population", ans: true },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "bigNumber", say: "billion", options: ["billion", "million"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "A billion is a thousand million." }
    ]
  },

  /* ======================= UNIT 4 · LESSON 5 ======================= */
  u4l5: {
    id: "u4l5", unit: 4, n: 5, kind: "phonics", color: "mint",
    en: "Phonics: The /p/ and /b/ Sounds", ar: "الصوتيات: الصوتان /p/ و /b/", icon: "pan",
    goals: [
      "أسمع الفرق بين الصوتين /p/ و /b/.",
      "أقرأ كلمات بها /p/: pear · pin · pond · pan.",
      "أقرأ كلمات بها /b/: bear · bat · bin."
    ],
    vocab: [
      { w: "pear", syl: ["pear"], ar: "كمثرى", art: "pear" },
      { w: "pin", syl: ["pin"], ar: "دبوس", art: "pin" },
      { w: "pond", syl: ["pond"], ar: "بركة", art: "pond" },
      { w: "pan", syl: ["pan"], ar: "مقلاة", art: "pan" },
      { w: "bat", syl: ["bat"], ar: "خفاش", art: "bat" },
      { w: "bear", syl: ["bear"], ar: "دب", art: "bear" }
    ],
    phrases: [
      { en: "The /p/ sound is voiceless: pear · pin · pond.", ar: "الصوت /p/ مهموس: pear · pin · pond." },
      { en: "The /b/ sound is voiced: bear · bat · bin.", ar: "الصوت /b/ مجهور: bear · bat · bin." },
      { en: "The ducks swim in the pond.", ar: "البط يسبح في البركة." }
    ],
    video: [
      { art: "pear", cap: "The pear is sweet.", ar: "الكمثرى حلوة.", say: [{ t: "The pear is sweet.", lang: "en", rate: 0.8 }, { t: "الكمثرى حلوة.", lang: "ar" }], hold: 3600 },
      { art: "pond", cap: "The ducks swim in the pond.", ar: "البط يسبح في البركة.", say: [{ t: "The ducks swim in the pond.", lang: "en", rate: 0.8 }, { t: "البط يسبح في البركة.", lang: "ar" }], hold: 4000 },
      { art: "pan", cap: "Mum cooks eggs in the pan.", ar: "أمي تطهو البيض في المقلاة.", say: [{ t: "Mum cooks eggs in the pan.", lang: "en", rate: 0.8 }, { t: "أمي تطهو البيض في المقلاة.", lang: "ar" }], hold: 4000 },
      { art: "bat", cap: "The bat flies at night.", ar: "الخفاش يطير في الليل.", say: [{ t: "The bat flies at night.", lang: "en", rate: 0.8 }, { t: "الخفاش يطير في الليل.", lang: "ar" }], hold: 3800 },
      { art: "bear", cap: "The bear is a big animal.", ar: "الدب حيوان كبير.", say: [{ t: "The bear is a big animal.", lang: "en", rate: 0.8 }, { t: "الدب حيوان كبير.", lang: "ar" }], hold: 3800 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /p/:", options: ["bear", "pear", "bat"], ans: 1 },
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /b/:", options: ["bin", "pin", "pond"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /p/:", options: ["pond", "bond", "bear"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /b/:", options: ["pan", "bat", "peak"], ans: 1 },
      { type: "word", prompt: "أي صورة تبدأ كلمتها بالصوت /p/؟", art: "pond", options: ["pond", "bat"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "pan", label: "pan", ans: true },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "pear", w: "pear" }, { art: "bat", w: "bat" }, { art: "pond", w: "pond" }] },
      { type: "missing", prompt: "اكتب الحرف الناقص في الكلمة", art: "pin", word: "pin", idx: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "We throw our trash in the bin." }
    ]
  },

  /* ======================= UNIT 4 · LESSON 6 ======================= */
  u4l6: {
    id: "u4l6", unit: 4, n: 6, kind: "reading", color: "purple",
    en: "A Visit to St. Catherine Mountain", ar: "زيارة إلى جبل سانت كاترين", icon: "mountain",
    goals: [
      "أقرأ تدوينة عن جبل سانت كاترين وأفهمها.",
      "أعرف معاني: mountain · tourists · climb · jacket · history.",
      "أقول لماذا يزور الناس هذا المكان."
    ],
    text: {
      title: "A Visit to St. Catherine Mountain",
      ar: "زيارة إلى جبل سانت كاترين — مكان مشهور في جنوب سيناء.",
      lines: [
        "Many tourists visit St. Catherine Mountain in South Sinai, Egypt.",
        "They wake up early to climb, and they wear warm clothes because it is cold.",
        "Along the way, they see colourful rocks and small plants, and some take pictures.",
        "At the top, they visit the old monastery and learn about its history.",
        "St. Catherine is a popular place for nature, adventure and fun with friends and family.",
        "People visit it to learn about history and enjoy the natural world."
      ]
    },
    vocab: [
      { w: "mountain", syl: ["moun", "tain"], ar: "جبل", art: "mountain" },
      { w: "tourists", syl: ["tour", "ists"], ar: "سائحون", art: "tourGuide" },
      { w: "climb", syl: ["climb"], ar: "يتسلق", art: "up" },
      { w: "jacket", syl: ["jack", "et"], ar: "سترة", art: "jacket" },
      { w: "picture", syl: ["pic", "ture"], ar: "صورة", art: "picture" },
      { w: "history", syl: ["his", "to", "ry"], ar: "تاريخ", art: "openBook" }
    ],
    phrases: [
      { en: "Tourists wake up early to climb the mountain.", ar: "يستيقظ السائحون مبكرًا لتسلق الجبل." },
      { en: "They wear warm clothes because it is cold.", ar: "يلبسون ملابس دافئة لأن الجو بارد." },
      { en: "At the top, they visit the old monastery.", ar: "في القمة يزورون الدير القديم." }
    ],
    video: [
      { art: "mountain", cap: "Tourists climb St. Catherine Mountain.", ar: "السائحون يتسلقون جبل سانت كاترين.", say: [{ t: "Tourists climb St. Catherine Mountain.", lang: "en", rate: 0.85 }, { t: "السائحون يتسلقون جبل سانت كاترين.", lang: "ar" }], hold: 4400 },
      { art: "jacket", cap: "They wear warm clothes because it is cold.", ar: "يلبسون ملابس دافئة لأن الجو بارد.", say: [{ t: "They wear warm clothes because it is cold.", lang: "en", rate: 0.85 }, { t: "يلبسون ملابس دافئة لأن الجو بارد.", lang: "ar" }], hold: 4600 },
      { art: "picture", cap: "They take pictures of the colourful rocks.", ar: "يأخذون صورًا للصخور الملونة.", say: [{ t: "They take pictures of the colourful rocks.", lang: "en", rate: 0.85 }, { t: "يأخذون صورًا للصخور الملونة.", lang: "ar" }], hold: 4400 },
      { art: "openBook", cap: "At the top they learn about history.", ar: "في القمة يتعلمون عن التاريخ.", say: [{ t: "At the top they learn about history.", lang: "en", rate: 0.85 }, { t: "في القمة يتعلمون عن التاريخ.", lang: "ar" }], hold: 4400 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: St. Catherine Mountain is in ___.", options: ["South Sinai", "Cairo", "Siwa"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Tourists wear ___ clothes because it is cold.", options: ["warm", "thin", "new"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: At the top, they visit the old ___.", options: ["monastery", "mall", "school"], ans: 0 },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: Tourists wake up early to climb the mountain.", label: "Tourists wake up early to climb the mountain.", ans: true },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: The mountain is in North Sinai.", label: "The mountain is in North Sinai.", ans: false },
      { type: "word", prompt: "أي صورة تعبّر عن mountain؟", art: "mountain", options: ["mountain", "mall"], ans: 0 },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "mountain", w: "mountain" }, { art: "jacket", w: "jacket" }, { art: "picture", w: "picture" }] },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "tourGuide", say: "tourists", options: ["tourists", "teachers"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "People visit it to enjoy the natural world." }
    ]
  },

  /* ======================= UNIT 4 · LESSON 7 ======================= */
  u4l7: {
    id: "u4l7", unit: 4, n: 7, kind: "writing", color: "coral",
    en: "Writing: A Blog Post", ar: "الكتابة: تدوينة", icon: "blog",
    goals: [
      "أقرأ تدوينة عن مكان في مصر وأفهم أجزاءها.",
      "أعرف ما تحتاجه التدوينة الجيدة: title · writer's name · date · details.",
      "أكتب تدوينة عن مكان أحبه في مصر."
    ],
    writing: {
      title: "A Visit to St. Catherine Mountain",
      model: [
        "A Visit to St. Catherine Mountain",
        "By Tarek",
        "March 15, 2024",
        "Many tourists visit St. Catherine Mountain in South Sinai, Egypt.",
        "They wake up early to climb, and wear warm clothes because it is cold.",
        "Along the way, they see colourful rocks and small plants, and some take pictures.",
        "At the top, they visit the old monastery and learn about its history.",
        "St. Catherine is a popular place for nature, adventure and fun with friends and family."
      ],
      task: "اكتب تدوينة عن مكان في مصر تحبه: عنوان واضح، ثم اسم الكاتب، ثم التاريخ، ثم تفاصيل مدهشة تصف ما تراه وتسمعه، واذكر لماذا ينبغي أن يزوره الناس."
    },
    vocab: [
      { w: "blog", syl: ["blog"], ar: "تدوينة", art: "blog" },
      { w: "title", syl: ["ti", "tle"], ar: "عنوان", art: "title" },
      { w: "date", syl: ["date"], ar: "تاريخ", art: "calendar" },
      { w: "writer", syl: ["wri", "ter"], ar: "كاتب", art: "signature" }
    ],
    phrases: [
      { en: "A good blog has a clear title.", ar: "التدوينة الجيدة لها عنوان واضح." },
      { en: "The writer's name shows who wrote the post.", ar: "اسم الكاتب يوضح من كتب التدوينة." },
      { en: "The date shows when the post was written.", ar: "التاريخ يوضح متى كُتبت التدوينة." }
    ],
    video: [
      { art: "blog", cap: "I write a blog about a place in Egypt.", ar: "أكتب تدوينة عن مكان في مصر.", say: [{ t: "I write a blog about a place in Egypt.", lang: "en", rate: 0.85 }, { t: "أكتب تدوينة عن مكان في مصر.", lang: "ar" }], hold: 4400 },
      { art: "title", cap: "A good blog has a clear title.", ar: "التدوينة الجيدة لها عنوان واضح.", say: [{ t: "A good blog has a clear title.", lang: "en", rate: 0.85 }, { t: "التدوينة الجيدة لها عنوان واضح.", lang: "ar" }], hold: 4200 },
      { art: "calendar", cap: "Write the date of your post.", ar: "اكتب تاريخ تدوينتك.", say: [{ t: "Write the date of your post.", lang: "en", rate: 0.85 }, { t: "اكتب تاريخ تدوينتك.", lang: "ar" }], hold: 4000 },
      { art: "signature", cap: "Write your name under the title.", ar: "اكتب اسمك تحت العنوان.", say: [{ t: "Write your name under the title.", lang: "en", rate: 0.85 }, { t: "اكتب اسمك تحت العنوان.", lang: "ar" }], hold: 4000 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A blog post starts with a clear ___.", options: ["title", "jacket", "pond"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ shows who wrote the post.", options: ["writer's name", "date", "picture"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ shows when the post was written.", options: ["date", "title", "mall"], ans: 0 },
      { type: "word", prompt: "أي كلمة تعني تدوينة؟", art: "blog", options: ["blog", "title"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "calendar", label: "date", ans: true },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "blog", w: "blog" }, { art: "title", w: "title" }, { art: "signature", w: "writer" }] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "St. Catherine is a popular place for nature and adventure." }
    ]
  },

  /* ======================= UNIT 4 · LESSON 8 ======================= */
  u4l8: {
    id: "u4l8", unit: 4, n: 8, kind: "project", color: "purple",
    en: "Think and Create: A Leaflet", ar: "فكر وابتكر: مطوية", icon: "leaflet",
    goals: [
      "أقرأ مطوية عن واحة سيوة وأفهم أجزاءها.",
      "أعرف: main heading · sub-heading · image · call to action.",
      "أصمم مطوية عن مكان في مصر."
    ],
    project: {
      title: "A Leaflet About Siwa Oasis",
      steps: [
        "اكتب عنوانًا رئيسيًا كبيرًا في الأعلى: Welcome to Siwa Oasis!",
        "قسّم الصفحة إلى أعمدة بعناوين صغيرة: Places to see · Local food · What to wear.",
        "أضف صورة أو رسمة لكل جزء.",
        "اكتب تفاصيل مع أسباب الزيارة: Salt Lake · Sweet dates · Desert sunset.",
        "اكتب نصيحة عن الملابس: ملابس صيفية نهارًا، وسترة ليلًا.",
        "أنهِ بدعوة للتواصل: Book now مع رقم هاتف أو بريد إلكتروني."
      ]
    },
    vocab: [
      { w: "leaflet", syl: ["leaf", "let"], ar: "مطوية", art: "leaflet" },
      { w: "heading", syl: ["head", "ing"], ar: "عنوان", art: "title" },
      { w: "image", syl: ["im", "age"], ar: "صورة", art: "picture" },
      { w: "call to action", syl: ["call to ac", "tion"], ar: "دعوة للتواصل", art: "waveHand" }
    ],
    phrases: [
      { en: "A main heading is the big title at the top.", ar: "العنوان الرئيسي هو العنوان الكبير في الأعلى." },
      { en: "A sub-heading is the smaller title.", ar: "العنوان الفرعي هو العنوان الأصغر." },
      { en: "A call to action is an invitation.", ar: "الدعوة للتواصل هي دعوة للزيارة." }
    ],
    video: [
      { art: "leaflet", cap: "This is our leaflet about Siwa Oasis.", ar: "هذه مطويتنا عن واحة سيوة.", say: [{ t: "This is our leaflet about Siwa Oasis.", lang: "en", rate: 0.85 }, { t: "هذه مطويتنا عن واحة سيوة.", lang: "ar" }], hold: 4600 },
      { art: "oasis", cap: "Siwa has lots of trees and water.", ar: "سيوة فيها أشجار وماء كثير.", say: [{ t: "Siwa has lots of trees and water.", lang: "en", rate: 0.85 }, { t: "سيوة فيها أشجار وماء كثير.", lang: "ar" }], hold: 4200 },
      { art: "title", cap: "The main heading is the big title.", ar: "العنوان الرئيسي هو العنوان الكبير.", say: [{ t: "The main heading is the big title.", lang: "en", rate: 0.85 }, { t: "العنوان الرئيسي هو العنوان الكبير.", lang: "ar" }], hold: 4200 },
      { art: "picture", cap: "Add an image to your leaflet.", ar: "أضف صورة إلى مطويتك.", say: [{ t: "Add an image to your leaflet.", lang: "en", rate: 0.85 }, { t: "أضف صورة إلى مطويتك.", lang: "ar" }], hold: 4000 }
    ],
    quiz: [
      { type: "word", prompt: "أي كلمة تعني مطوية؟", art: "leaflet", options: ["leaflet", "blog"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "title", label: "heading", ans: true },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The big title at the top is the ___ heading.", options: ["main", "small", "last"], ans: 0 },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "leaflet", w: "leaflet" }, { art: "picture", w: "image" }, { art: "oasis", w: "Siwa" }] },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A call to action is an ___.", options: ["invitation", "image", "answer"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Welcome to Siwa Oasis!" }
    ]
  },

  /* ======================= UNIT 4 · LESSON 9 ======================= */
  u4l9: {
    id: "u4l9", unit: 4, n: 9, kind: "review", color: "mint",
    en: "Quick Review", ar: "مراجعة سريعة", icon: "egyptMap",
    goals: [
      "أراجع أماكن مصر المشهورة.",
      "أراجع حروف الجر للمكان.",
      "أتحقق مما تعلمته في الوحدة."
    ],
    vocab: [
      { w: "pyramids", syl: ["pyr", "a", "mids"], ar: "الأهرامات", art: "pyramid" },
      { w: "Nile", syl: ["Nile"], ar: "النيل", art: "nileRiver" },
      { w: "museum", syl: ["mu", "se", "um"], ar: "متحف", art: "museum" },
      { w: "library", syl: ["li", "bra", "ry"], ar: "مكتبة", art: "library" }
    ],
    phrases: [
      { en: "The Pyramids are in Egypt.", ar: "الأهرامات في مصر." },
      { en: "The cat is in front of the box.", ar: "القطة أمام الصندوق." },
      { en: "We borrow books from the library.", ar: "نستعير الكتب من المكتبة." }
    ],
    video: [
      { art: "egyptMap", cap: "Egypt has many amazing places.", ar: "مصر فيها أماكن رائعة كثيرة.", say: [{ t: "Egypt has many amazing places.", lang: "en", rate: 0.85 }, { t: "مصر فيها أماكن رائعة كثيرة.", lang: "ar" }], hold: 4200 },
      { art: "pyramid", cap: "The Pyramids are very old.", ar: "الأهرامات قديمة جدًا.", say: [{ t: "The Pyramids are very old.", lang: "en", rate: 0.85 }, { t: "الأهرامات قديمة جدًا.", lang: "ar" }], hold: 3800 },
      { art: "prepBehind", cap: "The cat is behind the box.", ar: "القطة خلف الصندوق.", say: [{ t: "The cat is behind the box.", lang: "en", rate: 0.85 }, { t: "القطة خلف الصندوق.", lang: "ar" }], hold: 4000 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ is a very long river in Egypt.", options: ["Nile", "Tower", "Museum"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We buy gifts at ___.", options: ["Khan Al-Khalili", "the hospital", "the library"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The cat is ___ the box. (خلف)", options: ["behind", "on", "in"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The school is ___ the hospital. (بجانب)", options: ["next to", "between", "under"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: 1,000,000,000 is a ___.", options: ["billion", "million", "thousand"], ans: 0 },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: The library has many books to borrow.", label: "The library has many books to borrow.", ans: true },
      { type: "tf", prompt: "اقرأ وحدد صح أم خطأ: Cairo Tower is very short.", label: "Cairo Tower is very short.", ans: false },
      { type: "word", prompt: "أي كلمة تعني واحة؟", art: "oasis", options: ["oasis", "museum"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Egypt has many amazing places to visit." }
    ]
  }
};

/* ---------- wire unit 4 into the app ---------- */
Object.assign(LESSONS, U4_LESSONS);
UNITS.push({
  n: 4, ready: true, color: "purple", icon: "egyptMap",
  en: "Egypt, My Homeland", ar: "مصر وطني",
  lessons: ["u4l1", "u4l2", "u4l3", "u4l4", "u4l5", "u4l6", "u4l7", "u4l8", "u4l9"]
});

BANK.groups.push(
  {
    id: "u4q1", n: 19, back: "#/bank", kicker: "الوحدة 4 · تدريب 1",
    en: "Places in Egypt", ar: "أماكن في مصر",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ is a very long river in Egypt.", options: ["Nile", "Tower", "Museum", "Bazaar"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ is very tall. We can see Cairo from the top.", options: ["Cairo Tower", "Siwa Oasis", "Nile", "Museum"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We went to ___ to buy gifts.", options: ["Khan Al-Khalili", "the hospital", "the library", "the school"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: People used giant stones to build the ___.", options: ["Pyramids", "museum", "mall", "pond"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ has lots of trees and water in the desert.", options: ["Siwa Oasis", "Cairo Tower", "post office", "library"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The Egyptian ___ is full of history.", options: ["Museum", "Mall", "Oasis", "Tower"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Tourists can ride ___ near the Pyramids.", options: ["camels", "boats", "trains", "planes"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: ___ sail on the Nile River.", options: ["Boats", "Cars", "Buses", "Planes"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Khan Al-Khalili is a busy market.", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Egypt has many amazing places to visit." }
    ]
  },
  {
    id: "u4q2", n: 20, back: "#/bank", kicker: "الوحدة 4 · تدريب 2",
    en: "Places in Our City", ar: "أماكن في مدينتنا",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We borrow books from the ___.", options: ["library", "hospital", "post office", "mall"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Doctors and nurses work in the ___.", options: ["hospital", "school", "museum", "library"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: People send letters at the ___.", options: ["post office", "shopping mall", "library", "school"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: People buy things and eat at the ___.", options: ["shopping mall", "hospital", "post office", "library"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Students go to ___ to learn and meet friends.", options: ["school", "mall", "museum", "hospital"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The museum has treasures that teach us about our ___.", options: ["history", "food", "clothes", "weather"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The post office is ___ to the hospital.", options: ["next", "under", "between", "on"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Young children go to school every ___.", options: ["morning", "night", "week", "year"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "We can borrow books from the library.", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "These places make our city a great place to live." }
    ]
  },
  {
    id: "u4q3", n: 21, back: "#/bank", kicker: "الوحدة 4 · تدريب 3",
    en: "Prepositions of Place", ar: "حروف الجر للمكان",
    quiz: [
      { type: "letter", prompt: "اختر حرف الجر الصحيح: The cat is ___ the box. (داخل)", options: ["in", "on", "under", "behind"], ans: 0 },
      { type: "letter", prompt: "اختر حرف الجر الصحيح: The cat is ___ the box. (على)", options: ["on", "in", "under", "next to"], ans: 0 },
      { type: "letter", prompt: "اختر حرف الجر الصحيح: The cat is ___ the box. (تحت)", options: ["under", "on", "in front of", "behind"], ans: 0 },
      { type: "letter", prompt: "اختر حرف الجر الصحيح: The cat is ___ the box. (أمام)", options: ["in front of", "behind", "between", "on"], ans: 0 },
      { type: "letter", prompt: "اختر حرف الجر الصحيح: The cat is ___ the box. (بجانب)", options: ["next to", "under", "in", "behind"], ans: 0 },
      { type: "letter", prompt: "اختر حرف الجر الصحيح: The cat is ___ the two boxes. (بين)", options: ["between", "next to", "on", "under"], ans: 0 },
      { type: "letter", prompt: "اختر حرف الجر الصحيح: The cat is ___ the box. (خلف)", options: ["behind", "in front of", "in", "on"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The book is ___ the table.", options: ["on", "in", "between", "behind"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "The word between is used for two things.", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The cat is in front of the box." }
    ]
  },
  {
    id: "u4q4", n: 22, back: "#/bank", kicker: "الوحدة 4 · تدريب 4",
    en: "St. Catherine Mountain", ar: "جبل سانت كاترين",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: St. Catherine Mountain is in ___.", options: ["South Sinai", "Cairo", "Siwa", "Alexandria"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Tourists wake up ___ to climb.", options: ["early", "late", "at noon", "at night"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: They wear warm clothes because it is ___.", options: ["cold", "hot", "sunny", "wet"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Along the way they see colourful ___.", options: ["rocks", "cars", "shops", "buses"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: At the top, they visit the old ___.", options: ["monastery", "mall", "library", "post office"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: St. Catherine is a popular place for ___.", options: ["nature and adventure", "shopping", "cooking", "fishing"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: People visit it to learn about ___.", options: ["history", "sport", "food", "music"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Tourists take pictures on the mountain.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "The mountain is in the desert of Siwa.", ans: false },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "St. Catherine is a popular place for nature and adventure." }
    ]
  },
  {
    id: "u4q5", n: 23, back: "#/bank", kicker: "الوحدة 4 · تدريب 5",
    en: "Sounds, Numbers and Writing", ar: "الأصوات والأعداد والكتابة",
    quiz: [
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /p/:", options: ["bear", "pear", "bat", "bin"], ans: 1 },
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /b/:", options: ["pin", "pond", "bin", "pan"], ans: 2 },
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /p/:", options: ["pond", "bond", "bear", "bat"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /b/:", options: ["peak", "pan", "bat", "pin"], ans: 2 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A billion is a thousand ___.", options: ["million", "thousand", "hundred", "ten"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: 1,000,000 is a ___.", options: ["million", "billion", "thousand", "hundred"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A blog post needs a clear ___.", options: ["title", "pond", "pan", "bat"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The leaflet has a main ___ at the top.", options: ["heading", "number", "sound", "picture"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "A call to action is an invitation.", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "A billion is a thousand million." }
    ]
  },
  {
    id: "u4q6", n: 24, back: "#/bank", kicker: "الوحدة 4 · تدريب 6",
    en: "Unit 4 Review", ar: "مراجعة الوحدة 4",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ___ is a very long river in Egypt.", options: ["Nile", "Tower", "Oasis", "Mall"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We borrow books from the ___.", options: ["library", "hospital", "bazaar", "pond"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The cat is ___ the box. (تحت)", options: ["under", "on", "in", "next to"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Siwa is an ___ in the desert.", options: ["oasis", "museum", "island", "ocean"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Tourists ride ___ near the Pyramids.", options: ["camels", "bikes", "buses", "horses"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: 1,000,000,000 is a ___.", options: ["billion", "million", "thousand", "hundred"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي تبدأ بالصوت /b/:", options: ["bat", "pan", "pear", "pond"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "The Egyptian Museum is full of history.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Khan Al-Khalili is a quiet library.", ans: false },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Egypt has many amazing places to visit." }
    ]
  }
);
