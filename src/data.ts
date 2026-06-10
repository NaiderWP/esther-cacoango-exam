import { Speaker, MatchingTaskItem, VocabularyWord, VocabularySentence, QuizQuestion, WelcomePlanIdea } from './types';

export const SPEAKERS: Speaker[] = [
  {
    id: 'zainab',
    name: 'Zainab',
    expression: 'Feeling anxious but determined',
    avatarColor: 'bg-teal-500',
    difficultyClass: 'Medium',
    description: 'An international student who moved to a new country and faces language barriers but excels in mathematics.',
    quote: 'The biggest problem for me was connected to my language skills.',
    matchingLetter: 'c',
    transcript: 'The biggest problem for me was connected to my language skills. I found it difficult to communicate in English. But I enjoyed maths more than other subjects because maths concepts are the same everywhere. My relationship with Georgia made a huge difference. Georgia helped me make friends and improve my English.',
    accent: 'Anxious, soft spoken, language difficulties, math enthusiast'
  },
  {
    id: 'femi',
    name: 'Femi',
    expression: 'Feeling lonely and left out',
    avatarColor: 'bg-amber-500',
    difficultyClass: 'Hard',
    description: 'Felt uncomfortable because people already had tight-knit friendship groups and didn\'t seem to want to integrate him.',
    quote: 'I felt uncomfortable because people didn’t want to talk to me.',
    matchingLetter: 'a',
    transcript: 'I felt uncomfortable because people didn’t want to talk to me. The school was much larger, and students already had friendship groups. When I try to talk to my classmates, I feel alone because the conversations are about shared experiences. I tried to sit with different groups outside of class to feel less lonely.',
    accent: 'Frustrated, introverted, trying hard but feeling isolated'
  },
  {
    id: 'hanna',
    name: 'Hanna',
    expression: 'Supported and relieved',
    avatarColor: 'bg-emerald-500',
    difficultyClass: 'Easy',
    description: 'Received strong support through the student buddy system and feels welcomed overall, although some social inside jokes remain hard to follow.',
    quote: 'I received a lot of support and felt welcomed overall.',
    matchingLetter: 'd',
    transcript: 'I received a lot of support and felt welcomed overall, although I felt scared before starting. The buddy system helped me because it helped me understand where things are at school and made a new friend. However, I still find it difficult to understand the past funny stories my classmates share.',
    accent: 'Pre-scared but now happy, grateful for the buddy system'
  },
  {
    id: 'adam',
    name: 'Adam',
    expression: 'Judged and stared at',
    avatarColor: 'bg-rose-500',
    difficultyClass: 'Hard',
    description: 'Stands out because of his unique clothing style and hair, leading classmates to look or judge, causing him to withdrawal to his phone.',
    quote: 'People are always looking at me, and I’m often alone.',
    matchingLetter: 'b',
    transcript: 'People are always looking at me, and I’m often alone. The students look at me because of my style, which makes me feel uncomfortable. During lunch breaks, I focus on my phone to stop feeling left out. I really miss my old school because people there didn’t judge my clothes and hair.',
    accent: 'Alternative style, self-conscious, screen-refuged, nostalgic'
  }
];

export const MATCHING_ITEMS: MatchingTaskItem[] = [
  { id: '1', speakerId: 'femi', speakerName: 'Femi', statement: 'I felt uncomfortable because people didn’t want to talk to me.', letter: 'a' },
  { id: '2', speakerId: 'adam', speakerName: 'Adam', statement: 'People are always looking at me, and I’m often alone.', letter: 'b' },
  { id: '3', speakerId: 'zainab', speakerName: 'Zainab', statement: 'The biggest problem for me was connected to my language skills.', letter: 'c' },
  { id: '4', speakerId: 'hanna', speakerName: 'Hanna', statement: 'I received a lot of support and felt welcomed overall.', letter: 'd' }
];

