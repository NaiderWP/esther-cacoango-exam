import { Speaker, MatchingTaskItem, VocabularyWord, VocabularySentence, QuizQuestion, WelcomePlanIdea } from './types';

export const SPEAKERS: Speaker[] = [
  {
    id: 'zainab',
    name: 'Zainab',
    expression: 'Feeling anxious but determined',
    avatarColor: 'bg-teal-500',
    difficultyClass: 'Medium',
    description: 'An international student who moved to a new country as a refugee and faces language barriers but enjoys maths.',
    quote: "I didn't speak English very well, and everything was new and strange.",
    matchingLetter: 'c',
    transcript: "I know starting a new school is never easy, but for me it was really hard. I came to this country as a refugee, so things were already difficult. I didn't speak English very well, and everything was new and strange – the town, the buildings, the food. Everything was different. In the beginning, I felt completely alone. I couldn't understand what anyone was saying, and they couldn't even say my name right. The only subject I liked was maths, because it was the same. It was a relief to see that 4 times 7 is 28 in English too! Also, I met my friend Georgia. She started chatting to me at break and she made communicating in English like a fun game. She invited me to some social events with her friends, so that really helped. Having a friend has made a big difference. Now I speak English much better, and I don't feel so left out. I still miss my old home, but I like it more here now.",
    accent: 'Anxious, soft spoken, language difficulties, math enthusiast',
    gender: 'female'
  },
  {
    id: 'femi',
    name: 'Femi',
    expression: 'Feeling lonely and left out',
    avatarColor: 'bg-amber-500',
    difficultyClass: 'Hard',
    description: 'Felt uncomfortable because people already had tight-knit friendship groups and didn\'t seem to want to integrate him.',
    quote: "I hope things will get better, but right now it just feels lonely, to be honest.",
    matchingLetter: 'a',
    transcript: "I've moved schools loads of times because of my dad's job. I'm quite confident, so it was always easy for me to fit in before. But this time it was really different. This school is much, much bigger than the last one, and it feels like everyone already has their friendship group. And they kind of stick together. No one really talks to me or tries to get to know me. It's like, when I try to join conversations, it all feels a bit weird because I don't know what they're talking about. They're always talking about things they've done together in the past or things that happened at school last year. I've tried sitting with different people at lunch and during break times, but I always get the same awkward feeling. I hope things will get better, but right now it just feels lonely, to be honest.",
    accent: 'Frustrated, introverted, trying hard but feeling isolated',
    gender: 'male'
  },
  {
    id: 'hanna',
    name: 'Hanna',
    expression: 'Supported and relieved',
    avatarColor: 'bg-emerald-500',
    difficultyClass: 'Easy',
    description: 'Received strong support through the student buddy system and feels welcomed overall, although some social inside jokes remain hard to follow.',
    quote: "The teachers were really welcoming, and they have this buddy system.",
    matchingLetter: 'd',
    transcript: "I just started a new school and, I have to admit, I had a lot of nightmares before the first day! I guess the first day went better than expected though. The teachers were really welcoming, and they have this buddy system. It's for new kids starting school. The teachers match you with a 'buddy' who shows you where everything is. My buddy is Yumiko, and she showed me where the classrooms are, the library, the sports field, the canteen and the disabled toilets. And she introduced me to her friends, so now we sit together at lunch. So that's really nice. But, yeah, sometimes I feel out of place when everyone talks about things they did last year or inside jokes that I don't understand. But I try to remind myself that I'm still new, and these things take time.",
    accent: 'Pre-scared but now happy, grateful for the buddy system',
    gender: 'female'
  },
  {
    id: 'adam',
    name: 'Adam',
    expression: 'Judged and stared at',
    avatarColor: 'bg-rose-500',
    difficultyClass: 'Hard',
    description: 'Stands out because of his unique clothing style and hair, leading classmates to look or judge, causing him to withdraw to his phone.',
    quote: "The absolute worst part is during lunch breaks. I always end up sitting alone, pretending to be busy on my phone.",
    matchingLetter: 'b',
    transcript: "I'm having a really tough time because I just moved to a new school. I really loved my old school. Everyone was more, sort of, open-minded there. But here it feels like everyone is always staring at me. Maybe it's because I look kind of different. I've got lots of piercings and I dye my hair different colours and sometimes I wear make-up. It's just my style, you know? At my old school, I had a close group of friends, and they totally accepted me for who I am and how I look. We did everything together. But here I feel like I can't be myself. I try to make conversation, but nothing seems to work. The absolute worst part is during lunch breaks. I always end up sitting alone, pretending to be busy on my phone. I want to make friends, but I don't know where to start.",
    accent: 'Alternative style, self-conscious, screen-refuged, nostalgic',
    gender: 'male'
  }
];

export const MATCHING_ITEMS: MatchingTaskItem[] = [
  { id: '1', speakerId: 'femi', speakerName: 'Femi', statement: "I hope things will get better, but right now it just feels lonely, to be honest.", letter: 'a' },
  { id: '2', speakerId: 'adam', speakerName: 'Adam', statement: "The absolute worst part is during lunch breaks. I always end up sitting alone, pretending to be busy on my phone.", letter: 'b' },
  { id: '3', speakerId: 'zainab', speakerName: 'Zainab', statement: "I didn't speak English very well, and everything was new and strange.", letter: 'c' },
  { id: '4', speakerId: 'hanna', speakerName: 'Hanna', statement: "The teachers were really welcoming, and they have this buddy system.", letter: 'd' }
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
    explanation: 'Zainab shares: "I didn\'t speak English very well, and everything was new and strange – the town, the buildings, the food. Everything was different. In the beginning, I felt completely alone."'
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
    explanation: 'Zainab shares: "The only subject I liked was maths, because it was the same. It was a relief to see that 4 times 7 is 28 in English too!"'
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
    explanation: 'Zainab shares: "Also, I met my friend Georgia. She started chatting to me at break and she made communicating in English like a fun game. She invited me to some social events with her friends..."'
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
    explanation: 'Femi shares: "This school is much, much bigger than the last one, and it feels like everyone already has their friendship group."'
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
    explanation: 'Femi shares: "when I try to join conversations, it all feels a bit weird because I don\'t know what they\'re talking about. They\'re always talking about things they\'ve done together in the past..."'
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
    explanation: 'Femi shares: "I\'ve tried sitting with different people at lunch and during break times, but I always get the same awkward feeling."'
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
    explanation: 'Hanna shares: "I just started a new school and, I have to admit, I had a lot of nightmares before the first day!"'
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
    explanation: 'Hanna shares: "The teachers match you with a \'buddy\' who shows you where everything is. My buddy is Yumiko, and she showed me... And she introduced me to her friends, so now we sit together..."'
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
    explanation: 'Hanna shares: "But, yeah, sometimes I feel out of place when everyone talks about things they did last year or inside jokes that I don\'t understand."'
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
    explanation: 'Adam shares: "here it feels like everyone is always staring at me. Maybe it\'s because I look kind of different. I\'ve got lots of piercings and I dye my hair different colours..."'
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
    explanation: 'Adam shares: "The absolute worst part is during lunch breaks. I always end up sitting alone, pretending to be busy on my phone."'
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
    explanation: 'Adam shares: "At my old school, I had a close group of friends, and they totally accepted me for who I am and how I look. We did everything together."'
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
