/* ==========================================================================
   Contenus modifiables du portfolio
   - cases  : les études de cas (« dossiers ») qui s'ouvrent au clic sur un billet
   - quotes : les recommandations (la section « Ils en parlent » s'affiche dès qu'il y en a une)
   - en     : la traduction anglaise des textes de la page (le français est dans index.html)
   ========================================================================== */
window.CJ = {

  /* ---------- Études de cas ----------
     Pour ajouter des photos à un dossier, ajoute une ligne dans sa « gallery » :
     { src: 'assets/img/nom-du-fichier.jpg', w: largeur, h: hauteur, alt: { fr: 'Description', en: 'Description' } }
  */
  cases: [
    {
      id: 'gala',
      image: 'assets/img/gala-astonfly-2025.jpg', w: 1179, h: 775, pos: '40% 15%',
      video: 'https://www.instagram.com/reel/DLF1urQtIv7/',
      fr: {
        cat: 'Événement · Projet phare',
        title: 'Gala annuel Astonfly',
        summary: 'Le grand rendez-vous annuel de l’école, avec 300 participants. J’organise actuellement l’édition de juin 2027.',
        context: 'Pendant mon stage chez Clair Group, j’ai commencé à préparer le gala 2025 d’Astonfly, le temps fort de l’année pour l’école ; mon stage s’est terminé avant le jour J. Aujourd’hui, en alternance chez Astonfly, j’organise l’édition de juin 2027, du choix du lieu jusqu’à la gestion des inscriptions.',
        contribution: [
          'Gala 2025, en stage : aide au choix du lieu, de la date et du programme',
          'Gala de juin 2027, en alternance : organisation en cours, du choix du lieu à la gestion des inscriptions'
        ],
        facts: [['Cadre', 'Stage chez Clair Group, puis alternance chez Astonfly'], ['Participants', '300'], ['En préparation', 'Édition de juin 2027'], ['Photo et vidéo', 'Édition 2025']],
        alt: 'Saxophoniste sur scène au gala Astonfly 2025'
      },
      en: {
        cat: 'Event · Featured project',
        title: 'Astonfly annual gala',
        summary: 'The school’s big annual event, with 300 guests. I’m currently organising the June 2027 edition.',
        context: 'During my internship at Clair Group, I started preparing Astonfly’s 2025 gala, the highlight of the school year; my internship ended before the big night. Now, on my work-study contract at Astonfly, I’m organising the June 2027 edition, from choosing the venue to managing registrations.',
        contribution: [
          '2025 gala, as an intern: helping choose the venue, date and programme',
          'June 2027 gala, on my work-study contract: organising it now, from choosing the venue to managing registrations'
        ],
        facts: [['Setting', 'Internship at Clair Group, then work-study at Astonfly'], ['Guests', '300'], ['In preparation', 'June 2027 edition'], ['Photo and video', '2025 edition']],
        alt: 'Saxophonist on stage at the 2025 Astonfly gala'
      }
    },
    {
      id: 'remise-des-ailes',
      image: 'assets/img/remise-ailes-diplomes.jpg', w: 1600, h: 1066, pos: '50% 25%',
      video: 'https://www.instagram.com/reel/DalE_XSjorS/',
      gallery: [
        { src: 'assets/img/remise-des-ailes.jpg', w: 1179, h: 613,
          alt: { fr: 'Les élèves pilotes d’Astonfly réunis dans le hangar lors de la cérémonie', en: 'Astonfly student pilots gathered in the hangar for the ceremony' } }
      ],
      fr: {
        cat: 'Événement · Astonfly',
        title: 'Remise des ailes et des diplômes',
        summary: 'Une cérémonie organisée 4 fois par an, où les élèves pilotes reçoivent leurs ailes et leurs diplômes. J’en gère l’organisation de A à Z.',
        context: 'Chaque cérémonie réunit environ 100 participants autour des élèves pilotes. J’en ai déjà organisé deux depuis août 2026, de l’envoi des invitations jusqu’à la coordination du jour J.',
        contribution: [
          'Envoi des invitations et suivi de la liste des invités',
          'Réservation et préparation de la salle',
          'Construction du déroulé de la cérémonie',
          'Coordination des prestataires',
          'Coordination de l’événement le jour J'
        ],
        facts: [['Cadre', 'Alternance chez Astonfly'], ['Participants', 'Environ 100'], ['Fréquence', '4 cérémonies par an'], ['Mon rôle', 'Organisation de A à Z']],
        alt: 'Un plateau d’ailes de pilote dorées prêtes à être remises, devant les élèves pilotes alignés'
      },
      en: {
        cat: 'Event · Astonfly',
        title: 'Wings & graduation ceremony',
        summary: 'A ceremony held four times a year, where student pilots receive their wings and their diplomas. I handle the whole organisation, from A to Z.',
        context: 'Each ceremony brings together around 100 guests around the student pilots. I’ve already organised two since August 2026, from sending the invitations to coordinating the big day.',
        contribution: [
          'Sending invitations and managing the guest list',
          'Booking and preparing the venue',
          'Building the running order',
          'Coordinating suppliers',
          'Coordinating the event on the day'
        ],
        facts: [['Setting', 'Work-study at Astonfly'], ['Guests', 'About 100'], ['Frequency', '4 ceremonies a year'], ['My role', 'Organisation from A to Z']],
        alt: 'A tray of golden pilot wings ready to be presented, with the student pilots lined up behind'
      }
    },
    {
      id: 'rentrees',
      image: 'assets/img/rentree.jpg', w: 1179, h: 685, pos: '50% 40%',
      fr: {
        cat: 'Événement · Astonfly',
        title: 'Rentrées des élèves',
        summary: 'Quatre rentrées par an à préparer : accueil, communication, semaine d’intégration et logistique.',
        context: 'J’accompagne chaque rentrée des élèves pilotes. Celle de septembre, la plus importante, accueille 60 élèves.',
        contribution: [
          'Accueil des nouveaux élèves',
          'Communication autour de la rentrée',
          'Organisation de la semaine d’intégration',
          'Logistique'
        ],
        facts: [['Cadre', 'Alternance chez Astonfly'], ['Fréquence', '4 rentrées par an'], ['Septembre', '60 élèves']],
        alt: 'Les nouveaux élèves pilotes en salle de cours pendant la présentation de rentrée'
      },
      en: {
        cat: 'Event · Astonfly',
        title: 'Student intakes',
        summary: 'Four intakes a year to prepare: welcome, communications, induction week and logistics.',
        context: 'I support every intake of student pilots. The September intake, the biggest, welcomes 60 students.',
        contribution: [
          'Welcoming new students',
          'Intake communications',
          'Organising induction week',
          'Logistics'
        ],
        facts: [['Setting', 'Work-study at Astonfly'], ['Frequency', '4 intakes a year'], ['September', '60 students']],
        alt: 'New student pilots in a classroom during the intake presentation'
      }
    },
    {
      id: 'vie-etudiante',
      image: 'assets/img/vie-etudiante-halloween.jpg', w: 1600, h: 830, pos: '50% 30%',
      fr: {
        cat: 'Événement · Astonfly',
        title: 'Vie étudiante',
        summary: 'Afterworks et masterclasses : les rendez-vous qui font vivre la communauté des élèves.',
        context: 'J’organise les événements de la vie étudiante et j’améliore leur déroulement au fil des éditions.',
        contribution: [
          'Organisation des afterworks',
          'Organisation des masterclasses',
          'Amélioration du déroulement au fil des éditions'
        ],
        facts: [['Cadre', 'Alternance chez Astonfly'], ['Formats', 'Afterworks, masterclasses']],
        alt: 'Quatre participants déguisés lors de la soirée Halloween de l’école'
      },
      en: {
        cat: 'Event · Astonfly',
        title: 'Student life',
        summary: 'Afterworks and masterclasses: the events that keep the student community alive.',
        context: 'I organise student-life events and improve them edition after edition.',
        contribution: [
          'Organising afterworks',
          'Organising masterclasses',
          'Improving each edition'
        ],
        facts: [['Setting', 'Work-study at Astonfly'], ['Formats', 'Afterworks, masterclasses']],
        alt: 'Four people in costume at the school’s Halloween party'
      }
    },
    {
      id: 'astonjob',
      app: true,
      fr: {
        cat: 'Digital & UX · Astonfly',
        title: 'Refonte Astonjob',
        summary: 'Je pilote la refonte d’Astonjob, la plateforme carrière dédiée aux pilotes et aux Alumni d’Astonfly, et j’en assure la gestion au quotidien.',
        context: 'Astonjob est la plateforme carrière des pilotes et des Alumni d’Astonfly. Elle n’avait pas évolué depuis 2 à 3 ans : j’ai demandé sa refonte et expliqué nos besoins à l’équipe d’AlumnForce, notre prestataire. L’objectif : un site relié à celui d’Astonfly, plus simple pour les élèves et plus dynamique. En parallèle, j’en assure la gestion quotidienne.',
        contribution: [
          'Refonte lancée à mon initiative',
          'Besoins cadrés avec AlumnForce, le prestataire',
          'Réflexion sur l’expérience utilisateur',
          'Mise à jour des contenus',
          'Suivi et gestion quotidienne de la plateforme'
        ],
        facts: [['Cadre', 'Alternance chez Astonfly'], ['Utilisateurs', 'Pilotes et Alumni d’Astonfly'], ['Prestataire', 'AlumnForce'], ['Type', 'Projet digital & UX']]
      },
      en: {
        cat: 'Digital & UX · Astonfly',
        title: 'Astonjob redesign',
        summary: 'I’m leading the redesign of Astonjob, the careers platform for Astonfly pilots and alumni, and I manage it day to day.',
        context: 'Astonjob is the careers platform for Astonfly pilots and alumni. It hadn’t changed for two to three years, so I asked for a redesign and explained our needs to the team at AlumnForce, our provider. The goal: a site that connects with Astonfly’s own website, is simpler for students and feels more dynamic. Alongside this, I handle its day-to-day management.',
        contribution: [
          'Initiating the redesign',
          'Defining our needs with AlumnForce, the provider',
          'User-experience thinking',
          'Content updates',
          'Day-to-day platform management'
        ],
        facts: [['Setting', 'Work-study at Astonfly'], ['Users', 'Astonfly pilots and alumni'], ['Provider', 'AlumnForce'], ['Type', 'Digital & UX project']]
      }
    },

    /* ---------- Projets d'école (EFAP) : section « À l'école » ----------
       group: 'school' les numérote à part (« Projet d'école N°01 »).
       fit: 'poster' affiche l'image entière, posée sur le fond, au lieu de la rogner. */
    {
      id: 'be-nuts',
      group: 'school',
      image: 'assets/img/ecole-be-nuts.jpg', w: 700, h: 990, fit: 'poster',
      video: 'https://youtu.be/rs_axSPut1k',
      fr: {
        cat: 'Marketing & brand content · EFAP',
        title: 'Mail d’invitation vidéo pour Be Nuts',
        summary: 'Le brief : imaginer un mail d’invitation pour la marque Be Nuts. Plutôt qu’un mail classique, j’ai proposé une version plus visuelle et plus originale, sous forme de vidéo.',
        context: 'J’ai porté la vidéo de A à Z : c’est moi que l’on voit à l’écran, et j’en ai assuré toute la production. Le concept, inspiré de l’escape game, transforme une simple invitation en expérience.',
        contribution: [
          'Écriture du scénario',
          'Création de l’affiche d’invitation « Le casse du siècle »',
          'Tournage et montage de la vidéo',
          'Un concept immersif inspiré de l’escape game'
        ],
        facts: [['Cadre', 'Projet d’école · EFAP Paris'], ['Marque', 'Be Nuts'], ['Format', 'Mail d’invitation en vidéo et affiche'], ['Mon rôle', 'De A à Z, jusqu’à l’écran']],
        alt: 'Affiche d’invitation « Le casse du siècle » pour l’anniversaire de Be Nuts'
      },
      en: {
        cat: 'Marketing & brand content · EFAP',
        title: 'Video invitation email for Be Nuts',
        summary: 'The brief: imagine an invitation email for the Be Nuts brand. Rather than a classic email, I proposed a more visual and original version, in the form of a video.',
        context: 'I carried the video from A to Z: I’m the one on screen, and I handled the whole production. The concept, inspired by escape games, turns a simple invitation into an experience.',
        contribution: [
          'Writing the script',
          'Designing the “Le casse du siècle” (heist of the century) invitation poster',
          'Shooting and editing the video',
          'An immersive concept inspired by escape games'
        ],
        facts: [['Setting', 'School project · EFAP Paris'], ['Brand', 'Be Nuts'], ['Format', 'Video invitation email and poster'], ['My role', 'From A to Z, on screen too']],
        alt: '“Le casse du siècle” invitation poster for the Be Nuts anniversary'
      }
    },
    {
      id: 'prime-video',
      group: 'school',
      image: 'assets/img/ecole-prime-video-figma.jpg', w: 1800, h: 1015, fit: 'poster',
      galleryFit: 'natural',
      galleryTitle: { fr: 'La démarche, en 3 étapes', en: 'The process, in 3 steps' },
      gallery: [
        { src: 'assets/img/ecole-prime-video-wireframes.jpg', w: 1800, h: 1007,
          cap: { fr: 'Étape 1 · Wireframes papier', en: 'Step 1 · Paper wireframes' },
          alt: { fr: 'Wireframes papier de la page Escort Boys', en: 'Paper wireframes of the Escort Boys page' } },
        { src: 'assets/img/ecole-prime-video-actuelle.jpg', w: 1210, h: 1042,
          cap: { fr: 'Étape 2 · La page actuelle sur Prime Video', en: 'Step 2 · The current page on Prime Video' },
          alt: { fr: 'Captures de la page Escort Boys actuelle sur Amazon Prime Video', en: 'Screenshots of the current Escort Boys page on Amazon Prime Video' } },
        { src: 'assets/img/ecole-prime-video-figma.jpg', w: 1800, h: 1015,
          cap: { fr: 'Étape 3 · Maquette d’amélioration sur Figma', en: 'Step 3 · Improved mock-up in Figma' },
          alt: { fr: 'Maquette d’amélioration UI/UX réalisée sur Figma', en: 'Improved UI/UX mock-up made in Figma' } }
      ],
      fr: {
        cat: 'UI/UX · EFAP',
        title: 'Refonte de la page « Escort Boys » sur Prime Video',
        summary: 'Audit et refonte UI/UX de la page de la série « Escort Boys » sur Amazon Prime Video, en trois étapes : wireframes papier, analyse de la version actuelle, puis maquette d’amélioration sur Figma.',
        context: 'J’ai d’abord repéré les points de friction de l’interface existante, puis posé mes idées d’amélioration à la main, avant de les détailler sur Figma avec une navigation et une hiérarchie visuelle repensées.',
        contribution: [
          'Identification des points de friction de l’interface existante',
          'Idées d’amélioration posées à la main en wireframes',
          'Maquette détaillée sur Figma, avec une navigation et une hiérarchie visuelle repensées'
        ],
        facts: [['Cadre', 'Projet d’école · EFAP Paris'], ['Discipline', 'UI/UX'], ['Étapes', 'Wireframes, analyse, maquette'], ['Outil', 'Figma']],
        alt: 'Maquette d’amélioration de la page Escort Boys réalisée sur Figma, à côté de la page actuelle'
      },
      en: {
        cat: 'UI/UX · EFAP',
        title: 'Redesigning the “Escort Boys” page on Prime Video',
        summary: 'A UI/UX audit and redesign of the “Escort Boys” series page on Amazon Prime Video, in three steps: paper wireframes, an analysis of the current version, then an improved mock-up in Figma.',
        context: 'I first spotted the friction points in the existing interface, then sketched my improvement ideas by hand, before detailing them in Figma with rethought navigation and visual hierarchy.',
        contribution: [
          'Identifying friction points in the existing interface',
          'Sketching improvement ideas by hand as wireframes',
          'A detailed Figma mock-up with rethought navigation and visual hierarchy'
        ],
        facts: [['Setting', 'School project · EFAP Paris'], ['Discipline', 'UI/UX'], ['Steps', 'Wireframes, analysis, mock-up'], ['Tool', 'Figma']],
        alt: 'Improved mock-up of the Escort Boys page made in Figma, next to the current page'
      }
    },
    {
      id: 'cv-video',
      group: 'school',
      reel: true,
      video: 'https://youtu.be/OBAAsRB5wyw',
      fr: {
        cat: 'Motion design · EFAP',
        title: 'CV vidéo en motion design',
        summary: 'Un CV vidéo animé pour présenter mon parcours et mes compétences de façon dynamique et visuelle, en alternative au CV papier.',
        context: 'J’ai mené le projet du script jusqu’au montage final, en passant par la conception graphique des animations.',
        contribution: [
          'Écriture du script',
          'Conception graphique des animations',
          'Montage sur logiciel de motion design'
        ],
        facts: [['Cadre', 'Projet d’école · EFAP Paris'], ['Discipline', 'Motion design'], ['Format', 'CV vidéo animé']]
      },
      en: {
        cat: 'Motion design · EFAP',
        title: 'Motion-design video CV',
        summary: 'An animated video CV that presents my background and skills in a dynamic, visual way, as an alternative to a paper CV.',
        context: 'I took the project from the script to the final edit, including the graphic design of the animations.',
        contribution: [
          'Writing the script',
          'Designing the animations',
          'Editing in motion-design software'
        ],
        facts: [['Setting', 'School project · EFAP Paris'], ['Discipline', 'Motion design'], ['Format', 'Animated video CV']]
      }
    }
  ],

  /* ---------- Recommandations ----------
     Ajoute une recommandation sur ce modèle (et la section s'affichera toute seule) :
     {
       name: 'Prénom Nom',
       role: { fr: 'Poste, Entreprise', en: 'Job title, Company' },
       text: { fr: 'La citation en français.', en: 'The quote in English.' }
     },
  */
  quotes: [],

  /* ---------- Textes de l'étude de cas ---------- */
  ui: {
    fr: {
      project: 'Le projet', contribution: 'Ma contribution', facts: 'La fiche', gallery: 'En images', caseLabel: 'Dossier',
      schoolLabel: 'Projet d’école', schoolCrumb: 'À l’école',
      video: 'Voir la vidéo sur Instagram', videoYt: 'Voir la vidéo sur YouTube', next: 'Dossier suivant',
      copied: 'Adresse copiée ✓', copyFail: 'Copiez l’adresse : '
    },
    en: {
      project: 'The project', contribution: 'My contribution', facts: 'Key facts', gallery: 'In pictures', caseLabel: 'Case file',
      schoolLabel: 'School project', schoolCrumb: 'At school',
      video: 'Watch the video on Instagram', videoYt: 'Watch the video on YouTube', next: 'Next case file',
      copied: 'Address copied ✓', copyFail: 'Copy the address: '
    }
  },

  /* ---------- Traduction anglaise de la page ---------- */
  en: {
    'meta.title': 'Clara Joly — Communications, events & community management · Portfolio',
    'meta.desc': 'Portfolio of Clara Joly, fourth-year student at EFAP Paris and Community & Event Coordinator at Astonfly. Looking for a work-study placement in marketing and communications until September 2028.',
    'skip': 'Skip to content',
    'issue': 'No. 04 — 2026 Edition',
    'brand.aria': 'Clara Joly, back to top',
    'nav.aria': 'Main navigation',
    'nav.about': 'About',
    'nav.journey': 'Journey',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'lang.aria': 'Version française (French)',
    'theme.aria': 'Backstage mode (dark)',
    'theme.toDark': 'Backstage',
    'theme.toLight': 'Edition',

    'hero.alt': 'Portrait of Clara Joly',
    'hero.kicker': 'Communications · Events · Community management',
    'hero.accroche': 'From Instagram posts to a <em><span class="nowrap">300-guest</span> gala.</em>',
    'hero.cta1': 'See my projects',
    'hero.cta2': 'Download my CV',
    'hero.cta2s': 'My CV',
    'hero.c1t': '4 ceremonies a year',
    'hero.c1': 'I run the student pilots’ wings and graduation ceremony from A to Z.',
    'hero.c2': 'I’m leading the redesign of the careers platform for pilots and alumni.',
    'hero.c3t': 'Work-study wanted',
    'hero.c3': 'From now until September 2028, on a schedule of 3 weeks at work and 1 week at school.',
    'hero.status': 'Available now',
    'hero.intro': 'Fourth-year student at EFAP Paris and <strong>Community &amp; Event Coordinator</strong> at Astonfly, I’m looking for a work-study placement in marketing &amp; communications until September 2028.',

    'mq.1': 'Communications',
    'mq.2': 'Events',
    'mq.3': 'Community management',
    'mq.4': 'Digital marketing',
    'mq.5': 'Content creation',
    'mq.6': 'Project management',

    'edito.kicker': '01 — Editor’s letter',
    'edito.title': 'Nice to meet you, <em>I’m Clara.</em>',
    'edito.alt': 'Clara Joly smiling in the Astonfly hangar, in front of a training aircraft',
    'edito.caption': 'In the Astonfly hangar',
    'edito.p1': 'I’m 21, a fourth-year Communications & Marketing student at EFAP Paris, and currently a Community and Event Coordinator on a work-study contract at Astonfly, a flight school.',
    'edito.p2': 'After a first year of a bachelor’s degree in Economics and Social Sciences at Université Paris Cité, I joined EFAP in 2023. My internships at Jourdan and then Clair Group introduced me to digital communications, content creation and organising trade fairs and open days.',
    'edito.p3': 'At Astonfly, I engage the community of students, pilots and alumni, organise the ceremonies, the gala, the intakes and student life, and lead the redesign of the Astonjob careers platform.',
    'edito.p4': 'I’m now looking for a new work-study placement, until September 2028, to discover a new industry, new responsibilities and a team to keep growing with. My ambition pushes me to challenge myself, and I can’t wait to put my skills to work on your projects.',
    'edito.cta': 'Let’s talk',
    'facts.title': 'At a glance',
    'f.school': 'School',
    'f.schoolv': 'EFAP Paris · 4th year, Master’s in progress',
    'f.job': 'Current work-study',
    'f.rhythm': 'Schedule',
    'f.rhythmv': '3 weeks at work, 1 week at school',
    'f.avail': 'Availability',
    'f.availv': 'Now, until September 2028',
    'f.lang': 'Languages',
    'f.langv': 'French, English B2–C1, Spanish A2',
    'f.place': 'Based in',
    'words.title': 'In three words',
    'w1': 'Organised',
    'w2': 'Creative',
    'w3': 'Dynamic',

    'stats.kicker': 'By the numbers',
    'stats.1': 'guests at the annual gala',
    'stats.2': 'wings & graduation ceremonies a year, about 100 guests each',
    'stats.3': 'student intakes to organise every year',
    'stats.4': 'students welcomed at the September intake',

    'journey.kicker': '02 — The journey',
    'journey.title': 'From digital marketing <em>to events.</em>',
    'journey.intro': 'Every experience taught me to create, communicate and organise.',
    'journey.xp': 'Experience',
    'journey.edu': 'Education',
    'type.alt': 'Work-study',
    'type.intern': 'Internship',
    'type.season': 'Seasonal job',
    'tl.more': 'See responsibilities',
    'tl.less': 'Hide responsibilities',
    'chips.aria': 'Skills used',
    'role.admin': 'Administrative assistant',
    'role.commk': 'Communications & marketing assistant',
    'role.com': 'Communications assistant',

    'xp1.date': 'Aug. 2026 — present',
    'xp1.sum': 'At Astonfly, a flight school, my role sits at the crossroads of community management, digital projects and events: I engage the community of students, pilots and alumni, and coordinate the events that punctuate the year.',
    'xp1.m1t': 'Astonjob careers platform',
    'xp1.m1': 'Leading the redesign and day-to-day management of Astonjob, the careers platform for pilots and alumni: user experience, content updates, monitoring.',
    'xp1.m2t': 'Wings & graduation ceremony, 4 times a year',
    'xp1.m2': 'Running the ceremony end to end, from sending the invitations to coordinating the big day.',
    'xp1.m3t': 'Annual gala',
    'xp1.m3': 'Organising the June 2027 edition, from choosing the venue to managing registrations.',
    'xp1.m4t': 'Student intakes, 4 a year',
    'xp1.m4': 'Welcome, communications, induction week and logistics. The September intake, the biggest, welcomes 60 students.',
    'xp1.m5t': 'Student life',
    'xp1.m5': 'Afterworks and masterclasses: organising the events and improving them edition after edition.',
    'xp1.c2': 'Digital project & UX',
    'xp1.c4': 'Event planning',
    'xp1.c5': 'Supplier coordination',

    'xp2.date': 'June — July 2026',
    'xp2.sum': 'A back-office role that calls for rigour and reliability: following up on customer files and updating data every day.',
    'xp2.m1t': 'Customer claims',
    'xp2.m1': 'Handling and following up on customer claim files.',
    'xp2.m2t': 'Sorting and filing contracts',
    'xp2.m2': 'Organising contracts for quick, reliable access.',
    'xp2.m3t': 'Updating customer records',
    'xp2.m3': 'Entering and updating customer information in the ADHOC software.',

    'xp3.date': 'September — December 2025',
    'xp3.sum': 'An internship focused on digital marketing: managing social media, creating photo and video content, and organising trade fairs and open days.',
    'xp3.m1t': 'Social media',
    'xp3.m1': 'Managing the accounts and publishing content.',
    'xp3.m2t': 'Photo & video content',
    'xp3.m2': 'Covering events in photo and video to feed the communications.',
    'xp3.m3t': 'Trade fairs & open days',
    'xp3.m3': 'Helping organise trade fairs and open days.',

    'xp4.date': 'January — March 2025',
    'xp4.sum': 'My first internship at Clair Group, focused on internal communications and video content.',
    'xp4.m1t': 'HR communications',
    'xp4.m1': 'Creating communication materials for human resources.',
    'xp4.m2t': 'Video shoot',
    'xp4.m2': 'Helping organise a video shoot and assisting on set.',

    'xp5.date': 'April — May 2024',
    'xp5.sum': 'A first communications role, in real estate, between social media management and graphic design.',
    'xp5.m1t': 'Social media management',
    'xp5.m1': 'Creating and publishing content on the company’s social channels.',
    'xp5.m2t': 'Poster design',
    'xp5.m2': 'Designing visuals and communication posters.',

    'xp6.date': 'June — July 2023',
    'xp6.sum': 'My first job, which taught me the basics of organisation and document management.',
    'xp6.m1t': 'Sorting, filing & archiving',
    'xp6.m1': 'Processing and archiving the company’s documents.',
    'xp6.m2t': 'Organising files',
    'xp6.m2': 'Structuring files to make them easier to track.',

    'edu1.years': '2023 — present',
    'edu1.deg': 'Communications school · Master’s in progress (4th year)',
    'edu2.deg': 'Bachelor’s in Economics and Social Sciences (1st year)',
    'edu3.school': 'Lycée Alexandre Dumas (high school), Saint-Cloud',
    'edu3.deg': 'French general baccalaureate, “Assez bien” honours',
    'edu4.school': 'Collège Henri Bergson (middle school), Garches',
    'edu4.deg': 'Diplôme national du brevet, “Bien” honours',

    'manifesto.k': 'In one sentence',
    'manifesto': 'Creating <em>content</em>, engaging a <em>community</em>, organising <em>events</em> from A to Z: that’s what I do every day at Astonfly.',
    'cases.hint': 'Swipe',
    'cases.endk': 'The next case file',
    'cases.endt': 'Could be <em>yours.</em>',
    'cases.endcta': 'Contact me',
    'cases.kicker': '03 — Case files',
    'cases.title': 'On the <em>ground.</em>',
    'cases.intro': 'Events I organise from A to Z, and a digital project I lead. Open an invitation to read the case file.',
    't.featured': '★ Featured project',
    't.open': 'Open the case file',
    't.admit': 'R.S.V.P.',
    't.access': 'Access',
    't.guests': 'guests',
    't.peryear': 'a year',
    't.digital': 'digital project',
    't.gala.alt': 'Saxophonist on stage at the 2025 Astonfly gala',
    't.gala.cat': 'Event · Astonfly',
    't.gala.title': 'Astonfly annual gala',
    't.gala.text': 'The school’s big annual event, with 300 guests. I’m organising the June 2027 edition, after starting work on the 2025 one as an intern.',
    't.ailes.alt': 'A tray of golden pilot wings ready to be presented, with the student pilots lined up behind',
    't.ailes.cat': 'Event · Astonfly',
    't.ailes.title': 'Wings & graduation ceremony',
    't.ailes.text': 'Four times a year, the ceremony where student pilots receive their wings and their diplomas. I organise it from A to Z.',
    't.rentrees.media': '60 students in September',
    't.rentrees.alt': 'New student pilots in a classroom during the intake presentation',
    't.vie.alt': 'Four people in costume at the school’s Halloween party',
    't.vie.badge': 'Halloween party',
    't.rentrees.title': 'Student intakes',
    't.rentrees.text': 'Four intakes a year to prepare: welcome, communications, induction week and logistics.',
    't.vie.title': 'Student life',
    't.vie.text': 'Afterworks and masterclasses: the events that keep the student community alive, edition after edition.',
    't.job.cat': 'Digital & UX · Astonfly',
    't.job.title': 'Astonjob redesign',
    't.job.text': 'I’m leading the redesign of Astonjob, the careers platform for Astonfly pilots and alumni, and I manage it day to day.',

    'school.kicker': '04 — At school',
    'school.title': 'Back in <em>the classroom.</em>',
    'school.intro': 'Three projects from my studies at EFAP, spanning brand content, interface design and motion design. Open a paper to discover the project.',
    'c.open': 'View the project',
    'c.stamp': 'School project',
    'c.nuts.alt': '“Le casse du siècle” invitation poster for the Be Nuts anniversary',
    'c.nuts.cat': 'Marketing & brand content',
    'c.nuts.title': 'Video invitation email for Be Nuts',
    'c.nuts.text': 'Instead of a classic email, an escape-game-style video invitation that I carried from A to Z, right down to starring in it.',
    'c.prime.alt': 'Improved mock-up of the Escort Boys page made in Figma, next to the current page',
    'c.prime.title': 'Redesigning the “Escort Boys” page on Prime Video',
    'c.prime.text': 'An audit of the existing page, hand-drawn wireframes, then an improved mock-up in Figma.',
    'c.cv.title': 'Motion-design video CV',
    'c.cv.text': 'My background and skills told through animation, as an alternative to a paper CV.',

    'skills.kicker': '05 — Know-how',
    'skills.title': 'What I put into practice <em>every day.</em>',
    'skills.events': 'Events',
    's.e1t': 'Event planning',
    's.e1': 'Wings and graduation ceremonies, the gala, afterworks and masterclasses at Astonfly; trade fairs and open days at Clair Group.',
    's.e2t': 'Supplier coordination',
    's.e2': 'Finding venues, consulting suppliers and following up until the big day.',
    's.e3t': 'Logistics',
    's.e3': 'Setting up spaces, protocol, welcoming guests and organising the four yearly intakes.',
    'skills.com': 'Communications & marketing',
    's.c1t': 'Content creation',
    's.c1': 'Social media videos, posters and visuals, a motion-design video CV.',
    's.c2t': 'Communications strategy',
    's.c2': 'Publishing formats and calendars aligned with the school’s goals.',
    's.c3': 'Account management, photo and video content, engaging the student and alumni community.',
    's.c4t': 'Digital project management',
    's.c4': 'Leading the Astonjob redesign, and a UI/UX redesign of a Prime Video page.',
    'skills.tools': 'Tools',
    'tool.ai': 'AI tools',
    'tool.licence': 'Driving licence',
    'skills.langs': 'Languages',
    'lang.fr': 'French',
    'lang.frv': 'Native',
    'lang.en': 'English',
    'lang.es': 'Spanish',

    'quotes.kicker': 'In their words',
    'quotes.title': 'What people say <em>about my work.</em>',

    'passions.kicker': '06 — Off the record',
    'passions.title': 'When I’m not <em>backstage.</em>',
    'passions.intro': 'What inspires me day to day.',
    'p1': 'Travel',
    'p2': 'Photography',
    'p3': 'Music',
    'p4': 'Fashion',
    'p5': 'Beauty',
    'p6': 'Sport & running',

    'contact.kicker': '07 — Contact',
    'contact.title': 'Let’s work <em>together.</em>',
    'contact.text': 'Looking for a motivated work-study student in marketing and communications? I’d love to hear from you.',
    'contact.copy': 'Copy email',
    'contact.phone': 'Phone',
    'contact.cv': 'Download my CV (PDF)',
    'contact.write': 'Write to me',

    'footer.aria': 'Footer links',
    'footer.legal': 'Legal notice',
    'footer.top': 'Back to top ↑',
    'avail': 'Available · Work-study until Sept. 2028',
    'avail.short': 'Available',
    'totop.aria': 'Back to the top of the page',
    'case.crumb': 'Case files',
    'case.close': 'Close'
  }
};