export const VOCABULARY_WORDS: VocabularyWord[] = [
  { word: 'refugee', definition: 'A person who has been forced to leave their country in order to escape war, persecution, or natural disaster.', example: 'Mona left her country because of a war and now she is a refugee in Greece.', esTranslation: 'refugiado/a' },
  { word: 'dye', definition: 'A natural or synthetic substance used to add color to or change the color of something (especially hair or cloth).', example: 'Mia wants to dye her hair pink for the school party.', esTranslation: 'teñir' },
  { word: 'inside jokes', definition: 'Jokes that are only understood by a small group of people who are in on them.', example: 'My classmates laugh at their inside jokes, but I don’t understand them yet.', esTranslation: 'chistes privados' },
  { word: 'stick together', definition: 'To stay close or support each other during difficult times.', example: 'My friends and I always support each other and stick together when things are difficult.', esTranslation: 'mantenerse unidos' },
  { word: 'lonely', definition: 'Sad because one has no friends or company.', example: 'After I moved to a new school, I felt very lonely because I was often alone.', esTranslation: 'solitario/a' },
  { word: 'feel out of place', definition: 'To feel like you do not belong in a particular group, situation, or environment.', example: 'I feel out of place when everyone is wearing the same style of clothes and I’m wearing something different.', esTranslation: 'sentirse fuera de lugar' },
  { word: 'relief', definition: 'A feeling of reassurance and relaxation following release from anxiety or distress.', example: 'It was a big relief when the teacher cancelled the test!', esTranslation: 'alivio' },
  { word: 'welcoming', definition: 'Friendly and polite to new arrivals, making them feel welcome and accepted.', example: 'The students in my class were very welcoming and friendly on my first day at school.', esTranslation: 'acogedor/a' },
  { word: 'piercings', definition: 'Punctures made in the body for the wearing of jewelry.', example: 'Liam has two piercings in his ear, and he wants to get another one.', esTranslation: 'perforaciones (piercings)' },
  { word: 'feel left out', definition: 'To feel excluded or ignored by others in a social group or activity.', example: 'Sometimes, I feel left out when my friends talk about a party that I didn’t go to.', esTranslation: 'sentirse excluido/a' },
  { word: 'get an awkward feeling', definition: 'To experience a sensation of social discomfort, embarrassment, or shyness where you do not know what to say.', example: 'I always get an awkward feeling when I don’t know what to say in a conversation. My face goes red!', esTranslation: 'incomodarse, sentir vergüenza' },
  { word: 'disabled', definition: 'Having a physical or mental condition that limits standard movements, senses, or activities.', example: 'Our school built a new ramp so that disabled students can easily go to class.', esTranslation: 'discapacitado/a' },
  { word: 'open-minded', definition: 'Willing to consider new ideas, perspectives, and opinions without prejudice.', example: 'My new teacher is really open-minded and listens to everyone’s ideas in class.', esTranslation: 'de mente abierta' }
];

