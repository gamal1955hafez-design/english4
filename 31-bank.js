/* ============================================================
   التقييمات — the question bank for Grade 4
   Built from the assessment book, unit by unit.
   ============================================================ */

const BANK = {
  en: "Assessments", ar: "التقييمات",
  note: "أسئلة المراجعة · كل تدريب مثل اختبار صغير",
  groups: [
    {
      id: "u1q1", n: 1, back: "#/bank",
      kicker: "الوحدة 1 · تدريب 1",
      en: "The Five Senses", ar: "الحواس الخمس",
      quiz: [
        { type: "letter", prompt: "اختر الإجابة الصحيحة: Our ___ help us stay safe and learn.", options: ["books", "neighbours", "senses", "toys"], ans: 2 },
        { type: "letter", prompt: "اختر الإجابة الصحيحة: If we smell smoke, we know there's a ___.", options: ["tree", "flower", "fire", "bird"], ans: 2 },
        { type: "letter", prompt: "اختر الإجابة الصحيحة: We ___ the teacher's voice in class.", options: ["see", "hear", "taste", "smell"], ans: 1 },
        { type: "letter", prompt: "اختر الإجابة الصحيحة: I can ___ soft things with my fingers.", options: ["touch", "hear", "smell", "see"], ans: 0 },
        { type: "letter", prompt: "اختر الإجابة الصحيحة: You use your ___ to read a book.", options: ["tongue", "ears", "eyes", "nose"], ans: 2 },
        { type: "letter", prompt: "أكمل: Samir can hear the birds. He sees ___ flying near the flowers.", options: ["butterflies", "coins", "kites", "cars"], ans: 0 },
        { type: "letter", prompt: "أكمل: He can ___ their beautiful wings.", options: ["hear", "see", "smell", "taste"], ans: 1 },
        { type: "letter", prompt: "أكمل: His sister ___ the sweet smell in the air.", options: ["smells", "sees", "hears", "touches"], ans: 0 },
        { type: "letter", prompt: "أكمل: Birds sing loudly, so she can ___ them in the tree.", options: ["see", "hear", "touch", "taste"], ans: 1 },
        { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Our senses help us learn and stay safe." }
      ]
    },
    {
      id: "u1q2", n: 2, back: "#/bank",
      kicker: "الوحدة 1 · تدريب 2",
      en: "Healthy Habits", ar: "عادات صحية",
      quiz: [
        { type: "letter", prompt: "أكمل بالفعل الصحيح: My grandfather ___ coffee in the morning.", options: ["drink", "drinks", "drinking"], ans: 1 },
        { type: "letter", prompt: "أكمل بالفعل الصحيح: We ___ our hands before eating.", options: ["wash", "washes", "washing"], ans: 0 },
        { type: "letter", prompt: "أكمل بالفعل الصحيح: Salma and I ___ the school bus every morning.", options: ["takes", "take", "taking"], ans: 1 },
        { type: "letter", prompt: "أكمل بالفعل الصحيح: He ___ stories in English class.", options: ["read", "reads", "reading"], ans: 1 },
        { type: "letter", prompt: "أكمل بالفعل الصحيح: She ___ her room every Friday.", options: ["clean", "cleans", "cleaning"], ans: 1 },
        { type: "letter", prompt: "أكمل: Shady eats a good ___ every morning to have energy.", options: ["breakfast", "dinner", "supper"], ans: 0 },
        { type: "letter", prompt: "أكمل: He ___ for nine hours every night.", options: ["plays", "sleeps", "brushes"], ans: 1 },
        { type: "letter", prompt: "أكمل: Sleeping early keeps his mind ___ and his body healthy.", options: ["sharp", "tired", "late"], ans: 0 },
        { type: "tf", prompt: "صح أم خطأ؟", label: "Good habits keep our bodies healthy.", ans: true },
        { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "I wash my hands before eating." }
      ]
    },
    {
      id: "u1q3", n: 3, back: "#/bank",
      kicker: "الوحدة 1 · تدريب 3",
      en: "Goha's Great Meal", ar: "قصة جحا",
      quiz: [
        { type: "letter", prompt: "Omar paid with the sound of ___.", options: ["laughter", "coins", "his voice", "shoes"], ans: 1 },
        { type: "letter", prompt: "The owner told Omar he must ___.", options: ["work", "eat", "pay", "leave"], ans: 2 },
        { type: "letter", prompt: "How did the owner feel at the end?", options: ["angry", "happy and laughing", "sad and crying"], ans: 1 },
        { type: "letter", prompt: "أكمل: Nilly passed a pizza shop. She was very ___ but had no money.", options: ["hungry", "tired", "cold"], ans: 0 },
        { type: "letter", prompt: "أكمل: The ___ said, \"You must pay for smelling my pizza!\"", options: ["owner", "teacher", "doctor"], ans: 0 },
        { type: "letter", prompt: "أكمل: Nilly clapped her hands and said, \"Take the ___ as payment!\"", options: ["sound", "smell", "coin"], ans: 0 },
        { type: "letter", prompt: "اختر الجملة الصحيحة بالترتيب: (was — owner — The — greedy)", options: ["The owner was greedy.", "Owner the was greedy.", "Was the greedy owner."], ans: 0 },
        { type: "letter", prompt: "اختر الجملة الصحيحة بالترتيب: (didn't — have — Goha — money — any)", options: ["Goha didn't have any money.", "Didn't Goha any have money.", "Goha any didn't have money."], ans: 0 },
        { type: "letter", prompt: "اختر الجملة الصحيحة بالترتيب: (clever — was — and — funny — Goha)", options: ["Goha was clever and funny.", "Clever Goha was and funny.", "Was clever and Goha funny."], ans: 0 },
        { type: "letter", prompt: "اختر الجملة الصحيحة بعلامات الترقيم", options: ["let's share this food", "Let's share this food.", "Lets share this food?"], ans: 1 }
      ]
    },
    {
      id: "u1q4", n: 4, back: "#/bank",
      kicker: "الوحدة 1 · تدريب 4",
      en: "Vowels and Order", ar: "الحروف المتحركة والترتيب",
      quiz: [
        { type: "letter", prompt: "أي كلمة بها صوت متحرك قصير؟", options: ["cake", "bed", "bike"], ans: 1 },
        { type: "letter", prompt: "أي كلمة بها صوت متحرك قصير؟", options: ["team", "fish", "cube"], ans: 1 },
        { type: "letter", prompt: "أي كلمة بها صوت متحرك طويل؟", options: ["dog", "man", "road"], ans: 2 },
        { type: "letter", prompt: "أي كلمة بها صوت متحرك طويل؟", options: ["cup", "cake", "bed"], ans: 1 },
        { type: "letter", prompt: "أكمل: At night, ___ I take a shower.", options: ["First", "Finally", "Next"], ans: 0 },
        { type: "letter", prompt: "أكمل: ___ I have dinner with my family.", options: ["First", "Next", "Finally"], ans: 1 },
        { type: "letter", prompt: "أكمل: ___ I do my homework.", options: ["Then", "Finally", "First"], ans: 0 },
        { type: "letter", prompt: "أكمل: ___ I brush my teeth and read a book.", options: ["First", "After that", "Next"], ans: 1 },
        { type: "letter", prompt: "أكمل: ___ I go to bed at nine o'clock.", options: ["First", "Next", "Finally"], ans: 2 },
        { type: "tf", prompt: "صح أم خطأ؟", label: "Sleeping early keeps me healthy.", ans: true }
      ]
    },
    {
      id: "u1q5", n: 5, back: "#/bank",
      kicker: "الوحدة 1 · تدريب 5",
      en: "Healthy Lunch", ar: "الغداء الصحي",
      quiz: [
        { type: "letter", prompt: "A healthy lunch may have chicken, vegetables, fruit and ___.", options: ["water", "pizza", "rice", "candy"], ans: 2 },
        { type: "letter", prompt: "A healthy lunch helps children feel ___.", options: ["strong", "sad", "tired", "sleepy"], ans: 0 },
        { type: "letter", prompt: "What shouldn't you eat too much of?", options: ["vegetables", "fruit", "sweets and fried food", "rice"], ans: 2 },
        { type: "letter", prompt: "If you eat well, you will be able to ___ better.", options: ["run, play and study", "sleep all day", "watch TV"], ans: 0 },
        { type: "letter", prompt: "أكمل: We need to eat food from all ___.", options: ["groups", "shops", "games"], ans: 0 },
        { type: "letter", prompt: "أكمل: We also need proteins such as beans or ___.", options: ["eggs", "sweets", "juice"], ans: 0 },
        { type: "letter", prompt: "أكمل: For strong bones, drink ___ every day.", options: ["milk", "cola", "coffee"], ans: 0 },
        { type: "letter", prompt: "أكمل: Don't forget your vegetables and at least one ___.", options: ["fruit", "cake", "chocolate"], ans: 0 },
        { type: "letter", prompt: "اختر الجملة الصحيحة بعلامات الترقيم", options: ["it's important to go to bed early.", "It's important to go to bed early.", "Its important to go to bed early"], ans: 1 },
        { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "A healthy lunch helps children feel strong and happy." }
      ]
    },
    {
      id: "u1q6", n: 6, back: "#/bank",
      kicker: "الوحدة 1 · مراجعة شاملة",
      en: "Unit 1 Review", ar: "مراجعة الوحدة الأولى",
      quiz: [
        { type: "letter", prompt: "I always ___ my teeth before I go to bed.", options: ["brush", "brushing", "brushes", "brushed"], ans: 0 },
        { type: "letter", prompt: "We ___ with our ears.", options: ["hear", "see", "taste", "walk"], ans: 0 },
        { type: "letter", prompt: "She ___ her backpack every day.", options: ["carries", "carry", "carried", "carrying"], ans: 0 },
        { type: "letter", prompt: "The yummy smell came from a ___ nearby.", options: ["garden", "TV", "market", "soup"], ans: 3 },
        { type: "letter", prompt: "I can ___ the soup with my tongue.", options: ["smell", "hear", "taste", "watch"], ans: 2 },
        { type: "letter", prompt: "He gave the man the ___ of his coins.", options: ["look", "food", "sound", "share"], ans: 2 },
        { type: "letter", prompt: "It's good to ___ food with friends.", options: ["share", "brush", "take", "play"], ans: 0 },
        { type: "letter", prompt: "They ___ the books in the morning.", options: ["to read", "read", "reading", "reads"], ans: 1 },
        { type: "letter", prompt: "She ___ vitamins every morning.", options: ["touches", "takes", "hears", "helps"], ans: 1 },
        { type: "letter", prompt: "My sister and I ___ TV in the evening.", options: ["watch", "watches", "watching", "watched"], ans: 0 },
        { type: "letter", prompt: "أكمل: I see with my eyes. I hear with my ___.", options: ["ears", "eyes", "nose"], ans: 0 },
        { type: "letter", prompt: "أكمل: These five ___ help me understand the world.", options: ["senses", "songs", "sweets"], ans: 0 },
        { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "These five senses help me understand the world." }
      ]
    }
  ]
};
