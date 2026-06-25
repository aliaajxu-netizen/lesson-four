/*
  Source-faithful activity registry — Unit One / Lesson 4.
  Student-facing content is copied only from the uploaded six-page source.
  Arabic translations printed beside source content are intentionally routed out of the activity view.
*/
(function () {
  "use strict";

  const orderB = [
    { number: 1, sourceText: "Can you / turn on / the television?", answers: ["Can you turn on the television?", "Can you turn the television on?"] },
    { number: 2, sourceText: "I’ve already / turned on / it.", answers: ["I’ve already turned it on.", "I've already turned it on."] },
    { number: 3, sourceText: "Smoking is terrible. You should / give up / it.", answers: ["You should give it up."] },
    { number: 4, sourceText: "When did you / take up / stamp-collecting?", answers: ["When did you take up stamp-collecting?", "When did you take stamp-collecting up?"] },
    { number: 5, sourceText: "I can’t remember when I / took up / it.", answers: ["I can’t remember when I took it up.", "I can't remember when I took it up."] },
    { number: 6, sourceText: "I like these shoes. Can I / try on / them?", answers: ["Can I try them on?"] },
    { number: 7, sourceText: "Can you / turn down / the music?", answers: ["Can you turn down the music?", "Can you turn the music down?"] },
    { number: 8, sourceText: "I’ll / turn down / it / in a minute.", answers: ["I’ll turn it down in a minute.", "I'll turn it down in a minute."] }
  ].map((item) => ({ ...item, id: `order-b-${item.number}`, answer: item.answers[0] }));

  const page22Items = [
    {
      number: 1,
      segments: ["This puzzle is too difficult! I think I’m just going to ", { id: "a22-1a", answer: "give", width: 5 }, " ", { id: "a22-1b", answer: "up", width: 3 }, "."]
    },
    {
      number: 2,
      segments: ["Dad, can you ", { id: "a22-2a", answer: "pick", width: 5 }, " me ", { id: "a22-2b", answer: "up", width: 3 }, " from football practice today?"]
    },
    {
      number: 3,
      segments: ["I need you to ", { id: "a22-3a", answer: "look", width: 5 }, " ", { id: "a22-3b", answer: "after", width: 6 }, " your little sister for a couple of hours tonight. OK?"]
    },
    {
      number: 4,
      segments: ["Halfway through the race, Aysha was already really tired, but she decided to ", { id: "a22-4a", answer: "carry", width: 6 }, " ", { id: "a22-4b", answer: "on", width: 3 }, " running."]
    },
    {
      number: 5,
      segments: ["Can you ", { id: "a22-5a", answer: "turn", width: 5 }, " ", { id: "a22-5b", answer: "off", width: 3 }, " the TV, please? I’m trying to study!"]
    },
    {
      number: 6,
      segments: ["I don’t know what happened, but I’m going to ", { id: "a22-6a", answer: "find", width: 5 }, " ", { id: "a22-6b", answer: "out", width: 3 }, "."]
    }
  ];

  const ministryOrder = [
    { number: 1, sourceText: "Stamp collecting is a nice hobby, when did you (it / up / take)?", answers: ["Stamp collecting is a nice hobby, when did you take it up?"] },
    { number: 2, sourceText: "Most smokers (take up / it) as teenagers.", answers: ["Most smokers take it up as teenagers."] },
    { number: 3, sourceText: "These trousers were too long so (I / took up / them) to make them fit.", answers: ["These trousers were too long so I took them up to make them fit."] },
    { number: 4, sourceText: "This pencil is really old. You can / throw away / it.", answers: ["This pencil is really old. You can throw it away."] },
    { number: 5, sourceText: "Can you / turn down / it?", answers: ["Can you turn it down?"] },
    { number: 6, sourceText: "They’ll / pick up / him / from the airport.", answers: ["They’ll pick him up from the airport.", "They'll pick him up from the airport."] },
    { number: 7, sourceText: "I want to keep these pictures, so don’t (throw away / them).", answers: ["throw them away.", "throw them away"] },
    { number: 8, sourceText: "How long will I have to / keep on / it?", answers: ["How long will I have to keep it on?"] }
  ].map((item) => ({ ...item, id: `min-order-${item.number}`, answer: item.answers[0] }));

  const prefixF = [
    { number: 1, segments: ["Go and say hello. Don’t be ", { id: "f23-1", answer: "im", width: 3 }, "polite."] },
    { number: 2, segments: ["This exercise isn’t ", { id: "f23-2", answer: "im", width: 3 }, "possible, but it’s very hard."] },
    { number: 3, segments: ["It’s not ", { id: "f23-3", answer: "un", width: 3 }, "usual to see birds like that round here."] },
    { number: 4, segments: ["I’m afraid your answer is ", { id: "f23-4", answer: "in", width: 3 }, "correct. Try again."] },
    { number: 5, segments: ["It’s ", { id: "f23-5", answer: "il", width: 3 }, "legal to sell cigarettes to teenagers."] }
  ];

  const prefixB = [
    { number: 1, segments: ["Our next English test is on (regular) ", { id: "b24-1", answer: "irregular", width: 10 }, " verbs."] },
    { number: 2, segments: ["You’ve finished tidying your room already? That’s (possible) ", { id: "b24-2", answer: "impossible", width: 11 }, "!"] },
    { number: 3, segments: ["It’s (legal) ", { id: "b24-3", answer: "illegal", width: 8 }, " to use your phone while driving."] },
    { number: 4, segments: ["I think people who don’t take care of their health are (responsible) ", { id: "b24-4", answer: "irresponsible", width: 14 }, "."] },
    { number: 5, segments: ["I need to get back to the gym. I’m feeling very (fit) ", { id: "b24-5", answer: "unfit", width: 7 }, "."] },
    { number: 6, segments: ["I can’t believe Talal has hidden my phone again. He’s so (mature) ", { id: "b24-6", answer: "immature", width: 10 }, "!"] }
  ];

  const ministryPrefixes = [
    { number: 1, segments: ["like, dislike; legal, ", { id: "min-prefix-1", answer: "illegal", width: 8 }, "."] },
    { number: 2, segments: ["polite, impolite; popular, ", { id: "min-prefix-2", answer: "unpopular", width: 10 }, "."] },
    { number: 3, segments: ["fair, unfair; patient, ", { id: "min-prefix-3", answer: "impatient", width: 10 }, "."] },
    { number: 4, segments: ["approve, disapprove; fortunate, ", { id: "min-prefix-4", answer: "unfortunate", width: 12 }, "."] },
    { number: 5, segments: ["direct, indirect; polite, ", { id: "min-prefix-5", answer: "impolite", width: 10 }, "."] },
    { number: 6, segments: ["happy, unhappy; correct, ", { id: "min-prefix-6", answer: "incorrect", width: 10 }, "."] },
    { number: 7, segments: ["healthy, unhealthy; moral, ", { id: "min-prefix-7", answer: "immoral", width: 9 }, "."] },
    { number: 8, segments: ["polite, impolite; conscious, ", { id: "min-prefix-8", answer: "unconscious", width: 12 }, "."] },
    { number: 9, segments: ["polite, impolite; expensive, ", { id: "min-prefix-9", answer: "inexpensive", width: 12 }, "."] },
    { number: 10, segments: ["happy, unhappy; efficient, ", { id: "min-prefix-10", answer: "inefficient", width: 11 }, "."] },
    { number: 11, segments: ["correct, incorrect; happy, ", { id: "min-prefix-11", answer: "unhappy", width: 9 }, "."] },
    { number: 12, segments: ["fair, unfair; convenient, ", { id: "min-prefix-12", answer: "inconvenient", width: 13 }, "."] },
    { number: 13, segments: ["healthy, unhealthy; usual, ", { id: "min-prefix-13", answer: "unusual", width: 9 }, "."] },
    { number: 14, segments: ["The opposite of correct is ", { id: "min-prefix-14", answer: "incorrect", width: 10 }, "."] },
    { number: 15, segments: ["polite, impolite; dependent, ", { id: "min-prefix-15", answer: "independent", width: 12 }, "."] },
    { number: 16, segments: ["usual, unusual; pleasant, ", { id: "min-prefix-16", answer: "unpleasant", width: 11 }, "."] },
    { number: 17, segments: ["usual, unusual; healthy, ", { id: "min-prefix-17", answer: "unhealthy", width: 11 }, "."] },
    { number: 18, segments: ["happy, unhappy; possible, ", { id: "min-prefix-18", answer: "impossible", width: 11 }, "."] },
    { number: 19, segments: ["fair, unfair; intelligent, ", { id: "min-prefix-19", answer: "unintelligent", width: 14 }, "."] }
  ];

  function componentsFromSegments(items) {
    return items.flatMap((item) => item.segments.filter((part) => typeof part === "object"));
  }

  const activities = [
    {
      id: "order-page11",
      sourcePage: 1,
      sourceExerciseLabel: "تمرين B — كتاب النشاط — صفحة 11",
      sourceOrder: 1,
      type: "ordering",
      sourceInstruction: "Put the verbs and objects in the correct order.",
      items: orderB,
      components: orderB.map((item) => ({ id: item.id, answer: item.answer, answers: item.answers, maxMarks: 0 }))
    },
    {
      id: "phrasal-page22",
      sourcePage: 3,
      sourceExerciseLabel: "تمرين A — كتاب النشاط — صفحة 22",
      sourceOrder: 2,
      type: "word-box",
      sourceInstruction: "Complete the sentences with the correct phrasal verbs. Choose one word from each box.",
      wordBoxes: [
        { label: "", words: ["carry", "find", "give", "look", "pick", "turn"] },
        { label: "", words: ["after", "off", "on", "out", "up (x2)"] }
      ],
      items: page22Items,
      components: componentsFromSegments(page22Items).map((part) => ({ ...part, maxMarks: 0 }))
    },
    {
      id: "ministry-order",
      sourcePage: 4,
      sourceExerciseLabel: "وزاريات",
      sourceOrder: 3,
      type: "ordering",
      sourceInstruction: "",
      items: ministryOrder,
      components: ministryOrder.map((item) => ({ id: item.id, answer: item.answer, answers: item.answers, maxMarks: 0 }))
    },
    {
      id: "prefix-page23",
      sourcePage: 5,
      sourceExerciseLabel: "تمرين F — كتاب النشاط — صفحة 23",
      sourceOrder: 4,
      type: "prefix",
      sourceInstruction: "Complete the words with the correct prefix: il-, im-, un- or in-",
      items: prefixF,
      components: componentsFromSegments(prefixF).map((part) => ({ ...part, maxMarks: 0 }))
    },
    {
      id: "prefix-page24",
      sourcePage: 5,
      sourceExerciseLabel: "تمرين B — كتاب النشاط — صفحة 24",
      sourceOrder: 5,
      type: "prefix",
      sourceInstruction: "Use prefixes to complete the sentences with the opposite of the words in brackets.",
      items: prefixB,
      components: componentsFromSegments(prefixB).map((part) => ({ ...part, maxMarks: 0 }))
    },
    {
      id: "ministry-prefixes",
      sourcePage: 6,
      sourceExerciseLabel: "وزاريات",
      sourceOrder: 6,
      type: "prefix-patterns",
      sourceInstruction: "",
      items: ministryPrefixes,
      components: componentsFromSegments(ministryPrefixes).map((part) => ({ ...part, maxMarks: 0 }))
    }
  ];

  const allComponents = activities.flatMap((activity) => activity.components);
  // 58 source answer components. Deterministic 0.25 allocation: 13 × 1.75 + 45 × 1.50 = 100.00.
  allComponents.forEach((component, index) => {
    component.maxMarks = index < 13 ? 1.75 : 1.50;
  });

  activities.forEach((activity) => {
    activity.maxMarks = Number(activity.components.reduce((sum, component) => sum + component.maxMarks, 0).toFixed(2));
  });

  window.SOURCE_ACTIVITIES = activities;
  window.SOURCE_METADATA = {
    platform: "منصة مدرسي",
    unit: "Unit One",
    lesson: "Lesson 4",
    gradeLevel: "السادس الإعدادي",
    totalPages: 6,
    totalActivities: activities.length,
    totalComponents: allComponents.length,
    totalMarks: Number(allComponents.reduce((sum, component) => sum + component.maxMarks, 0).toFixed(2))
  };
}());
