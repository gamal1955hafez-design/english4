/* ============================================================
   Unit 6 · The Hundred Dresses — lessons and assessments
   Written from the Ministry book (unit 6, pages 95-108) and Review 2 (109-113).
   Every picture is drawn in art6.js.
   ============================================================ */

const U6_LESSONS = {

  /* ======================= UNIT 6 · LESSON 1 ======================= */
  u6l1: {
    id: "u6l1", unit: 6, n: 1, kind: "talk", color: "coral",
    en: "Words for Our Story", ar: "كلمات قصتنا", icon: "dress",
    goals: [
      "أسمع حوارًا في الفصل عن قصة «مئة فستان» وأفهمه.",
      "أسمّي الكلمات: dress · closet · playground · competition · drawings · medal · sign · letter · announce · winner.",
      "أستخدم الكلمات في جمل قصيرة عن القصة."
    ],
    dialog: [
      { who: "Miss Mason", en: "Today we read a story about a girl named Wanda.", ar: "اليوم نقرأ قصة عن طفلة اسمها وندا." },
      { who: "Sara", en: "What does the word faded mean?", ar: "ماذا تعني كلمة faded؟" },
      { who: "Miss Mason", en: "Faded means light in colour because it is old or used.", ar: "faded تعني فاتح اللون لأنه قديم أو مستعمل." },
      { who: "Ali", en: "So Wanda's blue dress was old.", ar: "إذن فستان وندا الأزرق كان قديمًا." },
      { who: "Miss Mason", en: "Yes. She wore the same dress every day.", ar: "نعم. كانت تلبس الفستان نفسه كل يوم." },
      { who: "Sara", en: "Did she have a hundred dresses in her closet?", ar: "هل كان لديها مئة فستان في خزانتها؟" },
      { who: "Ali", en: "The girls laughed at her in the playground.", ar: "ضحكت البنات عليها في الملعب." },
      { who: "Miss Mason", en: "One day there was a drawing competition.", ar: "في يوم كان هناك مسابقة رسم." },
      { who: "Sara", en: "Wanda drew a hundred beautiful dresses.", ar: "رسمت وندا مئة فستان جميل." },
      { who: "Miss Mason", en: "She signed every drawing with her name.", ar: "وقّعت وندا على كل رسمة باسمها." },
      { who: "Ali", en: "And she was the winner of the competition.", ar: "وكانت هي الفائزة في المسابقة." },
      { who: "Miss Mason", en: "But she was not there to receive her medal.", ar: "لكنها لم تكن هناك لتستلم ميداليتها." },
      { who: "Sara", en: "So the girls wrote a letter to her.", ar: "فكتبت البنات رسالة إليها." },
      { who: "Miss Mason", en: "And tomorrow I will announce the best letter in our class.", ar: "وغدًا سأعلن أفضل رسالة في فصلنا." }
    ],
    vocab: [
      { w: "dress", syl: ["dress"], ar: "فستان", art: "dress" },
      { w: "closet", syl: ["clos", "et"], ar: "خزانة الملابس", art: "closet" },
      { w: "playground", syl: ["play", "ground"], ar: "ملعب", art: "playground" },
      { w: "competition", syl: ["com", "pe", "ti", "tion"], ar: "مسابقة", art: "trophy" },
      { w: "drawings", syl: ["draw", "ings"], ar: "رسومات", art: "drawings" },
      { w: "medal", syl: ["med", "al"], ar: "ميدالية", art: "medal" },
      { w: "sign", syl: ["sign"], ar: "يوقّع", art: "signature" },
      { w: "letter", syl: ["let", "ter"], ar: "رسالة", art: "letter" },
      { w: "announce", syl: ["an", "nounce"], ar: "يُعلن", art: "megaphone" },
      { w: "winner", syl: ["win", "ner"], ar: "فائز", art: "winner" }
    ],
    phrases: [
      { en: "Wanda always wore the same faded blue dress.", ar: "كانت وندا تلبس دائمًا الفستان الأزرق الفاتح نفسه." },
      { en: "She said she had a hundred dresses in her closet.", ar: "قالت إن لديها مئة فستان في خزانتها." },
      { en: "The girls played in the playground every morning.", ar: "كانت البنات يلعبن في الملعب كل صباح." },
      { en: "Miss Mason announced the drawing competition.", ar: "أعلنت المعلمة مسابقة الرسم." },
      { en: "Wanda signed her drawings and won a medal.", ar: "وقّعت وندا على رسوماتها وفازت بميدالية." },
      { en: "Maddie and Peggy wrote a letter to Wanda.", ar: "كتبت مادي وبيجي رسالة إلى وندا." }
    ],
    video: [
      { art: "dress", cap: "Wanda wore the same faded blue dress.", ar: "كانت وندا تلبس الفستان الأزرق الفاتح نفسه.", say: [{ t: "Wanda wore the same faded blue dress.", lang: "en", rate: 0.85 }, { t: "كانت وندا تلبس الفستان الأزرق الفاتح نفسه.", lang: "ar" }], hold: 4400 },
      { art: "closet", cap: "She said she had a hundred dresses in her closet.", ar: "قالت إن لديها مئة فستان في خزانتها.", say: [{ t: "She said she had a hundred dresses in her closet.", lang: "en", rate: 0.85 }, { t: "قالت إن لديها مئة فستان في خزانتها.", lang: "ar" }], hold: 4800 },
      { art: "playground", cap: "The girls met in the playground.", ar: "التقت البنات في الملعب.", say: [{ t: "The girls met in the playground.", lang: "en", rate: 0.85 }, { t: "التقت البنات في الملعب.", lang: "ar" }], hold: 4000 },
      { art: "drawings", cap: "Wanda drew a hundred beautiful dresses.", ar: "رسمت وندا مئة فستان جميل.", say: [{ t: "Wanda drew a hundred beautiful dresses.", lang: "en", rate: 0.85 }, { t: "رسمت وندا مئة فستان جميل.", lang: "ar" }], hold: 4200 },
      { art: "medal", cap: "She won the competition, but she was not there.", ar: "فازت بالمسابقة، لكنها لم تكن هناك.", say: [{ t: "She won the competition, but she was not there.", lang: "en", rate: 0.85 }, { t: "فازت بالمسابقة، لكنها لم تكن هناك.", lang: "ar" }], hold: 4400 }
    ],
    quiz: [
      { type: "word", prompt: "أي صورة تعبّر عن dress؟", art: "dress", options: ["dress", "letter"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن closet؟", art: "closet", options: ["closet", "playground"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن playground؟", art: "playground", options: ["playground", "closet"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن medal؟", art: "medal", options: ["medal", "letter"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "megaphone", label: "announce", ans: true },
      { type: "tf", prompt: "هل الصورة تعبّر عن الكلمة؟", art: "medal", label: "letter", ans: false },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "dress", w: "dress" }, { art: "closet", w: "closet" }, { art: "playground", w: "playground" }] },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "drawings", say: "drawings", options: ["drawings", "medal"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda signed every ___.", options: ["drawing", "window", "basket"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Wanda had a hundred drawings." }
    ]
  },

  /* ======================= UNIT 6 · LESSON 2 ======================= */
  u6l2: {
    id: "u6l2", unit: 6, n: 2, kind: "reading", color: "mint",
    en: "The Hundred Dresses, Part 1", ar: "مئة فستان: الجزء الأول", icon: "dress",
    goals: [
      "أقرأ الجزء الأول من القصة وأفهمه.",
      "أعرف معاني: faded · popular · annoying · quiet.",
      "أصف وندا والبنات في الملعب."
    ],
    text: {
      title: "The Hundred Dresses, Part 1",
      ar: "مئة فستان: الجزء الأول — وندا والبنات في الملعب.",
      lines: [
        "In a small school, there was a girl named Wanda.",
        "She was a quiet girl who sat in the back of the classroom.",
        "Wanda always wore the same faded blue dress every day.",
        "Despite this, Wanda told everyone she had a hundred beautiful dresses at home, all lined up in her closet.",
        "The popular girls at school, especially Peggy and Maddie, annoyed Wanda every morning.",
        "One day, while they were in the playground, Peggy said, \"Hey, Wanda, tell us about your hundred dresses!\"",
        "The other girls laughed.",
        "Maddie didn't like how they were annoying Wanda, but she stayed quiet.",
        "Maddie was afraid of losing Peggy's friendship.",
        "Soon, most of the girls were annoying Wanda and laughing about her hundred dresses."
      ]
    },
    vocab: [
      { w: "faded", syl: ["fad", "ed"], ar: "فاتح اللون من القدم", art: "dress" },
      { w: "popular", syl: ["pop", "u", "lar"], ar: "محبوب بين الناس", art: "friends" },
      { w: "annoying", syl: ["an", "noy", "ing"], ar: "مزعج", art: "annoyed" },
      { w: "quiet", syl: ["qui", "et"], ar: "هادئ", art: "classroom" },
      { w: "playground", syl: ["play", "ground"], ar: "ملعب", art: "playground" }
    ],
    phrases: [
      { en: "Wanda was a quiet girl.", ar: "كانت وندا طفلة هادئة." },
      { en: "Her dress was faded blue.", ar: "كان فستانها أزرق فاتحًا من كثرة الاستعمال." },
      { en: "Peggy and Maddie were popular girls.", ar: "كانت بيجي ومادي من البنات المحبوبات." },
      { en: "They annoyed Wanda every morning.", ar: "كانوا يضايقون وندا كل صباح." },
      { en: "Maddie stayed quiet because she was afraid.", ar: "بقيت مادي صامتة لأنها كانت خائفة." }
    ],
    video: [
      { art: "classroom", cap: "Wanda sat in the back of the classroom.", ar: "جلست وندا في آخر الفصل.", say: [{ t: "Wanda sat in the back of the classroom.", lang: "en", rate: 0.85 }, { t: "جلست وندا في آخر الفصل.", lang: "ar" }], hold: 4200 },
      { art: "dress", cap: "She wore the same faded blue dress every day.", ar: "كانت تلبس الفستان الأزرق الفاتح نفسه كل يوم.", say: [{ t: "She wore the same faded blue dress every day.", lang: "en", rate: 0.85 }, { t: "كانت تلبس الفستان الأزرق الفاتح نفسه كل يوم.", lang: "ar" }], hold: 4800 },
      { art: "friends", cap: "Peggy and Maddie were popular girls.", ar: "كانت بيجي ومادي من البنات المحبوبات.", say: [{ t: "Peggy and Maddie were popular girls.", lang: "en", rate: 0.85 }, { t: "كانت بيجي ومادي من البنات المحبوبات.", lang: "ar" }], hold: 4400 },
      { art: "playground", cap: "They annoyed Wanda in the playground.", ar: "كانوا يضايقون وندا في الملعب.", say: [{ t: "They annoyed Wanda in the playground.", lang: "en", rate: 0.85 }, { t: "كانوا يضايقون وندا في الملعب.", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda sat in the ___ of the classroom.", options: ["back", "front", "door"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda wore the same ___ dress every day.", options: ["faded blue", "new red", "long green"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda said she had a hundred dresses in her ___.", options: ["closet", "bag", "desk"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Maddie stayed quiet because she was ___.", options: ["afraid", "happy", "tired"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن playground؟", art: "playground", options: ["playground", "closet"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Wanda was a quiet girl.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Maddie laughed at Wanda every morning.", ans: false },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "annoyed", say: "annoying", options: ["annoying", "popular"], ans: 0 },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "dress", w: "faded" }, { art: "playground", w: "playground" }, { art: "friends", w: "popular" }] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Maddie stayed quiet." }
    ]
  },

  /* ======================= UNIT 6 · LESSON 3 ======================= */
  u6l3: {
    id: "u6l3", unit: 6, n: 3, kind: "reading", color: "sun",
    en: "The Hundred Dresses, Part 2", ar: "مئة فستان: الجزء الثاني", icon: "trophy",
    goals: [
      "أقرأ الجزء الثاني من القصة وأفهمه.",
      "أعرف معاني: competition · announce · winner · designs.",
      "أقول لماذا فازت وندا بالمسابقة."
    ],
    text: {
      title: "The Hundred Dresses, Part 2",
      ar: "مئة فستان: الجزء الثاني — مسابقة الرسم.",
      lines: [
        "One day, Miss Mason, the teacher, announced that it was time for the annual drawing competition.",
        "Miss Mason said, \"I will choose one boy and one girl as winners.\"",
        "When it was time to announce the winners, to everyone's surprise, the walls were covered with a hundred beautiful drawings of dresses of all colors and designs.",
        "Wanda drew and signed all the drawings.",
        "She won the competition, but she wasn't there to receive her medal."
      ]
    },
    vocab: [
      { w: "competition", syl: ["com", "pe", "ti", "tion"], ar: "مسابقة", art: "trophy" },
      { w: "announce", syl: ["an", "nounce"], ar: "يُعلن", art: "megaphone" },
      { w: "winner", syl: ["win", "ner"], ar: "فائز", art: "winner" },
      { w: "designs", syl: ["de", "signs"], ar: "تصميمات", art: "drawings" },
      { w: "medal", syl: ["med", "al"], ar: "ميدالية", art: "medal" }
    ],
    phrases: [
      { en: "Miss Mason announced a drawing competition.", ar: "أعلنت المعلمة مسابقة رسم." },
      { en: "She will choose one boy and one girl as winners.", ar: "ستختار ولدًا واحدًا وبنتًا واحدة كفائزين." },
      { en: "The walls were covered with a hundred drawings.", ar: "كانت الحوائط مغطاة بمئة رسمة." },
      { en: "Wanda signed all her drawings.", ar: "وقّعت وندا على كل رسوماتها." },
      { en: "She won the competition.", ar: "فازت وندا بالمسابقة." }
    ],
    video: [
      { art: "megaphone", cap: "Miss Mason announced the drawing competition.", ar: "أعلنت المعلمة مسابقة الرسم.", say: [{ t: "Miss Mason announced the drawing competition.", lang: "en", rate: 0.85 }, { t: "أعلنت المعلمة مسابقة الرسم.", lang: "ar" }], hold: 4400 },
      { art: "drawings", cap: "The walls were covered with a hundred drawings.", ar: "كانت الحوائط مغطاة بمئة رسمة.", say: [{ t: "The walls were covered with a hundred drawings.", lang: "en", rate: 0.85 }, { t: "كانت الحوائط مغطاة بمئة رسمة.", lang: "ar" }], hold: 4800 },
      { art: "trophy", cap: "Wanda won the competition.", ar: "فازت وندا بالمسابقة.", say: [{ t: "Wanda won the competition.", lang: "en", rate: 0.85 }, { t: "فازت وندا بالمسابقة.", lang: "ar" }], hold: 4000 },
      { art: "medal", cap: "But she was not there to receive her medal.", ar: "لكنها لم تكن هناك لتستلم ميداليتها.", say: [{ t: "But she was not there to receive her medal.", lang: "en", rate: 0.85 }, { t: "لكنها لم تكن هناك لتستلم ميداليتها.", lang: "ar" }], hold: 4400 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The teacher announced a drawing ___.", options: ["competition", "lesson", "trip"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Miss Mason chose one boy and one ___.", options: ["girl", "teacher", "door"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The walls were covered with a hundred ___.", options: ["drawings", "windows", "letters"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda ___ all the drawings.", options: ["signed", "bought", "hid"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن medal؟", art: "medal", options: ["medal", "trophy"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Wanda drew dresses of all colors and designs.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Wanda was at school to receive her medal.", ans: false },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "trophy", say: "competition", options: ["competition", "winner"], ans: 0 },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "trophy", w: "competition" }, { art: "megaphone", w: "announce" }, { art: "medal", w: "medal" }] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Wanda won the competition." }
    ]
  },

  /* ======================= UNIT 6 · LESSON 4 ======================= */
  u6l4: {
    id: "u6l4", unit: 6, n: 4, kind: "reading", color: "purple",
    en: "The Hundred Dresses, Part 3", ar: "مئة فستان: الجزء الثالث", icon: "letter",
    goals: [
      "أقرأ الجزء الأخير من القصة وأفهمه.",
      "أعرف معاني: absent · notice · apologize · behavior · bullying · expensive.",
      "أقول ما تعلمته مادي وبيجي من القصة."
    ],
    text: {
      title: "The Hundred Dresses, Part 3",
      ar: "مئة فستان: الجزء الثالث — الرسالتان والدرس.",
      lines: [
        "Wanda was absent for several days, but no one noticed.",
        "Miss Mason read a letter from Wanda's dad, saying that Wanda's family moved to the big city, where they wouldn't face unkindness.",
        "Peggy and Maddie felt terrible.",
        "They realized that when Wanda talked about her hundred dresses, she meant those drawings, her dreams on paper.",
        "Maddie said to Peggy, \"We need to write to Wanda and apologize.\"",
        "They wrote her a letter, saying, \"Wanda, your drawings are beautiful and amazing. It's very sad that you aren't here to receive your medal. We are sorry for our behavior and hope that you're happy at your new school.\"",
        "Wanda received the letter at her new school.",
        "She was happy when she learned that the letter was from Maddie and Peggy.",
        "Then, Wanda wrote back to them, saying, \"Thank you for your letter. I'm happy at my new school, and I want you to keep my drawings.\"",
        "This experience changed Peggy and Maddie forever.",
        "They learned that kindness matters more than expensive clothes.",
        "They promised to always speak up if there was bullying."
      ]
    },
    vocab: [
      { w: "absent", syl: ["ab", "sent"], ar: "غائب", art: "emptyChair" },
      { w: "notice", syl: ["no", "tice"], ar: "يلاحظ", art: "eyes" },
      { w: "apologize", syl: ["a", "pol", "o", "gize"], ar: "يعتذر", art: "shakeHands" },
      { w: "behavior", syl: ["be", "hav", "ior"], ar: "سلوك", art: "groupOfThree" },
      { w: "bullying", syl: ["bul", "ly", "ing"], ar: "تنمّر", art: "bullying" },
      { w: "expensive", syl: ["ex", "pen", "sive"], ar: "غالي الثمن", art: "priceTag" }
    ],
    phrases: [
      { en: "Wanda was absent for several days.", ar: "كانت وندا غائبة عدة أيام." },
      { en: "No one noticed that she was away.", ar: "لم يلاحظ أحد أنها بعيدة." },
      { en: "We need to write to Wanda and apologize.", ar: "علينا أن نكتب إلى وندا ونعتذر." },
      { en: "We are sorry for our behavior.", ar: "نحن آسفون على سلوكنا." },
      { en: "Kindness matters more than expensive clothes.", ar: "اللطف أهم من الملابس الغالية." },
      { en: "They promised to speak up against bullying.", ar: "وعدوا بأن يتكلموا ضد التنمر." }
    ],
    video: [
      { art: "emptyChair", cap: "Wanda was absent for several days.", ar: "كانت وندا غائبة عدة أيام.", say: [{ t: "Wanda was absent for several days.", lang: "en", rate: 0.85 }, { t: "كانت وندا غائبة عدة أيام.", lang: "ar" }], hold: 4200 },
      { art: "letter", cap: "Miss Mason read a letter from Wanda's dad.", ar: "قرأت المعلمة رسالة من والد وندا.", say: [{ t: "Miss Mason read a letter from Wanda's dad.", lang: "en", rate: 0.85 }, { t: "قرأت المعلمة رسالة من والد وندا.", lang: "ar" }], hold: 4400 },
      { art: "shakeHands", cap: "We are sorry. We want to apologize.", ar: "نحن آسفون. نريد أن نعتذر.", say: [{ t: "We are sorry. We want to apologize.", lang: "en", rate: 0.85 }, { t: "نحن آسفون. نريد أن نعتذر.", lang: "ar" }], hold: 4200 },
      { art: "bullying", cap: "They promised to speak up against bullying.", ar: "وعدوا بأن يتكلموا ضد التنمر.", say: [{ t: "They promised to speak up against bullying.", lang: "en", rate: 0.85 }, { t: "وعدوا بأن يتكلموا ضد التنمر.", lang: "ar" }], hold: 4400 },
      { art: "priceTag", cap: "Kindness matters more than expensive clothes.", ar: "اللطف أهم من الملابس الغالية.", say: [{ t: "Kindness matters more than expensive clothes.", lang: "en", rate: 0.85 }, { t: "اللطف أهم من الملابس الغالية.", lang: "ar" }], hold: 4600 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda was ___ for several days.", options: ["absent", "happy", "late"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda's family moved to the big ___.", options: ["city", "farm", "school"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Maddie said: We need to write to Wanda and ___.", options: ["apologize", "shout", "run"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Kindness matters more than ___ clothes.", options: ["expensive", "clean", "new"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن absent؟", art: "emptyChair", options: ["absent", "notice"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Wanda's dad wrote a letter to the teacher.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Wanda was angry and kept all her drawings.", ans: false },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "shakeHands", say: "apologize", options: ["apologize", "announce"], ans: 0 },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "emptyChair", w: "absent" }, { art: "bullying", w: "bullying" }, { art: "priceTag", w: "expensive" }] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "We are sorry for our behavior." }
    ]
  },

  /* ======================= UNIT 6 · LESSON 5 ======================= */
  u6l5: {
    id: "u6l5", unit: 6, n: 5, kind: "phonics", color: "mint",
    en: "Word Work: Short Vowels", ar: "عمل الكلمات: الحركات القصيرة", icon: "bag",
    goals: [
      "أقرأ كلمات القصة الصحيحة الحروف.",
      "أميّز الحركة القصيرة a · e · i · o · u في الكلمات.",
      "أكمل الحروف الناقصة في كلمات الوحدة."
    ],
    vocab: [
      { w: "bag", syl: ["bag"], ar: "حقيبة", art: "bag" },
      { w: "cat", syl: ["cat"], ar: "قطة", art: "cat" },
      { w: "bed", syl: ["bed"], ar: "سرير", art: "bed" },
      { w: "bin", syl: ["bin"], ar: "سلة", art: "bin" },
      { w: "dog", syl: ["dog"], ar: "كلب", art: "dog" },
      { w: "sun", syl: ["sun"], ar: "شمس", art: "sun" }
    ],
    phrases: [
      { en: "A short a in bag, cat and pan.", ar: "حركة a القصيرة في bag وcat وpan." },
      { en: "A short e in bed, pen and ten.", ar: "حركة e القصيرة في bed وpen وten." },
      { en: "A short i in bin, pin and sit.", ar: "حركة i القصيرة في bin وpin وsit." },
      { en: "A short o in dog, box and pond.", ar: "حركة o القصيرة في dog وbox وpond." },
      { en: "A short u in sun, cup and bus.", ar: "حركة u القصيرة في sun وcup وbus." }
    ],
    video: [
      { art: "bag", cap: "Short a: bag, cat, pan.", ar: "حركة a القصيرة: bag وcat وpan.", say: [{ t: "Short a: bag, cat, pan.", lang: "en", rate: 0.8 }, { t: "حركة a القصيرة: bag وcat وpan.", lang: "ar" }], hold: 4200 },
      { art: "bed", cap: "Short e: bed, pen, ten.", ar: "حركة e القصيرة: bed وpen وten.", say: [{ t: "Short e: bed, pen, ten.", lang: "en", rate: 0.8 }, { t: "حركة e القصيرة: bed وpen وten.", lang: "ar" }], hold: 4000 },
      { art: "bin", cap: "Short i: bin, pin, sit.", ar: "حركة i القصيرة: bin وpin وsit.", say: [{ t: "Short i: bin, pin, sit.", lang: "en", rate: 0.8 }, { t: "حركة i القصيرة: bin وpin وsit.", lang: "ar" }], hold: 4000 },
      { art: "dog", cap: "Short o: dog, box, pond.", ar: "حركة o القصيرة: dog وbox وpond.", say: [{ t: "Short o: dog, box, pond.", lang: "en", rate: 0.8 }, { t: "حركة o القصيرة: dog وbox وpond.", lang: "ar" }], hold: 4200 },
      { art: "sun", cap: "Short u: sun, cup, bus.", ar: "حركة u القصيرة: sun وcup وbus.", say: [{ t: "Short u: sun, cup, bus.", lang: "en", rate: 0.8 }, { t: "حركة u القصيرة: sun وcup وbus.", lang: "ar" }], hold: 4000 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الكلمة التي بها حركة a قصيرة:", options: ["bag", "bike", "bone"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي بها حركة e قصيرة:", options: ["bed", "bee", "bake"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي بها حركة i قصيرة:", options: ["bin", "bike", "bite"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي بها حركة o قصيرة:", options: ["dog", "door", "dome"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي بها حركة u قصيرة:", options: ["sun", "cube", "cute"], ans: 0 },
      { type: "letter", prompt: "أكمل الحرف الناقص: ann___nce", options: ["ou", "ee", "ai"], ans: 0 },
      { type: "letter", prompt: "أكمل الحرف الناقص: clos___t", options: ["e", "a", "o"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن dog؟", art: "dog", options: ["dog", "cat"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "The word bin has a short i.", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The sun is up and the dog is in the bin." }
    ]
  },

  /* ======================= UNIT 6 · LESSON 6 ======================= */
  u6l6: {
    id: "u6l6", unit: 6, n: 6, kind: "reading", color: "purple",
    en: "Who Said It? Events in Order", ar: "من قال؟ وترتيب الأحداث", icon: "question",
    goals: [
      "أعرف شخصيات القصة: Wanda · Peggy · Maddie · Miss Mason.",
      "أربط كل جملة بالشخص الذي قالها.",
      "أرتّب أحداث القصة من الأول إلى الأخير."
    ],
    text: {
      title: "Who Said It?",
      ar: "من قال هذه الجمل؟ اقرأ واربط كل جملة بصاحبها.",
      lines: [
        "Wanda: I have a hundred dresses at home.",
        "Peggy: Hey, Wanda, tell us about your hundred dresses!",
        "Maddie: We need to write to Wanda and apologize.",
        "Miss Mason: I will choose one boy and one girl as winners.",
        "Miss Mason read the letter from Wanda's dad.",
        "Peggy and Maddie wrote a letter to Wanda and said sorry.",
        "Wanda: Thank you for your letter. I want you to keep my drawings."
      ]
    },
    vocab: [
      { w: "characters", syl: ["char", "ac", "ters"], ar: "شخصيات", art: "groupOfThree" },
      { w: "events", syl: ["e", "vents"], ar: "أحداث", art: "calendar" },
      { w: "order", syl: ["or", "der"], ar: "ترتيب", art: "step1" },
      { w: "setting", syl: ["set", "ting"], ar: "المكان والزمان", art: "school" },
      { w: "moral", syl: ["mor", "al"], ar: "المغزى", art: "moral" }
    ],
    phrases: [
      { en: "The characters are Wanda, Peggy, Maddie and Miss Mason.", ar: "الشخصيات هي وندا وبيجي ومادي والمعلمة." },
      { en: "The setting of the story is the school.", ar: "مكان القصة هو المدرسة." },
      { en: "Put the events in the right order.", ar: "رتّب الأحداث الترتيب الصحيح." },
      { en: "The moral is: we shouldn't judge others by their appearance.", ar: "المغزى: لا نحكم على الآخرين من مظهرهم." }
    ],
    video: [
      { art: "groupOfThree", cap: "The characters are Wanda, Peggy, Maddie and Miss Mason.", ar: "الشخصيات هي وندا وبيجي ومادي والمعلمة.", say: [{ t: "The characters are Wanda, Peggy, Maddie and Miss Mason.", lang: "en", rate: 0.85 }, { t: "الشخصيات هي وندا وبيجي ومادي والمعلمة.", lang: "ar" }], hold: 5200 },
      { art: "school", cap: "The setting of the story is the school.", ar: "مكان القصة هو المدرسة.", say: [{ t: "The setting of the story is the school.", lang: "en", rate: 0.85 }, { t: "مكان القصة هو المدرسة.", lang: "ar" }], hold: 4200 },
      { art: "calendar", cap: "Put the events in the right order.", ar: "رتّب الأحداث الترتيب الصحيح.", say: [{ t: "Put the events in the right order.", lang: "en", rate: 0.85 }, { t: "رتّب الأحداث الترتيب الصحيح.", lang: "ar" }], hold: 4000 },
      { art: "moral", cap: "We shouldn't judge others by their appearance.", ar: "لا نحكم على الآخرين من مظهرهم.", say: [{ t: "We shouldn't judge others by their appearance.", lang: "en", rate: 0.85 }, { t: "لا نحكم على الآخرين من مظهرهم.", lang: "ar" }], hold: 4600 }
    ],
    quiz: [
      { type: "letter", prompt: "من قال: Hey, Wanda, tell us about your hundred dresses!", options: ["Peggy", "Maddie", "Miss Mason"], ans: 0 },
      { type: "letter", prompt: "من قال: We need to write to Wanda and apologize.", options: ["Maddie", "Peggy", "Wanda"], ans: 0 },
      { type: "letter", prompt: "من قال: I will choose one boy and one girl as winners.", options: ["Miss Mason", "Wanda", "Maddie"], ans: 0 },
      { type: "letter", prompt: "من قال: I want you to keep my drawings.", options: ["Wanda", "Peggy", "Miss Mason"], ans: 0 },
      { type: "letter", prompt: "ما الحدث الأول في القصة؟", options: ["Wanda told everyone about her hundred dresses", "Miss Mason read a letter", "They wrote a letter to Wanda"], ans: 0 },
      { type: "letter", prompt: "ما الحدث الأخير في القصة؟", options: ["They promised to speak up against bullying", "Wanda won the competition", "Peggy laughed in the playground"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Wanda had a hundred real dresses at home.", ans: false },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Peggy and Maddie felt terrible after Wanda left.", ans: true },
      { type: "word", prompt: "أي صورة تعبّر عن the school (the setting)؟", art: "school", options: ["the setting", "the moral"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "We shouldn't judge others by their appearance." }
    ]
  },

  /* ======================= UNIT 6 · LESSON 7 ======================= */
  u6l7: {
    id: "u6l7", unit: 6, n: 7, kind: "writing", color: "coral",
    en: "Writing: Story Elements and a Letter", ar: "الكتابة: عناصر القصة والرسالة", icon: "pencil",
    goals: [
      "أحدد عناصر القصة: setting · characters · moral.",
      "أعرف أجزاء الرسالة: التحية · سبب الكتابة · الاعتذار · الخاتمة.",
      "أكتب رسالة من وندا إلى مادي وبيجي."
    ],
    writing: {
      title: "A Letter to Wanda",
      model: [
        "Dear Wanda,",
        "Your drawings are beautiful and amazing.",
        "It is very sad that you are not here to receive your medal.",
        "We are sorry for our behavior.",
        "We hope that you are happy at your new school.",
        "Your friends,",
        "Maddie and Peggy"
      ],
      task: "تخيّل أنك وندا في مدرستها الجديدة. اكتب رسالة قصيرة إلى مادي وبيجي: ابدأ بالتحية Dear Maddie and Peggy، ثم اشكرهم على رسالتهم، ثم أخبرهم أنك سعيدة في مدرستك الجديدة، ثم قل لهم إنك تريدهم أن يحتفظوا برسوماتك، واختم باسمك Wanda."
    },
    vocab: [
      { w: "greeting", syl: ["greet", "ing"], ar: "تحية", art: "waveHand" },
      { w: "letter", syl: ["let", "ter"], ar: "رسالة", art: "letter" },
      { w: "sorry", syl: ["sor", "ry"], ar: "آسف", art: "shakeHands" },
      { w: "closing", syl: ["clos", "ing"], ar: "خاتمة الرسالة", art: "conclusion" },
      { w: "moral", syl: ["mor", "al"], ar: "المغزى", art: "moral" }
    ],
    phrases: [
      { en: "A letter starts with a greeting, like Dear Wanda.", ar: "تبدأ الرسالة بتحية مثل Dear Wanda." },
      { en: "Tell your friend why you are writing.", ar: "أخبر صديقك لماذا تكتب." },
      { en: "Say sorry for your behavior.", ar: "اعتذر عن سلوكك." },
      { en: "A letter ends with your name.", ar: "تنتهي الرسالة باسمك." },
      { en: "The moral of the story is about kindness.", ar: "مغزى القصة عن اللطف." }
    ],
    video: [
      { art: "letter", cap: "A letter starts with Dear Wanda.", ar: "تبدأ الرسالة بـ Dear Wanda.", say: [{ t: "A letter starts with Dear Wanda.", lang: "en", rate: 0.85 }, { t: "تبدأ الرسالة بـ Dear Wanda.", lang: "ar" }], hold: 4000 },
      { art: "shakeHands", cap: "We are sorry for our behavior.", ar: "نحن آسفون على سلوكنا.", say: [{ t: "We are sorry for our behavior.", lang: "en", rate: 0.85 }, { t: "نحن آسفون على سلوكنا.", lang: "ar" }], hold: 4200 },
      { art: "conclusion", cap: "End your letter with your name.", ar: "أنهِ رسالتك باسمك.", say: [{ t: "End your letter with your name.", lang: "en", rate: 0.85 }, { t: "أنهِ رسالتك باسمك.", lang: "ar" }], hold: 4000 },
      { art: "moral", cap: "Kindness matters more than expensive clothes.", ar: "اللطف أهم من الملابس الغالية.", say: [{ t: "Kindness matters more than expensive clothes.", lang: "en", rate: 0.85 }, { t: "اللطف أهم من الملابس الغالية.", lang: "ar" }], hold: 4600 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A letter starts with a ___.", options: ["greeting", "picture", "number"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We write Dear Wanda at the ___ of the letter.", options: ["beginning", "middle", "end"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The characters in our story are Wanda, Peggy, Maddie and ___.", options: ["Miss Mason", "Miss Hala", "Sara"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The setting of the story is the ___.", options: ["school", "farm", "zoo"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The moral of the story is: we shouldn't judge others by their ___.", options: ["appearance", "homework", "voice"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن letter؟", art: "letter", options: ["letter", "poster"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "We end a letter with our own name.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "A letter has no greeting.", ans: false },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "letter", w: "letter" }, { art: "shakeHands", w: "sorry" }, { art: "moral", w: "moral" }] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Dear Maddie and Peggy, thank you for your letter." }
    ]
  },

  /* ======================= UNIT 6 · LESSON 8 ======================= */
  u6l8: {
    id: "u6l8", unit: 6, n: 8, kind: "project", color: "purple",
    en: "Think and Create: A Kindness Poster", ar: "فكر وابتكر: بوستر عن اللطف", icon: "poster",
    goals: [
      "أجد كلمات الوحدة وأحددها.",
      "أعرف معنى التنمر وكيف أتصرف إذا رأيته.",
      "أصنع بوسترًا عن اللطف ضد التنمر."
    ],
    project: {
      title: "A Kindness Poster",
      steps: [
        "ابحث عن كلمات الوحدة في شبكة الحروف وحددها: announce · closet · dress · medal · sign · letter · winner.",
        "أكمل أحداث القصة: البنات ضايقوا وندا · كتبوا رسالة ليعتذروا · انتقلت أسرتها إلى المدينة الكبيرة.",
        "تحدث مع زميلك: ماذا تفعل إذا ضحك صديقك على زميل آخر؟ الإجابة الصحيحة أن تخبر المعلم وتتحدث بلطف.",
        "خذ ورقة كبيرة واكتب في أعلاها عنوانًا كبيرًا: Be Kind.",
        "ارسم صورة تعبّر عن اللطف: أطفال يتحدثون مع طفلة وحيدة في الملعب.",
        "اكتب جملة واحدة تحت الصورة: Speak up against bullying.",
        "اكتب تحتها: Kindness matters more than clothes.",
        "اعرض البوستر في الفصل، واقرأ الجمل بصوت واضح لزملائك."
      ]
    },
    vocab: [
      { w: "poster", syl: ["post", "er"], ar: "بوستر", art: "poster" },
      { w: "kindness", syl: ["kind", "ness"], ar: "لطف", art: "friends" },
      { w: "bullying", syl: ["bul", "ly", "ing"], ar: "تنمّر", art: "bullying" },
      { w: "speak up", syl: ["speak up"], ar: "يتكلم ويدافع", art: "megaphone" },
      { w: "classmate", syl: ["class", "mate"], ar: "زميل", art: "groupOfThree" }
    ],
    phrases: [
      { en: "Be kind to your classmates.", ar: "كن لطيفًا مع زملائك." },
      { en: "Speak up against bullying.", ar: "تكلّم ضد التنمر." },
      { en: "Tell the teacher if someone is unkind.", ar: "أخبر المعلم إذا كان أحد غير لطيف." },
      { en: "Kindness matters more than clothes.", ar: "اللطف أهم من الملابس." }
    ],
    video: [
      { art: "poster", cap: "Make a poster with the title Be Kind.", ar: "اصنع بوسترًا بعنوان Be Kind.", say: [{ t: "Make a poster with the title Be Kind.", lang: "en", rate: 0.85 }, { t: "اصنع بوسترًا بعنوان Be Kind.", lang: "ar" }], hold: 4200 },
      { art: "friends", cap: "Be kind to your classmates.", ar: "كن لطيفًا مع زملائك.", say: [{ t: "Be kind to your classmates.", lang: "en", rate: 0.85 }, { t: "كن لطيفًا مع زملائك.", lang: "ar" }], hold: 4000 },
      { art: "megaphone", cap: "Speak up against bullying.", ar: "تكلّم ضد التنمر.", say: [{ t: "Speak up against bullying.", lang: "en", rate: 0.85 }, { t: "تكلّم ضد التنمر.", lang: "ar" }], hold: 4000 },
      { art: "bullying", cap: "Never laugh at a classmate.", ar: "لا تضحك أبدًا على زميل.", say: [{ t: "Never laugh at a classmate.", lang: "en", rate: 0.85 }, { t: "لا تضحك أبدًا على زميل.", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "word", prompt: "أي صورة تعبّر عن poster؟", art: "poster", options: ["poster", "letter"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: If a friend laughs at a classmate, you should ___.", options: ["tell the teacher", "laugh too", "say nothing"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The title of our poster is ___.", options: ["Be Kind", "Be Fast", "Be Quiet"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We say sorry when our ___ hurts someone.", options: ["behavior", "homework", "pencil"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda's family moved to the big ___.", options: ["city", "sea", "garden"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Bullying means hurting or scaring other people.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "It is better to stay quiet when someone is bullied.", ans: false },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "poster", w: "poster" }, { art: "friends", w: "kindness" }, { art: "bullying", w: "bullying" }] },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "megaphone", say: "speak up", options: ["speak up", "sit down"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Be kind and speak up against bullying." }
    ]
  },

  /* ======================= UNIT 6 · LESSON 9 ======================= */
  u6l9: {
    id: "u6l9", unit: 6, n: 9, kind: "review", color: "mint",
    en: "Quick Review", ar: "مراجعة سريعة", icon: "star",
    goals: [
      "أراجع كلمات الوحدة السادسة ومعانيها.",
      "أراجع عناصر القصة والرسالة.",
      "أتحقق مما تعلمته في الوحدة وفي الفصل الدراسي."
    ],
    vocab: [
      { w: "dress", syl: ["dress"], ar: "فستان", art: "dress" },
      { w: "medal", syl: ["med", "al"], ar: "ميدالية", art: "medal" },
      { w: "letter", syl: ["let", "ter"], ar: "رسالة", art: "letter" },
      { w: "absent", syl: ["ab", "sent"], ar: "غائب", art: "emptyChair" },
      { w: "bullying", syl: ["bul", "ly", "ing"], ar: "تنمّر", art: "bullying" }
    ],
    phrases: [
      { en: "Wanda told everyone about her hundred dresses.", ar: "أخبرت وندا الجميع عن فساتينها المئة." },
      { en: "Peggy and Maddie annoyed Wanda in the playground.", ar: "ضايقت بيجي ومادي وندا في الملعب." },
      { en: "Wanda won the drawing competition.", ar: "فازت وندا بمسابقة الرسم." },
      { en: "They wrote a letter and said sorry.", ar: "كتبوا رسالة وقالوا إنهم آسفون." },
      { en: "They promised to speak up against bullying.", ar: "وعدوا بأن يتكلموا ضد التنمر." }
    ],
    video: [
      { art: "dress", cap: "Wanda told everyone about her hundred dresses.", ar: "أخبرت وندا الجميع عن فساتينها المئة.", say: [{ t: "Wanda told everyone about her hundred dresses.", lang: "en", rate: 0.85 }, { t: "أخبرت وندا الجميع عن فساتينها المئة.", lang: "ar" }], hold: 4800 },
      { art: "trophy", cap: "Wanda won the drawing competition.", ar: "فازت وندا بمسابقة الرسم.", say: [{ t: "Wanda won the drawing competition.", lang: "en", rate: 0.85 }, { t: "فازت وندا بمسابقة الرسم.", lang: "ar" }], hold: 4200 },
      { art: "letter", cap: "They wrote a letter and said sorry.", ar: "كتبوا رسالة وقالوا إنهم آسفون.", say: [{ t: "They wrote a letter and said sorry.", lang: "en", rate: 0.85 }, { t: "كتبوا رسالة وقالوا إنهم آسفون.", lang: "ar" }], hold: 4200 },
      { art: "moral", cap: "Kindness matters more than clothes.", ar: "اللطف أهم من الملابس.", say: [{ t: "Kindness matters more than clothes.", lang: "en", rate: 0.85 }, { t: "اللطف أهم من الملابس.", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda always wore the same ___ dress.", options: ["faded blue", "new red", "long black"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The girls laughed in the ___.", options: ["playground", "kitchen", "museum"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda ___ all her drawings.", options: ["signed", "sold", "lost"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Maddie and Peggy wrote a ___ to Wanda.", options: ["letter", "song", "list"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The moral of the story is about ___.", options: ["kindness", "money", "weather"], ans: 0 },
      { type: "word", prompt: "أي صورة تعبّر عن medal؟", art: "medal", options: ["medal", "closet"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Wanda was absent for several days.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "The girls said sorry to Wanda.", ans: true },
      { type: "match", prompt: "صِل كل صورة بالكلمة المناسبة لها", pairs: [{ art: "dress", w: "dress" }, { art: "medal", w: "medal" }, { art: "letter", w: "letter" }] },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Kindness matters more than clothes." }
    ]
  }
};

/* ---------- wire unit 6 into the app ---------- */
Object.assign(LESSONS, U6_LESSONS);
UNITS.push({
  n: 6, ready: true, color: "sun", icon: "dress",
  en: "The Hundred Dresses", ar: "مئة فستان",
  lessons: ["u6l1", "u6l2", "u6l3", "u6l4", "u6l5", "u6l6", "u6l7", "u6l8", "u6l9"]
});

BANK.groups.push(
  {
    id: "u6q1", n: 31, back: "#/bank", kicker: "الوحدة 6 · تدريب 1",
    en: "Words of the Story", ar: "كلمات القصة",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda wore the same blue ___.", options: ["dress", "hat", "shoe", "bag"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: She kept her clothes in a ___.", options: ["closet", "garden", "kitchen", "garage"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The girls played in the ___.", options: ["playground", "museum", "library", "airport"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Miss Mason announced a drawing ___.", options: ["competition", "holiday", "lesson", "trip"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda made a hundred ___.", options: ["drawings", "cakes", "kites", "cups"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The winner receives a ___.", options: ["medal", "letter", "book", "bell"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: She wrote her name on every drawing to ___ it.", options: ["sign", "hide", "sell", "cut"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "A letter is a message you send to someone.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "To announce means to keep a secret.", ans: false },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The winner of the competition received a medal." }
    ]
  },
  {
    id: "u6q2", n: 32, back: "#/bank", kicker: "الوحدة 6 · تدريب 2",
    en: "Wanda and the Girls", ar: "وندا والبنات",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda sat in the ___ of the classroom.", options: ["back", "front", "door", "corner"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda was a ___ girl.", options: ["quiet", "noisy", "tall", "funny"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Her dress was ___ blue.", options: ["faded", "bright", "dark", "new"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda said she had ___ dresses.", options: ["a hundred", "two", "ten", "five"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Peggy and Maddie were ___ girls.", options: ["popular", "shy", "absent", "quiet"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: They annoyed Wanda every ___.", options: ["morning", "evening", "winter", "Sunday"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Maddie stayed quiet because she was ___.", options: ["afraid", "happy", "tired", "angry"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Maddie liked annoying Wanda.", ans: false },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Most of the girls laughed about Wanda's dresses.", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Wanda was a quiet girl in a faded blue dress." }
    ]
  },
  {
    id: "u6q3", n: 33, back: "#/bank", kicker: "الوحدة 6 · تدريب 3",
    en: "The Letters and the Lesson", ar: "الرسالتان والدرس",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda was ___ for several days.", options: ["absent", "present", "late", "early"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Miss Mason read a letter from Wanda's ___.", options: ["dad", "sister", "teacher", "doctor"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda's family moved to the big ___.", options: ["city", "village", "farm", "island"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Maddie wanted to write to Wanda and ___.", options: ["apologize", "shout", "play", "sing"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Wanda asked her friends to keep her ___.", options: ["drawings", "dress", "medal", "desk"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: Kindness matters more than ___ clothes.", options: ["expensive", "clean", "warm", "old"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The girls promised to speak up against ___.", options: ["bullying", "reading", "sport", "homework"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Wanda was sad and did not answer the letter.", ans: false },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Peggy and Maddie felt terrible about their behavior.", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "We are sorry for our behavior." }
    ]
  },
  {
    id: "u6q4", n: 34, back: "#/bank", kicker: "الوحدة 6 · تدريب 4",
    en: "Short Vowels and Word Work", ar: "الحركات القصيرة وعمل الكلمات",
    quiz: [
      { type: "letter", prompt: "اختر الكلمة التي بها حركة a قصيرة:", options: ["bag", "bike", "bone", "bee"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي بها حركة e قصيرة:", options: ["pen", "pine", "paint", "pond"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي بها حركة i قصيرة:", options: ["pin", "pine", "paint", "pan"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي بها حركة o قصيرة:", options: ["pond", "phone", "plate", "pear"], ans: 0 },
      { type: "letter", prompt: "اختر الكلمة التي بها حركة u قصيرة:", options: ["cup", "cube", "cane", "coat"], ans: 0 },
      { type: "letter", prompt: "أكمل الحرف الناقص: dr___ss", options: ["e", "a", "o"], ans: 0 },
      { type: "letter", prompt: "أكمل الحرف الناقص: m___dal", options: ["e", "a", "u"], ans: 0 },
      { type: "letter", prompt: "أكمل الحرف الناقص: w___nner", options: ["i", "e", "o"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "The word pond has a short o.", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The cat sat on the bag in the sun." }
    ]
  },
  {
    id: "u6q5", n: 35, back: "#/bank", kicker: "الوحدة 6 · تدريب 5",
    en: "Characters and Events", ar: "الشخصيات والأحداث",
    quiz: [
      { type: "letter", prompt: "من قال: Hey, Wanda, tell us about your hundred dresses!", options: ["Peggy", "Maddie", "Miss Mason", "Wanda"], ans: 0 },
      { type: "letter", prompt: "من قال: I will choose one boy and one girl as winners.", options: ["Miss Mason", "Peggy", "Maddie", "Wanda"], ans: 0 },
      { type: "letter", prompt: "من قال: We need to write to Wanda and apologize.", options: ["Maddie", "Peggy", "Miss Mason", "Wanda"], ans: 0 },
      { type: "letter", prompt: "من قال: I want you to keep my drawings.", options: ["Wanda", "Peggy", "Maddie", "Miss Mason"], ans: 0 },
      { type: "letter", prompt: "ما الحدث الأول في القصة؟", options: ["Wanda told everyone about her hundred dresses", "Peggy and Maddie wrote a letter", "Miss Mason read a letter", "Wanda won the competition"], ans: 0 },
      { type: "letter", prompt: "ما الحدث قبل الأخير في القصة؟", options: ["Peggy and Maddie wrote a letter to Wanda", "Wanda won the competition", "Peggy laughed in the playground", "Wanda moved to the city"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The setting of the story is the ___.", options: ["school", "market", "farm", "station"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Wanda drew a hundred dresses of different colors and designs.", ans: true },
      { type: "tf", prompt: "صح أم خطأ؟", label: "Miss Mason chose two girls as winners.", ans: false },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "We shouldn't judge others by their appearance." }
    ]
  },
  {
    id: "u6q6", n: 36, back: "#/bank", kicker: "الوحدة 6 · تدريب 6",
    en: "Review 2", ar: "مراجعة الفصل الدراسي",
    quiz: [
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The Cairo Tower is a famous ___ in our city.", options: ["place", "job", "animal", "food"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A ___ works in a school and teaches children.", options: ["teacher", "driver", "farmer", "baker"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: We see old things in the ___.", options: ["museum", "hospital", "market", "garage"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: A ___ helps sick people in the hospital.", options: ["doctor", "pilot", "carpenter", "guide"], ans: 0 },
      { type: "letter", prompt: "أكمل الحرف الناقص: b___n", options: ["i", "a", "o"], ans: 0 },
      { type: "letter", prompt: "أكمل الحرف الناقص: st___ne", options: ["o", "a", "e"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The ball is ___ the two boxes.", options: ["between", "under", "on", "in"], ans: 0 },
      { type: "letter", prompt: "اختر الإجابة الصحيحة: The elephant is the ___ land animal.", options: ["biggest", "bigger", "big", "more big"], ans: 0 },
      { type: "tf", prompt: "صح أم خطأ؟", label: "A firefighter uses a hose to put out fires.", ans: true },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Omar is a brave firefighter in our town." }
    ]
  }
);
