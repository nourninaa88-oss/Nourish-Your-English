export interface TrustStat {
  value: string;
  label: string;
}

export interface LessonTopic {
  number: string;
  title: string;
  description: string;
}

export interface ApproachPillar {
  id: string;
  symbol: string;
  title: string;
  description: string;
}

export interface BlurRegion {
  positionClass: string;
  variant?: 'bubble-grey' | 'bubble-green' | 'canvas' | 'pill';
  rounded?: string;
}

export interface WhatsAppTestimonial {
  id: string;
  imageSrc: string;
  alt: string;
  tag: string;
  translation: string;
  blurRegions: BlurRegion[];
}

export const CONTACT_INFO = {
  whatsappUrl: 'https://wa.me/21623815512',
  whatsappDisplay: '+216 23 815 512',
  email: 'nourishyourenglish14@gmail.com',
};

export const FOUNDER_PORTRAIT =
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_4.20.37_PM_fe42fac1.jpeg';

export const TRUST_STATS: TrustStat[] = [
  { value: '5+ years', label: 'of teaching experience' },
  { value: '3000+', label: 'teaching hours' },
  { value: '200+', label: 'students' },
];

export const YOUNG_LEARNER_TOPICS: LessonTopic[] = [
  {
    number: '1.',
    title: 'General English Development',
    description:
      "CEFR-aligned lessons adapted to each child's age, language proficiency and learning needs, covering vocabulary, grammar, reading, listening and writing.",
  },
  {
    number: '2.',
    title: 'Speaking and Communication',
    description:
      'Interactive activities, guided conversations, storytelling and role-play to help children express themselves, develop confidence and communicate naturally in English.',
  },
  {
    number: '3.',
    title: 'School English Support',
    description:
      "Additional support to reinforce classroom learning, consolidate language skills and strengthen children's understanding of English.",
  },
];

export const ADULT_LEARNER_TOPICS: LessonTopic[] = [
  {
    number: '1.',
    title: 'General English',
    description:
      'Improve your overall English proficiency through personalised lessons covering grammar, vocabulary, speaking, listening, reading and writing, according to your level and learning needs.',
  },
  {
    number: '2.',
    title: 'English for Communication',
    description:
      'Develop your confidence in expressing ideas, participating in conversations and handling everyday interactions through guided discussions and practical speaking activities.',
  },
  {
    number: '3.',
    title: 'Business English',
    description:
      'Strengthen your professional communication skills and learn to use English effectively in workplace situations, from professional conversations to meetings, presentations and written correspondence.',
  },
  {
    number: '4.',
    title: 'English for Specific Purposes (ESP)',
    description:
      'Explore English tailored to your academic or professional field, with lessons focusing on specialised vocabulary, relevant language skills and practical communication needs.',
  },
  {
    number: '5.',
    title: 'Canadian Citizenship Preparation',
    description:
      'Prepare for the written Canadian citizenship test and develop the English communication skills needed for the citizenship interview. Lessons include practice questions, Canadian citizenship vocabulary, guided speaking activities and exercises to build confidence when answering questions.',
  },
];

export const CANADA_HIGHLIGHTS: string[] = [
  'Online lessons accessible across Canada.',
  'Flexible scheduling to accommodate Canadian time zones.',
  'One-to-one lessons via Google Meet.',
  'Direct booking through WhatsApp.',
];