export const VOCABULARY_SENTENCES: VocabularySentence[] = [
  { id: 'a', letter: 'a', sentenceBeforeBlank: 'Mona left her country because of a war and now she is a ', sentenceAfterBlank: ' in Greece.', correctAnswer: 'refugee', fullSentence: 'Mona left her country because of a war and now she is a refugee in Greece.' },
  { id: 'b', letter: 'b', sentenceBeforeBlank: 'Mia wants to ', sentenceAfterBlank: ' her hair pink for the school party.', correctAnswer: 'dye', fullSentence: 'Mia wants to dye her hair pink for the school party.' },
  { id: 'c', letter: 'c', sentenceBeforeBlank: 'My classmates laugh at their ', sentenceAfterBlank: ', but I don’t understand them yet.', correctAnswer: 'inside jokes', fullSentence: 'My classmates laugh at their inside jokes, but I don’t understand them yet.' },
  { id: 'd', letter: 'd', sentenceBeforeBlank: 'My friends and I always support each other and ', sentenceAfterBlank: ' when things are difficult.', correctAnswer: 'stick together', fullSentence: 'My friends and I always support each other and stick together when things are difficult.' },
  { id: 'e', letter: 'e', sentenceBeforeBlank: 'After I moved to a new school, I felt very ', sentenceAfterBlank: ' because I was often alone.', correctAnswer: 'lonely', fullSentence: 'After I moved to a new school, I felt very lonely because I was often alone.' },
  { id: 'f', letter: 'f', sentenceBeforeBlank: 'I ', sentenceAfterBlank: ' when everyone is wearing the same style of clothes and I’m wearing something different.', correctAnswer: 'feel out of place', fullSentence: 'I feel out of place when everyone is wearing the same style of clothes and I’m wearing something different.' },
  { id: 'g', letter: 'g', sentenceBeforeBlank: 'It was a big ', sentenceAfterBlank: ' when the teacher cancelled the test!', correctAnswer: 'relief', fullSentence: 'It was a big relief when the teacher cancelled the test!' },
  { id: 'h', letter: 'h', sentenceBeforeBlank: 'The students in my class were very ', sentenceAfterBlank: ' and friendly on my first day at school.', correctAnswer: 'welcoming', fullSentence: 'The students in my class were very welcoming and friendly on my first day at school.' },
  { id: 'i', letter: 'i', sentenceBeforeBlank: 'Liam has two ', sentenceAfterBlank: ' in his ear, and he wants to get another one.', correctAnswer: 'piercings', fullSentence: 'Liam has two piercings in his ear, and he wants to get another one.' },
  { id: 'j', letter: 'j', sentenceBeforeBlank: 'Sometimes, I ', sentenceAfterBlank: ' when my friends talk about a party that I didn’t go to.', correctAnswer: 'feel left out', fullSentence: 'Sometimes, I feel left out when my friends talk about a party that I didn’t go to.' },
  { id: 'k', letter: 'k', sentenceBeforeBlank: 'I always ', sentenceAfterBlank: ' when I don’t know what to say in a conversation. My face goes red!', correctAnswer: 'get an awkward feeling', fullSentence: 'I always get an awkward feeling when I don’t know what to say in a conversation. My face goes red!' },
  { id: 'l', letter: 'l', sentenceBeforeBlank: 'Our school built a new ramp so that ', sentenceAfterBlank: ' students can easily go to class.', correctAnswer: 'disabled', fullSentence: 'Our school built a new ramp so that disabled students can easily go to class.' },
  { id: 'm', letter: 'm', sentenceBeforeBlank: 'My new teacher is really ', sentenceAfterBlank: ' and listens to everyone’s ideas in class.', correctAnswer: 'open-minded', fullSentence: 'My new teacher is really open-minded and listens to everyone’s ideas in class.' }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Speaker 1: Zainab
  {
    id: 'z1',
    speakerId: 'zainab',
    question: 'What was the most difficult thing about starting a new school for Zainab?',
    options: [
      'She found it difficult to communicate in English.',
      'The lessons were much more difficult than in her last school.',
      'The teachers didn’t help her very much.',
      'People didn’t know her name.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Zainab shares: "The biggest problem for me was connected to my language skills. I found it difficult to communicate in English."'
  },
  {
    id: 'z2',
    speakerId: 'zainab',
    question: 'Why did Zainab enjoy maths more than other subjects?',
    options: [
      'The teacher spoke her language.',
      'Maths concepts are the same everywhere.',
      'Her friend Georgia helped her with maths.',
      'It was her favourite subject at her old school.'
    ],
    correctAnswerIndex: 1,
    explanation: 'Zainab shares: "But I enjoyed maths more than other subjects because maths concepts are the same everywhere."'
  },
  {
    id: 'z3',
    speakerId: 'zainab',
    question: 'How did Zainab\'s relationship with Georgia make a difference?',
    options: [
      'Georgia helped her with schoolwork and introduced her to teachers.',
      'Georgia helped her make friends and improve her English.',
      'Georgia spoke Zainab’s first language, making communication easier.',
      'Georgia gave her English lessons.'
    ],
    correctAnswerIndex: 1,
    explanation: 'Zainab shares: "Georgia helped me make friends and improve my English."'
  },
  // Speaker 2: Femi
  {
    id: 'f1',
    speakerId: 'femi',
    question: 'What made Femi’s experience at the new school different?',
    options: [
      'He didn’t feel confident talking to people.',
      'The students were friendlier than at his previous schools.',
      'He found it harder to understand the lessons at this school.',
      'The school was much larger, and students already had friendship groups.'
    ],
    correctAnswerIndex: 3,
    explanation: 'Femi shares: "The school was much larger, and students already had friendship groups."'
  },
  {
    id: 'f2',
    speakerId: 'femi',
    question: 'How does Femi feel when he tries to talk to his classmates?',
    options: [
      'He becomes nervous because they speak too fast.',
      'He feels nervous because he is very shy.',
      'He feels alone because the conversations are about shared experiences.',
      'He feels sad because they make jokes about him.'
    ],
    correctAnswerIndex: 2,
    explanation: 'Femi shares: "When I try to talk to my classmates, I feel alone because conversations are about shared experiences."'
  },
  {
    id: 'f3',
    speakerId: 'femi',
    question: 'What did Femi try to do to feel less lonely?',
    options: [
      'He joined school clubs to meet new people.',
      'He changed classes to find different friends.',
      'He tried to sit with different groups outside of class.',
      'He added his classmates on social media.'
    ],
    correctAnswerIndex: 2,
    explanation: 'Femi shares: "I tried to sit with different groups outside of class to feel less lonely."'
  },
  // Speaker 3: Hanna
  {
    id: 'h1',
    speakerId: 'hanna',
    question: 'How did Hanna feel before starting her new school?',
    options: [
      'She felt confident.',
      'She felt angry.',
      'She felt relaxed.',
      'She felt scared.'
    ],
    correctAnswerIndex: 3,
    explanation: 'Hanna shares: "I felt scared before starting."'
  },
  {
    id: 'h2',
    speakerId: 'hanna',
    question: 'How did the buddy system help Hanna?',
    options: [
      'She could meet a new group of friends.',
      'It helped her understand where things are at school and make a new friend.',
      'It helped her with her studies.',
      'It helped her to get to know the teachers.'
    ],
    correctAnswerIndex: 1,
    explanation: 'Hanna shares: "The buddy system helped me because it helped me understand where things are at school and made a new friend."'
  },
  {
    id: 'h3',
    speakerId: 'hanna',
    question: 'What does Hanna still find difficult?',
    options: [
      'Understanding the past funny stories her classmates share.',
      'Understanding the lessons.',
      'Finding a group to sit with during lunch breaks.',
      'Participating in sports activities with her classmates.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Hanna shares: "However, I still find it difficult to understand the past funny stories my classmates share."'
  },
  // Speaker 4: Adam
  {
    id: 'a1',
    speakerId: 'adam',
    question: 'What makes Adam feel uncomfortable at his new school?',
    options: [
      'People don’t like his personality very much.',
      'The students are too friendly, and he doesn’t like talking so much.',
      'He doesn’t like the other students.',
      'The students look at him because of his style.'
    ],
    correctAnswerIndex: 3,
    explanation: 'Adam shares: "The students look at me because of my style, which makes me feel uncomfortable."'
  },
  {
    id: 'a2',
    speakerId: 'adam',
    question: 'How does Adam describe his experience during lunch breaks?',
    options: [
      'He tries to sit with different groups to meet people.',
      'He uses the time to study.',
      'He focuses on his phone to stop feeling left out.',
      'He talks to teachers about how to make friends.'
    ],
    correctAnswerIndex: 2,
    explanation: 'Adam shares: "During lunch breaks, I focus on my phone to stop feeling left out."'
  },
  {
    id: 'a3',
    speakerId: 'adam',
    question: 'What does Adam miss the most about his old school?',
    options: [
      'People at his old school didn’t judge his clothes and hair.',
      'He could use his phone all the time.',
      'His old teachers, who liked his unique style.',
      'The smaller size of the school, which made it easier to meet people.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Adam shares: "I really miss my old school because people there didn’t judge my clothes and hair."'
  }
];

export const WELCOME_IDEAS: WelcomePlanIdea[] = [
  { id: '1', title: 'Start a Student Buddy System', description: 'Each new student gets paired with a friendly local student (buddy) for the first month to show them around, introducing them to friends and assisting with the school layout.', category: 'buddy' },
  { id: '2', title: 'Form a Wednesday Welcome Club', description: 'Organize games, talk sessions, and team-building activities every Wednesday after school to make friends in a relaxed environment.', category: 'events' },
  { id: '3', title: 'Host Monthly Cultural Days', description: 'Once a month, the school can celebrate diversity by asking students to share food, outfits, music, or traditional games from different cultures.', category: 'cultural' },
  { id: '4', title: 'Inclusive Style & Non-Judgement Day', description: 'Introduce dress-code flexibility and appreciation circles where students share and celebrate their unique style, hobbies, and personal expressions.', category: 'custom' },
  { id: '5', title: 'Launch a Newcomers Lunch Sports League', description: 'Run fun, non-competitive games of football, basketball, and board games during lunch breaks to keep everyone active and engaged.', category: 'sports' },
  { id: '6', title: 'Establish an Expressive Art Wall', description: 'Collaborate on a periodic, large-format canvas in the central corridor where new and returning students can draw, paint, and post welcome messages.', category: 'custom' },
  { id: '7', title: 'Language Cafe / Peer Translation Guild', description: 'A student run language desk where volunteer students help translation in real-time for newcomers learning English.', category: 'buddy' }
];
