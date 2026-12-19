export type Language = 'en' | 'fr' | 'ar';

export interface LocalizedTopic {
  number: string;
  title: string;
  description: string;
}

export interface SiteTranslation {
  metaTitle: string;
  nav: {
    about: string;
    lessons: string;
    testimonials: string;
    whyNourish: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    titleTop: string;
    titleHighlight: string;
    description: string;
    cta: string;
    stats: { value: string; label: string }[];
  };
  about: {
    heading: string;
    paragraphs: string[];
    portraitAlt: string;
    portraitFallbackRole: string;
  };
  lessons: {
    heading: string;
    tabs: {
      all: string;
      young: string;
      adult: string;
    };
    youngHeading: string;
    youngTopics: LocalizedTopic[];
    adultHeading: string;
    adultTopics: LocalizedTopic[];
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    prevLabel: string;
    nextLabel: string;
  };
  successStory: {
    title: string;
    lead: string;
    closing: string;
    prevLabel: string;
    nextLabel: string;
    photoAlts: Record<string, string>;
    photoCaptions: Record<string, string>;
  };
  whyNourish: {
    heading: string;
    paragraphs: string[];
    canadaHeading: string;
    canadaPoints: string[];
  };
  contact: {
    cta: string;
    whatsappLabel: string;
    emailLabel: string;
  };
  footer: {
    rights: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteTranslation> = {
  en: {
    metaTitle: 'Nourish Your English | Helping You Find Your English Voice',
    nav: {
      about: 'About',
      lessons: 'Our lessons',
      testimonials: 'Testimonials',
      whyNourish: 'Why Nourish',
      contact: 'Contact',
      cta: 'Get in touch',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      titleTop: 'Nourish Your English',
      titleHighlight: 'Helping You Find Your English Voice',
      description:
        'One-to-one English lessons designed to help learners build strong foundations, express themselves with confidence, and grow at their own pace.',
      cta: 'Book Your Free Trial Session Now',
      stats: [
        { value: '5+ years', label: 'of teaching experience' },
        { value: '3000+', label: 'teaching hours' },
        { value: '200+', label: 'students' },
      ],
    },
    about: {
      heading: 'About Nourish Your English',
      paragraphs: [
        "Nourish Your English is an online tutoring service founded by Nour, an English language tutor holding a Master's degree in English Language, Literature and Civilisation, with over five years of teaching experience.",
        "Having worked with learners of different ages, nationalities, and English proficiency levels, Nour brings a personalised approach to every lesson, taking into account each learner's individual needs, interests and goals.",
        'At Nourish Your English, learning goes beyond memorising grammar rules. It is about developing the skills to understand, communicate and express ideas in real-life and academic contexts.',
      ],
      portraitAlt: 'Nour, founder and online English tutor at Nourish Your English',
      portraitFallbackRole: 'Founder & English Tutor',
    },
    lessons: {
      heading: 'One-to-One Online Lessons for Young and Adult Learners',
      tabs: {
        all: 'All Learners',
        young: 'Young Learners',
        adult: 'Adult Learners',
      },
      youngHeading: 'For Young Learners',
      youngTopics: [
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
      ],
      adultHeading: 'For Adult Learners',
      adultTopics: [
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
      ],
    },
    testimonials: {
      eyebrow: 'Feedback from families',
      heading: "Parents' Testimonials",
      subtitle:
        'Real WhatsApp messages shared by parents whose children learn with Nourish Your English.',
      prevLabel: 'Previous testimonial',
      nextLabel: 'Next testimonial',
    },
    successStory: {
      title: "Jihad's Success Story 🇨🇦",
      lead: 'After five months of dedicated preparation for his written and oral Canadian citizenship tests, my student Jihad successfully passed both and received his Canadian citizenship certificate.',
      closing: 'A milestone worth celebrating!',
      prevLabel: 'Previous photo',
      nextLabel: 'Next photo',
      photoAlts: {
        'ceremony-certificate':
          'Jihad holding his Canadian citizenship certificate in front of provincial and national flags',
        'ceremony-coat-of-arms':
          'Jihad seated between two Canadian flags beneath the Canadian Coat of Arms at his citizenship ceremony',
      },
      photoCaptions: {
        'ceremony-certificate': 'Canadian Citizenship Certificate · Milestone Day',
        'ceremony-coat-of-arms': 'Canadian Citizenship Ceremony · Coat of Arms',
      },
    },
    whyNourish: {
      heading: 'Why Nourish Your English?',
      paragraphs: [
        'At Nourish Your English, we believe that every learner has a voice worth discovering. Learning a language is a journey that requires patience, encouragement and the right guidance.',
        "Through personalised lessons and a supportive learning environment, we nurture each learner's abilities and help them develop the confidence to express themselves in English.",
      ],
      canadaHeading: 'Learn Your Way, From Anywhere in Canada',
      canadaPoints: [
        'Online lessons accessible across Canada.',
        'Flexible scheduling to accommodate Canadian time zones.',
        'One-to-one lessons via Google Meet.',
        'Direct booking through WhatsApp.',
      ],
    },
    contact: {
      cta: 'Book Your Free Trial Session Now',
      whatsappLabel: 'WhatsApp:',
      emailLabel: 'Email:',
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },
  fr: {
    metaTitle: 'Nourish Your English | Trouvez votre voix en anglais',
    nav: {
      about: 'À propos',
      lessons: 'Nos cours',
      testimonials: 'Témoignages',
      whyNourish: 'Pourquoi nous',
      contact: 'Contact',
      cta: 'Nous contacter',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      titleTop: 'Nourish Your English',
      titleHighlight: 'Vous aider à trouver votre voix en anglais',
      description:
        "Des cours d'anglais individuels conçus pour aider chaque apprenant à bâtir des bases solides, à s'exprimer avec confiance et à progresser à son propre rythme.",
      cta: 'Réservez votre séance d’essai gratuite',
      stats: [
        { value: '5+ ans', label: "d'expérience d'enseignement" },
        { value: '3000+', label: "heures d'enseignement" },
        { value: '200+', label: 'élèves accompagnés' },
      ],
    },
    about: {
      heading: 'À propos de Nourish Your English',
      paragraphs: [
        "Nourish Your English est un service de tutorat en ligne fondé par Nour, professeure d'anglais titulaire d'un Master en langue, littérature et civilisation anglaises, avec plus de cinq ans d'expérience dans l'enseignement.",
        "Ayant accompagné des apprenants de différents âges, nationalités et niveaux d'anglais, Nour adopte une approche personnalisée pour chaque cours, en tenant compte des besoins, des intérêts et des objectifs de chacun.",
        "Chez Nourish Your English, l'apprentissage va bien au-delà de la mémorisation des règles de grammaire. Il s'agit de développer les compétences nécessaires pour comprendre, communiquer et exprimer ses idées dans des contextes quotidiens et académiques.",
      ],
      portraitAlt: "Nour, fondatrice et professeure d'anglais en ligne chez Nourish Your English",
      portraitFallbackRole: "Fondatrice et professeure d'anglais",
    },
    lessons: {
      heading: 'Cours individuels en ligne pour jeunes et adultes',
      tabs: {
        all: 'Tous les profils',
        young: 'Jeunes apprenants',
        adult: 'Apprenants adultes',
      },
      youngHeading: 'Pour les jeunes apprenants',
      youngTopics: [
        {
          number: '1.',
          title: 'Développement de l’anglais général',
          description:
            "Des cours alignés sur le CECRL et adaptés à l'âge, au niveau et aux besoins de chaque enfant, couvrant le vocabulaire, la grammaire, la lecture, l'écoute et l'écriture.",
        },
        {
          number: '2.',
          title: 'Expression orale et communication',
          description:
            "Des activités interactives, conversations guidées, histoires et jeux de rôle pour aider les enfants à s'exprimer, prendre confiance et communiquer naturellement en anglais.",
        },
        {
          number: '3.',
          title: 'Soutien scolaire en anglais',
          description:
            "Un accompagnement complémentaire pour renforcer les acquis de l'école, consolider les compétences linguistiques et approfondir la compréhension de l'anglais.",
        },
      ],
      adultHeading: 'Pour les apprenants adultes',
      adultTopics: [
        {
          number: '1.',
          title: 'Anglais général',
          description:
            'Améliorez votre maîtrise globale de l’anglais grâce à des cours personnalisés couvrant la grammaire, le vocabulaire, l’oral, l’écoute, la lecture et l’écriture selon votre niveau et vos besoins.',
        },
        {
          number: '2.',
          title: 'Anglais de communication',
          description:
            'Gagnez en aisance pour exprimer vos idées, participer à des conversations et gérer les échanges du quotidien grâce à des discussions guidées et des exercices pratiques à l’oral.',
        },
        {
          number: '3.',
          title: 'Anglais des affaires',
          description:
            'Renforcez votre communication professionnelle et apprenez à utiliser l’anglais efficacement au travail : échanges professionnels, réunions, présentations et correspondance écrite.',
        },
        {
          number: '4.',
          title: 'Anglais sur objectifs spécifiques (ESP)',
          description:
            'Un programme adapté à votre domaine académique ou professionnel, axé sur le vocabulaire spécialisé, les compétences ciblées et vos besoins concrets de communication.',
        },
        {
          number: '5.',
          title: 'Préparation à la citoyenneté canadienne',
          description:
            'Préparez l’examen écrit de citoyenneté canadienne et développez l’aisance orale nécessaire pour l’entretien de citoyenneté : questions d’entraînement, vocabulaire civique canadien, expression orale guidée et exercices de mise en confiance.',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Retours des familles',
      heading: 'Témoignages de parents',
      subtitle:
        'Vrais messages WhatsApp partagés par des parents dont les enfants apprennent avec Nourish Your English.',
      prevLabel: 'Témoignage précédent',
      nextLabel: 'Témoignage suivant',
    },
    successStory: {
      title: 'La réussite de Jihad 🇨🇦',
      lead: 'Après cinq mois de préparation rigoureuse pour ses examens écrit et oral de citoyenneté canadienne, mon élève Jihad a réussi les deux épreuves avec succès et a reçu son certificat de citoyenneté canadienne.',
      closing: 'Une étape importante qui mérite d’être célébrée !',
      prevLabel: 'Photo précédente',
      nextLabel: 'Photo suivante',
      photoAlts: {
        'ceremony-certificate':
          'Jihad tenant son certificat de citoyenneté canadienne devant les drapeaux provinciaux et nationaux',
        'ceremony-coat-of-arms':
          'Jihad assis entre deux drapeaux canadiens devant les armoiries du Canada lors de sa cérémonie de citoyenneté',
      },
      photoCaptions: {
        'ceremony-certificate': 'Certificat de citoyenneté canadienne · Jour de réussite',
        'ceremony-coat-of-arms': 'Cérémonie de citoyenneté canadienne · Armoiries du Canada',
      },
    },
    whyNourish: {
      heading: 'Pourquoi Nourish Your English ?',
      paragraphs: [
        'Chez Nourish Your English, nous croyons que chaque apprenant possède une voix qui mérite d’être découverte. Apprendre une langue est un parcours qui demande de la patience, des encouragements et un accompagnement adapté.',
        'Grâce à des cours personnalisés et à un environnement bienveillant, nous cultivons les capacités de chaque apprenant et l’aidons à développer la confiance nécessaire pour s’exprimer en anglais.',
      ],
      canadaHeading: 'Apprenez à votre manière, partout au Canada',
      canadaPoints: [
        'Cours en ligne accessibles partout au Canada.',
        'Horaires flexibles adaptés aux fuseaux horaires canadiens.',
        'Séances individuelles via Google Meet.',
        'Réservation directe via WhatsApp.',
      ],
    },
    contact: {
      cta: 'Réservez votre séance d’essai gratuite',
      whatsappLabel: 'WhatsApp :',
      emailLabel: 'E-mail :',
    },
    footer: {
      rights: 'Tous droits réservés.',
    },
  },
  ar: {
    metaTitle: 'Nourish Your English | نساعدك على إيجاد صوتك باللغة الإنجليزية',
    nav: {
      about: 'من نحن',
      lessons: 'الدروس',
      testimonials: 'آراء الأولياء',
      whyNourish: 'لماذا نحن',
      contact: 'تواصل معنا',
      cta: 'احجز الآن',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
    },
    hero: {
      titleTop: 'Nourish Your English',
      titleHighlight: 'نساعدك على التعبير بثقة باللغة الإنجليزية',
      description:
        'دروس لغة إنجليزية فردية عبر الإنترنت، مصمّمة لمساعدة المتعلّمين على بناء أسس متينة، والتعبير عن أنفسهم بثقة، والتقدّم بالوتيرة التي تناسبهم.',
      cta: 'احجز حصتك التجريبية المجانية الآن',
      stats: [
        { value: '+5 سنوات', label: 'من الخبرة التعليمية' },
        { value: '+3000', label: 'ساعة تدريس' },
        { value: '+200', label: 'طالب وطالبة' },
      ],
    },
    about: {
      heading: 'عن Nourish Your English',
      paragraphs: [
        'Nourish Your English هي منصة تعليمية متخصّصة في تدريس اللغة الإنجليزية عن بُعد، أسّستها الأستاذة نور، الحاصلة على شهادة الماجستير في اللغة الإنجليزية وآدابها وحضارتها، بخبرة تمتد لأكثر من خمس سنوات في التدريس.',
        'من خلال عملها مع متعلّمين من مختلف الأعمار والجنسيات والمستويات، تقدّم نور أسلوباً تعليمياً مخصّصاً في كل حصة، يراعي احتياجات كل متعلّم واهتماماته وأهدافه الخاصة.',
        'في Nourish Your English، يتجاوز التعلّم مجرّد حفظ القواعد النحوية، ليركّز على تنمية مهارات الفهم والتواصل والتعبير عن الأفكار بطلاقة في المواقف الحياتية والأكاديمية.',
      ],
      portraitAlt: 'نور، مؤسِّسة ومدرّسة اللغة الإنجليزية في Nourish Your English',
      portraitFallbackRole: 'مؤسِّسة ومدرّسة لغة إنجليزية',
    },
    lessons: {
      heading: 'دروس فردية عبر الإنترنت للصغار والكبار',
      tabs: {
        all: 'جميع البرامج',
        young: 'المتعلّمون الصغار',
        adult: 'المتعلّمون الكبار',
      },
      youngHeading: 'للمتعلّمين الصغار',
      youngTopics: [
        {
          number: '1.',
          title: 'تطوير اللغة الإنجليزية العامة',
          description:
            'دروس متوافقة مع الإطار الأوروبي المرجعي (CEFR)، مصمّمة وفق عمر كل طفل ومستواه واحتياجاته، وتشمل المفردات والقواعد والقراءة والاستماع والكتابة.',
        },
        {
          number: '2.',
          title: 'المحادثة ومهارات التواصل',
          description:
            'أنشطة تفاعلية، محادثات موجّهة، سرد قصص ولعب أدوار لمساعدة الأطفال على التعبير عن أنفسهم وبناء الثقة والتحدّث بالإنجليزية بطبيعية.',
        },
        {
          number: '3.',
          title: 'الدعم المدرسي في اللغة الإنجليزية',
          description:
            'مرافقة إضافية لتعزيز التعلّم الصفي، وتثبيت المهارات اللغوية، وتقوية فهم الطفل للغة الإنجليزية في المدرسة.',
        },
      ],
      adultHeading: 'للمتعلّمين الكبار',
      adultTopics: [
        {
          number: '1.',
          title: 'اللغة الإنجليزية العامة',
          description:
            'حسّن مستواك العام في اللغة الإنجليزية عبر دروس مخصّصة تشمل القواعد والمفردات والمحادثة والاستماع والقراءة والكتابة وفق مستواك وأهدافك.',
        },
        {
          number: '2.',
          title: 'الإنجليزية للتواصل اليومي',
          description:
            'نمِّ ثقتك في طرح أفكارك والمشاركة في الحوارات وإدارة المواقف اليومية من خلال نقاشات موجّهة وأنشطة محادثة عملية.',
        },
        {
          number: '3.',
          title: 'إنجليزية الأعمال',
          description:
            'عزّز مهارات التواصل المهني وتعلّم استخدام الإنجليزية بفاعلية في بيئة العمل، من الحوارات المهنية إلى الاجتماعات والعروض التقديمية والمراسلات المكتوبة.',
        },
        {
          number: '4.',
          title: 'الإنجليزية للأغراض الخاصة (ESP)',
          description:
            'استكشف دروساً مصمّمة لمجالك الأكاديمي أو المهني، مع التركيز على المصطلحات المتخصّصة والمهارات اللغوية المرتبطة بعملك.',
        },
        {
          number: '5.',
          title: 'التحضير لاختبار الجنسية الكندية',
          description:
            'استعدّ للاختبار الكتابي للجنسية الكندية وطوّر مهارات التواصل بالإنجليزية اللازمة لمقابلة الجنسية. تشمل الدروس أسئلة تدريبية، ومفردات المواطنة الكندية، وأنشطة محادثة موجّهة لبناء الثقة عند الإجابة.',
        },
      ],
    },
    testimonials: {
      eyebrow: 'آراء العائلات',
      heading: 'آراء أولياء الأمور',
      subtitle:
        'رسائل واتساب حقيقية شاركها أولياء الأمور الذين يتعلّم أبناؤهم مع Nourish Your English.',
      prevLabel: 'الرسالة السابقة',
      nextLabel: 'الرسالة التالية',
    },
    successStory: {
      title: 'قصة نجاح جهاد 🇨🇦',
      lead: 'بعد خمسة أشهر من التحضير المتواصل لاختباري الجنسية الكندية الكتابي والشفهي، نجح طالبي جهاد في اجتيازهما معاً وحصل على شهادة الجنسية الكندية.',
      closing: 'إنجاز يستحق الاحتفاء!',
      prevLabel: 'الصورة السابقة',
      nextLabel: 'الصورة التالية',
      photoAlts: {
        'ceremony-certificate':
          'جهاد حاملاً شهادة الجنسية الكندية أمام أعلام المقاطعات الكندية والعلم الوطني',
        'ceremony-coat-of-arms':
          'جهاد جالساً بين علمي كندا أمام شعار كندا الوطني خلال حفل الحصول على الجنسية',
      },
      photoCaptions: {
        'ceremony-certificate': 'شهادة الجنسية الكندية · لحظة التتويج',
        'ceremony-coat-of-arms': 'حفل الجنسية الكندية · أمام الشعار الوطني',
      },
    },
    whyNourish: {
      heading: 'لماذا Nourish Your English؟',
      paragraphs: [
        'في Nourish Your English، نؤمن بأن لكل متعلّم صوتاً يستحق أن يُكتشف. وتعلّم اللغة رحلة تتطلّب الصبر والتشجيع والتوجيه الصحيح.',
        'من خلال دروس مخصّصة وبيئة تعليمية داعمة، نرعى قدرات كل متعلّم ونساعده على بناء الثقة للتعبير عن نفسه باللغة الإنجليزية.',
      ],
      canadaHeading: 'تعلّم بطريقتك، من أي مكان في كندا',
      canadaPoints: [
        'دروس عبر الإنترنت متاحة في جميع أنحاء كندا.',
        'مواعيد مرنة تتناسب مع المناطق الزمنية الكندية.',
        'حصص فردية مباشرة عبر Google Meet.',
        'حجز مباشر عبر واتساب.',
      ],
    },
    contact: {
      cta: 'احجز حصتك التجريبية المجانية الآن',
      whatsappLabel: 'واتساب:',
      emailLabel: 'البريد الإلكتروني:',
    },
    footer: {
      rights: 'جميع الحقوق محفوظة.',
    },
  },
};
