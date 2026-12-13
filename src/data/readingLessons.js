export const READING_LEVELS = [
  {
    code: 'A1',
    label: 'A1 reading',
    cefrName: 'Beginner (A1)',
    description:
      'Are you a learner at A1 English level (elementary)? This section offers reading practice to help you understand simple information, everyday signs, menus, and short personal notes.',
    heroImage: '/images/landing/slide-prep.png',
  },
  {
    code: 'A2',
    label: 'A2 reading',
    cefrName: 'Pre-intermediate (A2)',
    description:
      'Are you a learner at A2 English level (pre-intermediate)? This section offers reading practice to help you understand simple texts and find specific information in everyday material. Texts include emails, invitations, personal messages, tips, notices and signs.',
    heroImage: '/images/landing/hero-efe.png',
  },
  {
    code: 'B1',
    label: 'B1 reading',
    cefrName: 'Intermediate (B1)',
    description:
      'Are you a learner at B1 English level (intermediate)? Practise reading workplace emails, travel guides, reviews, and short articles to recognise main points, opinions, and practical details.',
    heroImage: '/images/landing/slide-games.png',
  },
  {
    code: 'B2',
    label: 'B2 reading',
    cefrName: 'Upper intermediate (B2)',
    description:
      'Are you a learner at B2 English level (upper intermediate)? Challenge yourself with longer opinion pieces, workplace proposals, and reports to understand writer attitude and nuanced arguments.',
    heroImage: '/images/landing/slide-notes.png',
  },
  {
    code: 'C1',
    label: 'C1 reading',
    cefrName: 'Advanced (C1)',
    description:
      'Are you a learner at C1 English level (advanced)? Read complex executive briefings, cultural essays, and research summaries to infer tone, subtle intent, and implicit arguments.',
    heroImage: '/images/landing/slide-reports.png',
  },
];