export const WHATSAPP_TESTIMONIALS: WhatsAppTestimonial[] = [
  {
    id: 'school-95',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_1.15.56_AM_9a8fc5a6.jpeg',
    alt: 'Parent WhatsApp message celebrating a 95% school English score and continuing lessons in the coming years',
    tag: 'School English Result',
    translation:
      '“Scored 95% in English at school — so in the coming years as well, she will stay with you.”',
    blurRegions: [
      {
        positionClass: 'top-0 left-[1%] w-[45%] h-[31%]',
        variant: 'canvas',
        rounded: 'rounded-lg',
      },
      {
        positionClass: 'top-[33%] left-[2.5%] w-[17%] h-[23%]',
        variant: 'bubble-grey',
        rounded: 'rounded-md',
      },
      {
        positionClass: 'top-[69%] left-[70.5%] w-[15.5%] h-[14%]',
        variant: 'bubble-grey',
        rounded: 'rounded-md',
      },
    ],
  },
  {
    id: 'confidence-summer',
    imageSrc: '/assets/aistudio/16_a9e41b50.jpeg',
    alt: 'Parent WhatsApp message thanking Nour for helping their child feel more confident speaking English',
    tag: 'Speaking Confidence',
    translation:
      '“Thank you for your efforts — he is more confident in English, especially with the summer communication classes.”',
    blurRegions: [
      {
        positionClass: 'top-[5%] left-[53%] w-[15%] h-[12%]',
        variant: 'bubble-grey',
        rounded: 'rounded-md',
      },
      {
        positionClass: 'top-[54.5%] left-[18%] w-[15.5%] h-[12%]',
        variant: 'bubble-green',
        rounded: 'rounded-md',
      },
    ],
  },
  {
    id: 'warm-appreciation',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_12.51.20_AM_15412203.jpeg',
    alt: 'Parent message appreciating Nour for her care, effort, and dedication to students',
    tag: 'Parent Appreciation',
    translation:
      '“We truly appreciate all the effort and care you put into your work. Thank you for everything you do for the students.”',
    blurRegions: [
      {
        positionClass: 'top-[2%] left-[1%] w-[9.5%] h-[22%]',
        variant: 'canvas',
        rounded: 'rounded-full',
      },
      {
        positionClass: 'top-[4.5%] left-[12.5%] w-[31%] h-[12%]',
        variant: 'bubble-grey',
        rounded: 'rounded-md',
      },
    ],
  },
  {
    id: 'loved-first-session',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_1.16.48_AM_d09b042b.jpeg',
    alt: 'Parent message sharing that their child loved the English session',
    tag: 'First Lesson Feedback',
    translation:
      '“Yes, he loved the session so much! Thank you very much Nour, I am very happy.”',
    blurRegions: [
      {
        positionClass: 'top-0 left-[1%] w-[41%] h-[13%]',
        variant: 'canvas',
        rounded: 'rounded-lg',
      },
      {
        positionClass: 'top-[38%] left-[26%] w-[73%] h-[31%]',
        variant: 'canvas',
        rounded: 'rounded-lg',
      },
    ],
  },
  {
    id: 'real-improvement',
    imageSrc: '/assets/aistudio/123_1b4c0f37.jpeg',
    alt: 'Parent WhatsApp message thanking Nour because their child truly improved',
    tag: 'Visible Progress',
    translation: '“I want to thank you because he has truly improved.”',
    blurRegions: [
      {
        positionClass: 'top-0 left-[4%] w-[8%] h-[19%]',
        variant: 'canvas',
        rounded: 'rounded-full',
      },
    ],
  },
  {
    id: 'shared-with-friends',
    imageSrc: '/assets/aistudio/15_bacf573e.jpeg',
    alt: 'Parent WhatsApp message sharing Nour contact details with friends looking for an English tutor',
    tag: 'Word-of-Mouth Recommendation',
    translation:
      '“Thank you Nour — I shared your contact with my friends who are all looking for an English teacher.”',
    blurRegions: [
      {
        positionClass: 'top-[87%] left-[4%] w-[6%] h-[13%]',
        variant: 'canvas',
        rounded: 'rounded-full',
      },
    ],
  },
  {
    id: 'family-referral',
    imageSrc: '/assets/aistudio/14_ad51d10a.jpeg',
    alt: 'Parent WhatsApp message reaching out after being referred for English lessons',
    tag: 'Parent Referral',
    translation:
      '“Hello Nour, I hope you are well — friends referred me to you for English lessons.”',
    blurRegions: [
      {
        positionClass: 'top-0 left-[32%] w-[34%] h-[16%]',
        variant: 'canvas',
        rounded: 'rounded-md',
      },
      {
        positionClass: 'top-[41%] left-[1%] w-[29.5%] h-[24%]',
        variant: 'bubble-grey',
        rounded: 'rounded-md',
      },
    ],
  },
];

export const SUCCESS_STORY = {
  title: "Jihad's Success Story 🇨🇦",
  lead: 'After five months of dedicated preparation for his written and oral Canadian citizenship tests, my student Jihad successfully passed both and received his Canadian citizenship certificate.',
  closing: 'A milestone worth celebrating!',
  photos: [
    {
      id: 'ceremony-certificate',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_2.16.37_AM_567a7262.jpeg',
      alt: 'Jihad holding his Canadian citizenship certificate in front of provincial and national flags',
    },
    {
      id: 'ceremony-coat-of-arms',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_2.16.36_AM_2979a06a.jpeg',
      alt: 'Jihad seated between two Canadian flags beneath the Canadian Coat of Arms at his citizenship ceremony',
    },
  ],
};