export const READING_LESSONS = [
  // --- A1 READING ---
  {
    id: 'read-a1-1',
    level: 'A1',
    title: 'A poster at the language centre',
    summary: 'Read a welcome poster for new students and check the room numbers and class times.',
    readTime: '3 min read',
    textType: 'Notice / Poster',
    image: '/images/landing/slide-prep.png',
    prepVocab: [
      { word: 'Reception', definition: 'The front desk where visitors check in', arabicHint: 'مكتب الاستقبال' },
      { word: 'Beginner', definition: 'Someone who is just starting to learn', arabicHint: 'مبتدئ' },
      { word: 'Schedule', definition: 'A list showing days and times of classes', arabicHint: 'جدول المواعيد' },
      { word: 'Free', definition: 'Costs zero money', arabicHint: 'مجاني' },
    ],
    paragraphs: [
      'Welcome to EFE Language Hub! Our new evening English classes start on Sunday, 15 December.',
      'Beginner A1 students meet in Room 204 on the second floor every Sunday and Tuesday from 6:00 PM to 7:30 PM. Please arrive ten minutes early on your first day.',
      'Coffee, tea, and water are free for all students in the lounge next to Reception. If you need help finding your classroom, ask Nadia at the front desk.',
    ],
    task1: [
      {
        q: 'Which days do Beginner A1 classes meet?',
        options: ['Monday and Wednesday', 'Sunday and Tuesday', 'Friday and Saturday'],
        correct: 1,
        explanation: 'The poster states: "every Sunday and Tuesday from 6:00 PM to 7:30 PM".',
      },
      {
        q: 'Where is Room 204 located?',
        options: ['On the ground floor', 'Next to the café', 'On the second floor'],
        correct: 2,
        explanation: 'The text says: "in Room 204 on the second floor".',
      },
      {
        q: 'Who can help you find your classroom?',
        options: ['Nadia at Reception', 'Your classmate', 'The café driver'],
        correct: 0,
        explanation: 'The final sentence says: "ask Nadia at the front desk".',
      },
    ],
    task2: [
      { statement: 'Evening classes start on Sunday, 15 December.', answer: true, explanation: 'Confirmed in paragraph 1.' },
      { statement: 'Students have to pay for tea and coffee in the lounge.', answer: false, explanation: 'Coffee, tea, and water are free for all students.' },
      { statement: 'New students should arrive 10 minutes early on day one.', answer: true, explanation: 'Paragraph 2 asks students to arrive ten minutes early.' },
    ],
  },
  {
    id: 'read-a1-2',
    level: 'A1',
    title: 'Ordering lunch at Nile Café',
    summary: 'Read a short café menu and a text message from a friend about what to eat.',
    readTime: '3 min read',
    textType: 'Menu & Message',
    image: '/images/landing/slide-games.png',
    prepVocab: [
      { word: 'Grilled', definition: 'Cooked over direct heat', arabicHint: 'مشوي' },
      { word: 'Fresh', definition: 'Made recently, not old or frozen', arabicHint: 'طازج' },
      { word: 'Bill', definition: 'The paper showing how much to pay', arabicHint: 'الحساب / الفاتورة' },
      { word: 'Waiter', definition: 'A person who serves food at a restaurant', arabicHint: 'جرسون' },
    ],
    paragraphs: [
      'Hi Salma! I am already at Nile Café near the metro station. I booked a small table outside in the shade.',
      'Today’s lunch special is grilled chicken with rice and a fresh green salad for 140 EGP. They also have cheese sandwiches and fresh mango juice.',
      'Text me what you want before 1:15 PM so I can tell the waiter before it gets busy!',
    ],
    task1: [
      {
        q: 'Where is the writer sitting?',
        options: ['Inside near the kitchen', 'Outside in the shade', 'At the metro station'],
        correct: 1,
        explanation: 'She says: "I booked a small table outside in the shade."',
      },
      {
        q: 'How much is today’s lunch special?',
        options: ['115 EGP', '140 EGP', '150 EGP'],
        correct: 1,
        explanation: 'The lunch special costs 140 EGP.',
      },
      {
        q: 'Why does Salma need to reply before 1:15 PM?',
        options: ['The café closes at 1:30 PM', 'To order before the café gets busy', 'Because chicken finishes at 1:00 PM'],
        correct: 1,
        explanation: 'So the friend can tell the waiter before it gets busy.',
      },
    ],
    task2: [
      { statement: 'Nile Café is far away from the metro station.', answer: false, explanation: 'The message says it is near the metro station.' },
      { statement: 'Fresh mango juice is available at the café.', answer: true, explanation: 'Paragraph 2 mentions fresh mango juice.' },
      { statement: 'The lunch special includes grilled fish.', answer: false, explanation: 'The special is grilled chicken with rice and salad.' },
    ],
  },

  // --- A2 READING ---
  {
    id: 'read-a2-1',
    level: 'A2',
    title: 'A message to a new friend',
    summary: 'Read a direct message on social media to practise and improve your reading skills.',
    readTime: '4 min read',
    textType: 'Direct Message',
    image: '/images/landing/hero-efe.png',
    prepVocab: [
      { word: 'Neighbourhood', definition: 'The area around where you live', arabicHint: 'الحي / المنطقة السكنية' },
      { word: 'Recommend', definition: 'To say that something is good to try', arabicHint: 'يرشح / ينصح بـ' },
      { word: 'Hang out', definition: 'To spend relaxed time with friends', arabicHint: 'يخرج / يقضي وقت مع أصحابه' },
      { word: 'Cozy', definition: 'Warm, comfortable, and pleasant', arabicHint: 'مريح ودافئ' },
    ],
    paragraphs: [
      'Hey Tariq! It was really nice meeting you at the speaking club yesterday evening. Thanks for sharing your notes about the B1 pronunciation workshop!',
      'Since you just moved to Maadi last week, I wanted to recommend a few cozy spots in the neighbourhood. There is a quiet bookshop café on Street 9 where a lot of us hang out on Thursday afternoons to practise English without stress.',
      'A few of us are going there this Thursday at 5:30 PM. Let me know if you are free—we would love for you to join us!',
    ],
    task1: [
      {
        q: 'Where did the two friends meet?',
        options: ['At a bookshop on Street 9', 'At the speaking club', 'At Tariq’s new apartment'],
        correct: 1,
        explanation: 'Paragraph 1 says: "It was really nice meeting you at the speaking club yesterday evening."',
      },
      {
        q: 'Why does the writer suggest the bookshop café?',
        options: ['Tariq wants to buy textbooks', 'It is a relaxed place to practise English', 'They have a cheap Thursday lunch'],
        correct: 1,
        explanation: 'Students hang out there on Thursday afternoons to practise English without stress.',
      },
      {
        q: 'When are they planning to meet?',
        options: ['Wednesday at 5:30 PM', 'Thursday at 5:30 PM', 'Friday at 6:30 PM'],
        correct: 1,
        explanation: 'Paragraph 3 states: "this Thursday at 5:30 PM".',
      },
    ],
    task2: [
      { statement: 'Tariq has lived in Maadi for several years.', answer: false, explanation: 'He just moved to Maadi last week.' },
      { statement: 'The writer thanked Tariq for sharing workshop notes.', answer: true, explanation: 'Confirmed in the first paragraph.' },
      { statement: 'Several people from the club meet at the café on Thursdays.', answer: true, explanation: '"A few of us are going there this Thursday".' },
    ],
  },
  {
    id: 'read-a2-2',
    level: 'A2',
    title: 'An airport notice',
    summary: 'Read a notice at the airport and answer the questions to practise finding key travel details.',
    readTime: '4 min read',
    textType: 'Travel Notice',
    image: '/images/landing/slide-reports.png',
    prepVocab: [
      { word: 'Boarding pass', definition: 'The ticket/card you show to get onto an aeroplane', arabicHint: 'بطاقة الصعود للطائرة' },
      { word: 'Carry-on', definition: 'A small bag you bring inside the cabin with you', arabicHint: 'شنطة اليد داخل الطائرة' },
      { word: 'Departure gate', definition: 'The door area where passengers wait to board', arabicHint: 'بوابة المغادرة' },
      { word: 'Liquid', definition: 'A substance like water, juice, or perfume', arabicHint: 'سوائل' },
    ],
    paragraphs: [
      'ATTENTION PASSENGERS — TERMINAL 3 SECURITY CHECK: Please have your passport and boarding pass ready before reaching the front of the queue.',
      'All laptops, tablets, and large power banks must be taken out of your carry-on bag and placed in a separate grey tray. Liquids, gels, and perfumes must be in bottles of 100ml or less inside one clear plastic bag.',
      'Please note that Departure Gate B4 closes strictly 20 minutes before take-off. After security, check the blue overhead screens for any last-minute gate changes.',
    ],
    task1: [
      {
        q: 'What should passengers hold ready before the front of the queue?',
        options: ['Only their carry-on bag', 'Passport and boarding pass', 'A clear plastic bottle'],
        correct: 1,
        explanation: 'The notice asks for passport and boarding pass before reaching the front.',
      },
      {
        q: 'Where must laptops and tablets be placed?',
        options: ['Inside your suitcase', 'Under your coat', 'In a separate grey tray'],
        correct: 2,
        explanation: 'Paragraph 2 states they must be placed in a separate grey tray.',
      },
      {
        q: 'When does Departure Gate B4 close?',
        options: ['10 minutes before take-off', '20 minutes before take-off', '30 minutes before take-off'],
        correct: 1,
        explanation: 'The notice states Gate B4 closes strictly 20 minutes before take-off.',
      },
    ],
    task2: [
      { statement: 'Perfume bottles larger than 100ml are allowed in carry-on bags.', answer: false, explanation: 'Liquids and perfumes must be 100ml or less.' },
      { statement: 'Gate numbers never change after security.', answer: false, explanation: 'Passengers should check the blue screens for last-minute gate changes.' },
      { statement: 'Power banks must be removed from carry-on bags at security.', answer: true, explanation: 'Paragraph 2 includes large power banks with laptops and tablets.' },
    ],
  },

  // --- B1 READING ---
  {
    id: 'read-b1-1',
    level: 'B1',
    title: 'Why speaking in 5-minute bursts beats cramming',
    summary: 'Read a practical article about daily English speaking habits and how short sessions build fluency.',
    readTime: '5 min read',
    textType: 'Study Article',
    image: '/images/landing/slide-notes.png',
    prepVocab: [
      { word: 'Cramming', definition: 'Trying to study a huge amount right before a test', arabicHint: 'حشو المعلومات ليلة الامتحان' },
      { word: 'Consistency', definition: 'Doing something steadily on a regular schedule', arabicHint: 'الاستمرارية والانتظام' },
      { word: 'Hesitation', definition: 'Pausing nervously before speaking', arabicHint: 'التردد' },
      { word: 'Shadowing', definition: 'Repeating audio immediately to match rhythm and tone', arabicHint: 'الترديد الفوري وراء الصوت' },
    ],
    paragraphs: [
      'Many learners believe that they need two uninterrupted hours every evening to make real progress in English. When work or university gets busy, they skip studying altogether for a week and then try cramming on the weekend.',
      'Language coaches, however, consistently notice better results from students who practise in short 10-minute blocks. Reading a short message aloud, shadowing three audio sentences in the morning, and recording one 45-second voice note keep your mouth muscles and vocabulary active every day.',
      'By the time you join a live conversation class, your brain is already warmed up. You spend less time translating word for word and notice far less hesitation when answering unexpected questions.',
    ],
    task1: [
      {
        q: 'What mistake do busy learners commonly make?',
        options: ['Speaking too fast in class', 'Skipping the week and cramming on weekends', 'Using too many voice notes'],
        correct: 1,
        explanation: 'Paragraph 1 explains that learners skip busy weekdays and try cramming on weekends.',
      },
      {
        q: 'Which daily routine is recommended by coaches?',
        options: ['Memorising 50 grammar rules on Sunday', 'Two uninterrupted hours every night', 'Short 10-minute speaking and audio blocks'],
        correct: 2,
        explanation: 'Coaches see stronger results from short 10-minute daily blocks.',
      },
      {
        q: 'What happens in live classes when you warm up daily?',
        options: ['You translate less and speak with less hesitation', 'You no longer need an instructor', 'You finish the course in one week'],
        correct: 0,
        explanation: 'Paragraph 3 notes less word-for-word translation and less hesitation.',
      },
    ],
    task2: [
      { statement: 'Voice notes help keep spoken English skills active between classes.', answer: true, explanation: 'Recording a 45-second voice note is listed as a daily booster.' },
      { statement: 'Weekend cramming builds fluency faster than daily consistency.', answer: false, explanation: 'Short consistent sessions outperform cramming.' },
      { statement: 'Shadowing helps activate both rhythm and speaking muscles.', answer: true, explanation: 'Paragraph 2 links shadowing and reading aloud to active speaking muscles.' },
    ],
  },
  {
    id: 'read-b1-2',
    level: 'B1',
    title: 'An email requesting a project deadline change',
    summary: 'Read a polite workplace email and notice how the sender negotiates a schedule change professionally.',
    readTime: '4 min read',
    textType: 'Workplace Email',
    image: '/images/landing/slide-prep.png',
    prepVocab: [
      { word: 'Extension', definition: 'Extra time granted beyond an original deadline', arabicHint: 'تمديد الموعد' },
      { word: 'Wrap up', definition: 'To finish the final steps of a task', arabicHint: 'يُنهي / يقفل المهمة' },
      { word: 'Feedback', definition: 'Helpful comments on how to improve work', arabicHint: 'ملاحظات وتقييم' },
      { word: 'Inconvenience', definition: 'Minor trouble or disruption caused to someone', arabicHint: 'إزعاج / تعطيل' },
    ],
    paragraphs: [
      'Subject: Quick update on Thursday’s client presentation',
      'Hi Kareem, I hope your week is going smoothly. I am writing to share a quick update regarding the Q4 marketing slides currently scheduled for Thursday at noon.',
      'Our design team just received updated pricing charts from Finance this morning, and we want to make sure every figure is double-checked before the client call. Would it be possible to request a brief extension until Friday at 10:00 AM? This would give us enough time to wrap up QA testing and incorporate your earlier feedback.',
      'Apologies for any inconvenience—please let me know if Friday morning works on your end, and I will update the calendar invite right away.',
    ],
    task1: [
      {
        q: 'Why is the sender asking for extra time?',
        options: ['The design team is on holiday', 'New pricing charts arrived from Finance that need checking', 'Kareem cancelled Thursday’s call'],
        correct: 1,
        explanation: 'Updated pricing charts from Finance need to be double-checked.',
      },
      {
        q: 'What new deadline does the sender propose?',
        options: ['Thursday at 5:00 PM', 'Friday at 10:00 AM', 'Monday morning'],
        correct: 1,
        explanation: 'The email asks for an extension until Friday at 10:00 AM.',
      },
      {
        q: 'How is the tone of the email best described?',
        options: ['Polite and solution-focused', 'Impatient and demanding', 'Casual slang'],
        correct: 0,
        explanation: 'Phrases like "Would it be possible" and "Apologies for any inconvenience" are polite and professional.',
      },
    ],
    task2: [
      { statement: 'The presentation was originally due on Thursday at noon.', answer: true, explanation: 'Paragraph 2 confirms Thursday at noon.' },
      { statement: 'Finance will attend the client call on Friday.', answer: false, explanation: 'Finance sent charts; no mention of them joining the call.' },
      { statement: 'The sender still needs to incorporate Kareem’s earlier feedback.', answer: true, explanation: 'Paragraph 3 mentions incorporating earlier feedback.' },
    ],
  },

  // --- B2 READING ---
  {
    id: 'read-b2-1',
    level: 'B2',
    title: 'The rise of asynchronous collaboration in remote teams',
    summary: 'Read a business opinion piece on balancing live meetings with thoughtful written updates.',
    readTime: '6 min read',
    textType: 'Business Opinion',
    image: '/images/landing/slide-reports.png',
    prepVocab: [
      { word: 'Asynchronous', definition: 'Happening at different times rather than all at once live', arabicHint: 'غير متزامن (في أوقات مختلفة)' },
      { word: 'Exhaustion', definition: 'Extreme mental or physical tiredness', arabicHint: 'إرهاق شديد' },
      { word: 'Concise', definition: 'Expressing clear ideas using few words', arabicHint: 'موجز ومباشر' },
      { word: 'Reserve', definition: 'To keep something specifically for a particular purpose', arabicHint: 'يخصص لـ' },
    ],
    paragraphs: [
      'Over the past few years, distributed teams discovered an unexpected side effect of hyper-connectivity: back-to-back video calls left employees feeling drained before they could tackle deep creative work. In response, high-performing companies began shifting status updates out of live meetings into asynchronous channels.',
      'Instead of booking a 45-minute call merely to read numbers off a slide, team leads share concise three-minute screen recordings or structured summary memos. Colleagues review them during their own focus windows and leave targeted comments.',
      'Crucially, asynchronous culture does not eliminate live conversation. Rather, it reserves live sessions for moments where real-time dialogue shines: brainstorming, resolving disagreements, and building genuine human rapport across time zones.',
    ],
    task1: [
      {
        q: 'What problem pushed distributed teams toward asynchronous habits?',
        options: ['Slow internet speeds', 'Meeting exhaustion reducing deep creative work', 'Lack of video software'],
        correct: 1,
        explanation: 'Back-to-back calls left employees drained before deep creative work.',
      },
      {
        q: 'How are routine status updates shared in async-first teams?',
        options: ['Long 60-minute daily stand-ups', 'Concise recordings or structured memos', 'Automated phone calls'],
        correct: 1,
        explanation: 'Paragraph 2 describes concise three-minute recordings or structured memos.',
      },
      {
        q: 'According to the author, what should live meetings be reserved for?',
        options: ['Reading spreadsheets aloud', 'Brainstorming, resolving disagreements, and building rapport', 'Checking morning attendance'],
        correct: 1,
        explanation: 'Paragraph 3 highlights brainstorming, resolving disagreements, and building rapport.',
      },
    ],
    task2: [
      { statement: 'The author argues that companies should cancel all live meetings.', answer: false, explanation: 'Paragraph 3 explicitly states async culture does not eliminate live conversation.' },
      { statement: 'Colleagues can review memos during their own focus windows.', answer: true, explanation: 'Confirmed in paragraph 2.' },
      { statement: 'Structured written memos are used to replace routine slide-reading calls.', answer: true, explanation: 'Confirmed in paragraph 2.' },
    ],
  },
  {
    id: 'read-b2-2',
    level: 'B2',
    title: 'Designing walkable cities around local micro-hubs',
    summary: 'Explore an urban design feature about 15-minute neighbourhoods and community spaces.',
    readTime: '6 min read',
    textType: 'Feature Article',
    image: '/images/landing/slide-games.png',
    prepVocab: [
      { word: 'Commute', definition: 'Regular travel between home and work or study', arabicHint: 'مشوار التنقل اليومي للعمل/الدراسة' },
      { word: 'Revitalise', definition: 'To bring new energy and life back to an area', arabicHint: 'يعيد الحيوية لـ' },
      { word: 'Amenity', definition: 'A useful facility like a park, clinic, or library', arabicHint: 'مرفق خدمي' },
      { word: 'Congestion', definition: 'Heavy traffic crowding roads', arabicHint: 'زحام مروري' },
    ],
    paragraphs: [
      'For decades, urban planners separated cities into rigid zones: residential suburbs on the edge, office towers downtown, and shopping malls along highways. While neat on paper, that model forced millions into exhausting daily commutes and severe road congestion.',
      'Modern urban architects now champion "micro-hubs" where essential amenities—groceries, shaded parks, co-working cafés, and primary clinics—sit within a safe 15-minute walk or bike ride of housing.',
      'Early pilot districts show more than just lower emissions. When pavements are wide, tree-lined, and active into the evening, local cafés flourish, neighbours interact spontaneously, and small independent businesses thrive.',
    ],
    task1: [
      {
        q: 'What unintended issue did strict single-use city zoning create?',
        options: ['Too many parks downtown', 'Exhausting daily commutes and traffic congestion', 'Cheaper public transport'],
        correct: 1,
        explanation: 'Separating zones forced residents into long daily commutes and road congestion.',
      },
      {
        q: 'What defines a walkable micro-hub?',
        options: ['Essential amenities within a 15-minute walk or bike ride', 'Only high-rise apartments near highways', 'Shopping malls closed after 5 PM'],
        correct: 0,
        explanation: 'Paragraph 2 defines it by essential amenities within 15 minutes on foot or bike.',
      },
      {
        q: 'Which social benefit appeared in pilot districts?',
        options: ['Neighbours met spontaneously and small businesses grew', 'People stopped visiting cafés', 'All roads were closed to buses'],
        correct: 0,
        explanation: 'Paragraph 3 notes thriving small businesses and spontaneous neighbour interaction.',
      },
    ],
    task2: [
      { statement: 'Old zoning separated homes, offices, and shops into distant areas.', answer: true, explanation: 'Paragraph 1 explains rigid separation of zones.' },
      { statement: 'Lower emissions were the only positive outcome in pilot districts.', answer: false, explanation: 'Local businesses and community life also improved.' },
      { statement: 'Tree-lined pavements encourage evening neighbourhood activity.', answer: true, explanation: 'Confirmed in paragraph 3.' },
    ],
  },

  // --- C1 READING ---
  {
    id: 'read-c1-1',
    level: 'C1',
    title: 'Pragmatic competence: why grammar alone isn’t fluency',
    summary: 'Analyse an applied linguistics essay on tone, indirect politeness, and cultural context.',
    readTime: '7 min read',
    textType: 'Academic Essay',
    image: '/images/landing/slide-notes.png',
    prepVocab: [
      { word: 'Pragmatics', definition: 'How context and tone shape the real meaning of language', arabicHint: 'فهم المعنى حسب السياق والنبرة' },
      { word: 'Blunt', definition: 'Unintentionally direct to the point of sounding rude', arabicHint: 'مباشر بشكل حاد قد يبدو فظاً' },
      { word: 'Nuance', definition: 'A subtle difference in tone, meaning, or expression', arabicHint: 'فارق دقيق في المعنى أو النبرة' },
      { word: 'Hedging', definition: 'Softening a request or claim with polite qualifiers', arabicHint: 'تلطيف الصياغة بعبارات مهذبة' },
    ],
    paragraphs: [
      'Advanced learners often experience a puzzling paradox: despite mastering complex tenses and passing high-stakes grammar exams, they occasionally sense unexpected friction in real workplace negotiations. Linguists attribute this gap not to vocabulary deficits, but to pragmatic competence—the ability to calibrate tone, indirectness, and social register.',
      'Consider a request such as "Send me the report by three." Grammatically flawless, yet delivered to a senior client without softening markers, it can sound brusque. Native and proficient speakers routinely deploy hedging phrases—"Would you happen to have...", "If it isn’t too much trouble..."—not to waste words, but to signal respect and collaborative intent.',
      'True C1 mastery therefore demands shifting attention from isolated sentence accuracy to communicative impact: noticing how subtle phrasing choices invite cooperation rather than resistance.',
    ],
    task1: [
      {
        q: 'What paradox does the essay highlight in the opening paragraph?',
        options: ['High-scoring grammar learners still encountering social friction', 'Native speakers failing vocabulary tests', 'Grammar rules changing every decade'],
        correct: 0,
        explanation: 'Paragraph 1 notes learners with strong grammar still hitting friction in negotiations.',
      },
      {
        q: 'Why do proficient speakers use hedging phrases?',
        options: ['Because they forget direct verbs', 'To signal respect and collaborative intent', 'To make emails twice as long'],
        correct: 1,
        explanation: 'Hedging signals respect and collaborative intent rather than wasting words.',
      },
      {
        q: 'What marks the transition to true C1 proficiency according to the writer?',
        options: ['Avoiding all complex tenses', 'Focusing on communicative impact and subtle phrasing', 'Translating idioms literally'],
        correct: 1,
        explanation: 'Paragraph 3 emphasises shifting toward communicative impact and subtle phrasing.',
      },
    ],
    task2: [
      { statement: 'Grammatical accuracy automatically guarantees polite workplace tone.', answer: false, explanation: 'A grammatically flawless sentence can still sound brusque without pragmatic calibration.' },
      { statement: 'Pragmatic competence involves adjusting indirectness and social register.', answer: true, explanation: 'Explicitly defined in paragraph 1.' },
      { statement: 'The writer views hedging as empty filler language.', answer: false, explanation: 'The essay states hedging is used "not to waste words, but to signal respect".' },
    ],
  },
  {
    id: 'read-c1-2',
    level: 'C1',
    title: 'Executive summary: measuring ROI in corporate language training',
    summary: 'Evaluate an executive briefing on tying English communication KPIs to real business outcomes.',
    readTime: '7 min read',
    textType: 'Executive Briefing',
    image: '/images/landing/hero-efe.png',
    prepVocab: [
      { word: 'Attrition', definition: 'Gradual drop in participation or employees leaving', arabicHint: 'تسرب / انخفاض الاستمرارية' },
      { word: 'Benchmarked', definition: 'Measured against a clear external or historical standard', arabicHint: 'مُقاس بمعيار واضح' },
      { word: 'Autonomy', definition: 'Ability to handle tasks independently without constant help', arabicHint: 'الاستقلالية في الأداء' },
      { word: 'Tangible', definition: 'Concrete and clearly measurable in practice', arabicHint: 'ملموس وقابل للقياس' },
    ],
    paragraphs: [
      'Historically, corporate learning budgets evaluated language programmes through vanity metrics—total hours logged or attendance certificates issued. Yet executives increasingly demand tangible evidence that upskilling translates into faster client onboarding, clearer technical escalations, and stronger cross-border leadership.',
      'Progressive L&D teams now pair CEFR-benchmarked assessments with role-specific simulations. Rather than testing abstract idioms, instructors score employees on realistic scenarios: handling an unscripted client objection, summarising risk concisely, or chairing a multi-stakeholder call with confidence.',
      'Organisations adopting scenario-based evaluation report markedly lower course attrition alongside measurable gains in employee autonomy during international engagements.',
    ],
    task1: [
      {
        q: 'What does the briefing criticise as "vanity metrics"?',
        options: ['Simulated client objection scores', 'Total hours logged and attendance certificates alone', 'CEFR level benchmarks'],
        correct: 1,
        explanation: 'Paragraph 1 calls hours logged and generic certificates vanity metrics.',
      },
      {
        q: 'How do modern L&D teams evaluate communication progress?',
        options: ['Memorising abstract idioms', 'Pairing CEFR benchmarks with realistic job simulations', 'Counting unread emails'],
        correct: 1,
        explanation: 'Paragraph 2 describes pairing CEFR assessments with role-specific simulations.',
      },
      {
        q: 'What dual outcome follows scenario-based evaluation?',
        options: ['Higher costs and longer classes', 'Lower dropout attrition and higher employee autonomy', 'Fewer international clients'],
        correct: 1,
        explanation: 'Paragraph 3 cites lower course attrition and measurable gains in autonomy.',
      },
    ],
    task2: [
      { statement: 'Executives care about how language training affects client onboarding and escalations.', answer: true, explanation: 'Paragraph 1 lists faster client onboarding and clearer escalations.' },
      { statement: 'Scenario-based scoring focuses primarily on unscripted workplace tasks.', answer: true, explanation: 'Paragraph 2 gives examples like chairing calls and handling client objections.' },
      { statement: 'Vanity metrics accurately reflect cross-border leadership growth.', answer: false, explanation: 'The briefing contrasts vanity metrics with tangible business evidence.' },
    ],
  },
];
