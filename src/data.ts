import {
  NavLink,
  ServiceItem,
  AccordionData,
  ProjectPanelData,
  AboutPanelData,
  NewsCardData,
  TestimonialData
} from "./types";

export const translations = {
  fr: {
    navLinks: [
      { id: "accueil", label: "Accueil", url: "#accueil" },
      { id: "services", label: "Services", url: "#services" },
      { id: "video", label: "Vidéo", url: "#video" },
      { id: "apropos", label: "À propos", url: "#apropos" },
      { id: "carrieres", label: "carrieres", url: "#carrieres" },
      { id: "contact", label: "Contact", url: "#contact" }
    ] as NavLink[],
    emergencyBtn: "URGENCE PLOMBIER 24/7",
    servicesLabel: "NOS SERVICES",
    servicesTitle: "Des solutions de plomberie résidentielle fiables et sans compromis.",
    servicesCta: "Explorer tous nos services →",
    servicesIntro: "Chez PMV Plomberie, nous offrons des services professionnels pour protéger, améliorer et maintenir les systèmes de plomberie de votre résidence. Notre expertise couvre aussi bien les installations que les réparations et les interventions d'urgence.",
    whyTitle: "Pourquoi faire appel à un plombier certifié de la CMMTQ au Québec.",
    whySubtitle: "Des interventions rapides, des prix transparents et un travail réalisé selon les plus hauts standards de l'industrie",
    whyCta: "Demander une estimation →",
    newsLabel: "Actualités récentes.",
    testimonialsLabel: "AVIS & TÉMOIGNAGES",
    testimonialsTitle1: "Ce que disent nos clients de PMV",
    testimonialsTitle2: "Plomberie",
    testimonialsIntro: "La satisfaction client est au cœur de nos priorités. Découvrez pourquoi nous sommes tant recommandés pour notre expertise, rapidité et professionnalisme.",
    testimonialInviteStarsLabel: "Votre satisfaction est notre priorité",
    testimonialInviteTitle: "Laissez-nous un témoignage !",
    testimonialInviteBody: "Vous avez apprécié nos services de plomberie ? Aidez-nous à nous faire connaître en partageant votre expérience sur Google. Votre avis compte énormément pour notre équipe !",
    testimonialInviteCta: "Laisser un avis sur Google",
    contactHeading: "Contactez-nous",
    contactEmail: "pmvplomberie@hotmail.ca",
    contactPhone: "(418) 829-0310",
    contactHoursLabel: "Heures d'ouverture:",
    contactHours: "Services d'urgence 24/7",
    addressHeading: "PMV Plomberie Inc.",
    addressLine1: "5516, chemin Royal",
    addressLine2: "Montréal, QC, Canada", // wait, layout shows "Montréal, QC, Canada" under PMV Plomberie Inc. in contact block too.
    addressLine3: "Québec, QC, G0A 3W0",
    backToTop: "Retour en haut",
    sombreLabel: "Sombre",
    clairLabel: "Clair",
    suivezNous: "Suivez-nous",
    ourHistory: "Notre Histoire",
    readMore: "En savoir plus",
    demanderDevis: "Demander un devis",
    copyright: "© 2026 PMV Plomberie Inc. Tous droits réservés",
    legalLinks: ["Sécurité", "Politique de confidentialité", "Conditions d'utilisation"],
    playLabel: "Voir la vidéo du projet",
    publiePar: "Publié par",
    assistanceHours: "Heures d'assistance :",
    faucetWaterTitle: "Entrée d'eau principale",
    faucetWaterDesc: "Installation, remplacement et réparation de votre entrée d'eau principale afin d'assurer un approvisionnement fiable et sécuritaire.",
    faucetTapsTitle: "Vente et installation de robinetterie",
    faucetTapsDesc: "votre cuisine ou votre salle de bain avec des équipements performants installés selon les règles de l'art.",
    faucetDrainTitle: "Débouchage de conduits",
    faucetDrainDesc: "Intervention rapide pour éliminer les obstructions et rétablir l'écoulement normal de vos canalisations.",
    residentialTitle: "Service résidentiel complet",
    residentialDesc: "Nous prenons en charge tous vos travaux de plomberie résidentielle, de la réparation à l'installation, avec un souci constant de qualité et de conformité."
  },
  en: {
    navLinks: [
      { id: "accueil", label: "Home", url: "#accueil" },
      { id: "services", label: "Services", url: "#services" },
      { id: "video", label: "Video", url: "#video" },
      { id: "apropos", label: "About Us", url: "#apropos" },
      { id: "carrieres", label: "careers", url: "#carrieres" },
      { id: "contact", label: "Contact", url: "#contact" }
    ] as NavLink[],
    emergencyBtn: "EMERGENCY PLUMBER 24/7",
    servicesLabel: "OUR SERVICES",
    servicesTitle: "Reliable and uncompromising residential plumbing solutions.",
    servicesCta: "Explore all our services →",
    servicesIntro: "At PMV Plomberie, we offer professional services to protect, improve, and maintain your home's plumbing systems. Our expertise covers installations, repairs, and emergency responses.",
    whyTitle: "Why call on a CMMTQ certified plumber in Quebec.",
    whySubtitle: "Fast interventions, transparent prices, and work done to the highest industry standards",
    whyCta: "Request an estimate →",
    newsLabel: "Recent news.",
    testimonialsLabel: "REVIEWS & TESTIMONIALS",
    testimonialsTitle1: "What our clients say about PMV",
    testimonialsTitle2: "Plumbing",
    testimonialsIntro: "Customer satisfaction is at the heart of our priorities. Discover why we are so highly recommended for our expertise, speed, and professionalism.",
    testimonialInviteStarsLabel: "Your satisfaction is our priority",
    testimonialInviteTitle: "Leave us a review !",
    testimonialInviteBody: "Did you appreciate our plumbing services? Help us get known by sharing your experience on Google. Your feedback matters a lot to our team!",
    testimonialInviteCta: "Leave a review on Google",
    contactHeading: "Contact Us",
    contactEmail: "pmvplomberie@hotmail.ca",
    contactPhone: "(418) 829-0310",
    contactHoursLabel: "Business hours:",
    contactHours: "Emergency services 24/7",
    addressHeading: "PMV Plomberie Inc.",
    addressLine1: "5516, Chemin Royal",
    addressLine2: "Montreal, QC, Canada",
    addressLine3: "Quebec, QC, G0A 3W0",
    backToTop: "Back to top",
    sombreLabel: "Dark",
    clairLabel: "Light",
    suivezNous: "Follow us",
    ourHistory: "Our History",
    readMore: "Learn more",
    demanderDevis: "Request a quote",
    copyright: "© 2026 PMV Plomberie Inc. All rights reserved",
    legalLinks: ["Security", "Privacy Policy", "Terms of Use"],
    playLabel: "View project video",
    publiePar: "Published by",
    assistanceHours: "Assistance Hours:",
    faucetWaterTitle: "Main Water Inflow",
    faucetWaterDesc: "Installation, replacement, and repair of your main water intake to ensure a reliable and secure supply.",
    faucetTapsTitle: "Faucets Sale & Installation",
    faucetTapsDesc: "your kitchen or bathroom with high-performing equipment installed by the book.",
    faucetDrainTitle: "Drain Unclogging",
    faucetDrainDesc: "Fast intervention to eliminate blockages and restore normal flow in your pipes.",
    residentialTitle: "Complete Residential Service",
    residentialDesc: "We take charge of all your residential plumbing work, from repairs to installation, with a constant focus on quality and compliance."
  }
};

export const serviceItemsFr: ServiceItem[] = [
  {
    id: "residential",
    iconClass: "linea-basic-home",
    title: "Service résidentiel complet",
    description: "Nous prenons en charge tous vos travaux de plomberie résidentielle, de la réparation à l'installation, avec un souci constant de qualité et de conformité."
  },
  {
    id: "water_inflow",
    iconClass: "linea-basic-map",
    title: "Entrée d'eau principale",
    description: "Installation, remplacement et réparation de votre entrée d'eau principale afin d'assurer un approvisionnement fiable et sécuritaire."
  },
  {
    id: "taps",
    iconClass: "linea-basic-todo",
    title: "Vente et installation de robinetterie",
    description: "votre cuisine ou votre salle de bain avec des équipements performants installés selon les règles de l'art."
  },
  {
    id: "clogging",
    iconClass: "linea-basic-faucet",
    title: "Débouchage de conduits",
    description: "Intervention rapide pour éliminer les obstructions et rétablir l'écoulement normal de vos canalisations."
  }
];

export const serviceItemsEn: ServiceItem[] = [
  {
    id: "residential",
    iconClass: "linea-basic-home",
    title: "Complete Residential Service",
    description: "We handle all your residential plumbing, from repairs to installations, maintaining constant compliance and premium quality."
  },
  {
    id: "water_inflow",
    iconClass: "line-basic-map",
    title: "Main Water Inflow",
    description: "Installation, replacement, and repair of your main water supply line to guarantee safe and continuous water delivery."
  },
  {
    id: "taps",
    iconClass: "linea-basic-todo",
    title: "Faucets Sale & Installation",
    description: "your kitchen or bathroom equipped with top performing fixtures installed according to official guidelines."
  },
  {
    id: "clogging",
    iconClass: "linea-basic-faucet",
    title: "Drain Unclogging",
    description: "Rapid-response service designed to completely eliminate clogs and restore optimal drainage flows."
  }
];

export const accordionDataFr: AccordionData[] = [
  {
    id: "urgences",
    title: "Urgences 24/7",
    content: "Une urgence de plomberie peut survenir à tout moment. C'est pourquoi notre équipe est disponible 24 heures sur 24, 7 jours sur 7 pour intervenir rapidement et limiter les dommages à votre propriété. Lorsque chaque minute compte, vous pouvez compter sur PMV Plomberie."
  },
  {
    id: "certifie",
    title: "Plombier certifié",
    content: "Nous sommes une entreprise de plomberie entièrement certifiée. Nous réalisons les travaux de:plomberie résidentielle, fuites de gazetdébouchage de toilettes"
  },
  {
    id: "lettre",
    title: "Lettre d'indemnisation",
    content: "Nous croyons en la transparence dès le premier contact. Avant d'entreprendre les travaux, nous prenons le temps d'évaluer vos besoins et de vous fournir une estimation gratuite, claire et sans engagement."
  },
  {
    id: "description",
    title: "Description des travaux",
    content: "Obtenez un service professionnel à un prix juste. Notre objectif est de vous offrir des solutions durables, un travail soigné et un excellent rapport qualité-prix, sans compromis sur la qualité des matériaux ou de l'exécution."
  }
];

export const accordionDataEn: AccordionData[] = [
  {
    id: "urgences",
    title: "Emergency 24/7",
    content: "A plumbing emergency can happen at any moment. That is why our team is available 24 hours a day, 7 days a week to intervene quickly and minimize damage to your property. When every minute counts, you can count on PMV Plomberie."
  },
  {
    id: "certifie",
    title: "Certified Plumber",
    content: "We are a fully certified plumbing company. We carry out works for: residential plumbing, gas leaks and toilet unclogging."
  },
  {
    id: "lettre",
    title: "Indemnity Letter",
    content: "We believe in transparency from the very first contact. Before starting any work, we take the time to evaluate your needs and provide a free, clear, and commitment-free estimate."
  },
  {
    id: "description",
    title: "Work Description",
    content: "Get professional service at a fair price. Our goal is to offer you durable solutions, clean execution, and excellent value without ever cutting corners on materials or safety."
  }
];

export const projectPanelsFr: ProjectPanelData[] = [
  {
    id: "renov",
    title: "Rénovation d'une salle de bain de A à Z",
    bgImage: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780514082/project-1-renovation-salle-de-bain_agos8f.png",
    videoUrl: "https://res.cloudinary.com/dh9lweo5j/video/upload/v1780513285/hero-background_zxcsax.mp4",
    overlayClass: "bg-black/55",
    playLabel: "Voir la vidéo du projet"
  },
  {
    id: "raccord",
    title: "Pose et raccordement d'un réseau d'alimentation",
    bgImage: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780514039/project-2-dranage-plombing_qf1bwv.jpg",
    videoUrl: "https://res.cloudinary.com/dh9lweo5j/video/upload/v1780513285/hero-background_zxcsax.mp4",
    overlayClass: "bg-[#2834D4]/70",
    playLabel: "Voir la vidéo du projet"
  }
];

export const projectPanelsEn: ProjectPanelData[] = [
  {
    id: "renov",
    title: "Bathroom renovation from A to Z",
    bgImage: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780514082/project-1-renovation-salle-de-bain_agos8f.png",
    videoUrl: "https://res.cloudinary.com/dh9lweo5j/video/upload/v1780513285/hero-background_zxcsax.mp4",
    overlayClass: "bg-black/55",
    playLabel: "Watch the project video"
  },
  {
    id: "raccord",
    title: "Laydown and connection of supply network",
    bgImage: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780514039/project-2-dranage-plombing_qf1bwv.jpg",
    videoUrl: "https://res.cloudinary.com/dh9lweo5j/video/upload/v1780513285/hero-background_zxcsax.mp4",
    overlayClass: "bg-[#2834D4]/70",
    playLabel: "Watch the project video"
  }
];

export const aboutPanelsFr: AboutPanelData[] = [
  {
    id: "martin",
    title: "Martin Verbet",
    subtitle: "Fondateur & Maître plombier",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780517033/pmvplomberiecompanytruc-1_vye35m.png",
    iconClass: "fas fa-user-tie",
    teaser: "Maître plombier certifié CMMTQ, Martin Verbet a fondé PMV Plomberie avec une conviction simple : allier savoir-faire artisanal et rigueur professionnelle. Depuis, cette vision guide chaque décision de l'entreprise et chacun de ses techniciens."
  },
  {
    id: "interv",
    title: "Prêt à intervenir",
    subtitle: "Partout à Québec",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780517017/pmvplomberiecompany-staff-on-fiels-1_ezszhy.png",
    iconClass: "fas fa-tools",
    teaser: "De Montréal-Nord à Laval, PMV Plomberie se déplace partout où vous en avez besoin. Nos véhicules entièrement équipés nous permettent d'intervenir rapidement, peu importe votre localisation dans la région."
  },
  {
    id: "residentiel",
    title: "Service résidentiel",
    subtitle: "À votre porte, rapidement",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780516997/pmvplomberieTeam-2_vrsr06.png",
    iconClass: "fas fa-home",
    teaser: "Votre domicile mérite des mains expertes. PMV Plomberie prend en charge chaque intervention résidentielle avec soin, propreté et respect de votre espace, pour un résultat durable à chaque visite."
  },
  {
    id: "dispo",
    title: "Disponible 24/7",
    subtitle: "Urgences plomberie",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780517032/pmvplomberiecompany-staff-on-fiels-3_dscx6f.png",
    iconClass: "fas fa-clock",
    teaser: "Une fuite à minuit ? Une toilette bouchée un dimanche ? Notre équipe d'urgence est joignable en tout temps, 365 jours par année — parce que les problèmes de plomberie n'attendent pas."
  },
  {
    id: "route",
    title: "Toujours en route",
    subtitle: "Intervention rapide",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780517016/pmvplomberiecompany-staff-on-fiels-2_ejm6rt.png",
    iconClass: "fas fa-truck-moving",
    teaser: "Nos camions sont toujours chargés, nos techniciens toujours prêts. Dès votre appel, le chrono est enclenché. Notre objectif : être chez vous rapidement pour tout type d'urgence ou de travaux."
  },
  {
    id: "equipe",
    title: "Notre Équipe",
    subtitle: "Des experts passionnés",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780517009/pmvplomberieTeam-Fesi-Toni-3-scaled_oucwet.png",
    iconClass: "fas fa-users",
    teaser: "Derrière chaque intervention, une équipe soudée, formée et passionnée. Nos plombiers certifiés partagent les mêmes valeurs : précision, respect du client et amour du travail bien fait."
  }
];

export const aboutPanelsEn: AboutPanelData[] = [
  {
    id: "martin",
    title: "Martin Verbet",
    subtitle: "Founder & Master Plumber",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780517033/pmvplomberiecompanytruc-1_vye35m.png",
    iconClass: "fas fa-user-tie",
    teaser: "Certified master plumber Martin Verbet founded PMV Plomberie with a clear promise: combining master craftsmanship with professional rigour. This fundamental standard guides each teammate and every project."
  },
  {
    id: "interv",
    title: "Ready to Help",
    subtitle: "All across Quebec",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780517017/pmvplomberiecompany-staff-on-fiels-1_ezszhy.png",
    iconClass: "fas fa-tools",
    teaser: "From Montreal-North to Laval, PMV Plomberie deploys to wherever you require assistance. Our heavily stocked fleet ensures rapid response times, regardless of your precise regional neighborhood."
  },
  {
    id: "residentiel",
    title: "Residential Work",
    subtitle: "Quickly at your door",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780516997/pmvplomberieTeam-2_vrsr06.png",
    iconClass: "fas fa-home",
    teaser: "Your household deserves trusted hands. PMV Plomberie manages every domestic request with tidy execution and respect for your living area, assuring durable results on every single call."
  },
  {
    id: "dispo",
    title: "Available 24/7",
    subtitle: "Plumbing emergencies",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780517032/pmvplomberiecompany-staff-on-fiels-3_dscx6f.png",
    iconClass: "fas fa-clock",
    teaser: "A broken pipe at midnight? A backed-up drain system on Sunday? Our emergency response dispatch lines are fully open all the time, 365 days a year - safety cannot put itself on hold."
  },
  {
    id: "route",
    title: "Always En Route",
    subtitle: "Fast interventions",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780517016/pmvplomberiecompany-staff-on-fiels-2_ejm6rt.png",
    iconClass: "fas fa-truck-moving",
    teaser: "Our specialty vehicles are perpetually loaded, and technicians are constantly alert. The second we pick up your phone call, the clock begins. Our promise is to arrive quickly on your doorstep."
  },
  {
    id: "equipe",
    title: "Our Staff",
    subtitle: "Passionate builders",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780517009/pmvplomberieTeam-Fesi-Toni-3-scaled_oucwet.png",
    iconClass: "fas fa-users",
    teaser: "Behind every intervention stands a closely aligned group of certified, regularly trained plumbing experts. We share core ideals: surgical precision, courtesy, and pride in stellar service."
  }
];

export const newsCardsFr: NewsCardData[] = [
  {
    id: "err_bricol",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780518124/tuyau-de-plomberie_qgdedp.png",
    date: "25 août 2023",
    readTime: "Lecture 5 min",
    title: "Les erreurs de plomberie commises par les bricoleurs",
    category: "Uncategorized",
    authorName: "PMV Writer",
    authorAvatar: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780677572/Gemini_Generated_Image_o352rzo352rzo352_bejbqz.png"
  },
  {
    id: "printemp",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780518130/459522426_1974811399640735_4891400417675951198_n_flbp3y.jpg",
    date: "25 août 2023",
    readTime: "Lecture 5 min",
    title: "Tâches de plomberie pour le ménage du printemps",
    category: "Plomberie",
    authorName: "PMV Writer",
    authorAvatar: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780677572/Gemini_Generated_Image_o352rzo352rzo352_bejbqz.png"
  },
  {
    id: "comment",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780518130/31964352_436930683428822_8609551812174807040_n_vkweap.jpg",
    date: "25 août 2023",
    readTime: "Lecture 4 min",
    title: "Comment fonctionne la plomberie résidentielle",
    category: "Plomberie",
    authorName: "PMV Writer",
    authorAvatar: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780677572/Gemini_Generated_Image_o352rzo352rzo352_bejbqz.png"
  }
];

export const newsCardsEn: NewsCardData[] = [
  {
    id: "err_bricol",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780518124/tuyau-de-plomberie_qgdedp.png",
    date: "August 25, 2023",
    readTime: "5 min read",
    title: "Plumbing mistakes made by amateur DIYers",
    category: "Uncategorized",
    authorName: "PMV Writer",
    authorAvatar: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780677572/Gemini_Generated_Image_o352rzo352rzo352_bejbqz.png"
  },
  {
    id: "printemp",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780518130/459522426_1974811399640735_4891400417675951198_n_flbp3y.jpg",
    date: "August 25, 2023",
    readTime: "5 min read",
    title: "Plumbing tasks to prioritize for spring cleaning",
    category: "Plumbing",
    authorName: "PMV Writer",
    authorAvatar: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780677572/Gemini_Generated_Image_o352rzo352rzo352_bejbqz.png"
  },
  {
    id: "comment",
    image: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780518130/31964352_436930683428822_8609551812174807040_n_vkweap.jpg",
    date: "August 25, 2023",
    readTime: "4 min read",
    title: "How typical residential home plumbing operates",
    category: "Plumbing",
    authorName: "PMV Writer",
    authorAvatar: "https://res.cloudinary.com/dh9lweo5j/image/upload/v1780677572/Gemini_Generated_Image_o352rzo352rzo352_bejbqz.png"
  }
];

export const testimonialsFr: TestimonialData[] = [
  {
    id: "1",
    initials: "ML",
    initialsBg: "bg-[#2834D4]",
    name: "Marc-Antoine L.",
    role: "Propriétaire résidentiel",
    content: "Une fuite majeure dans ma cuisine a été réglée en moins d'une heure. Le plombier était extrêmement ponctuel et a laissé les lieux impeccablement propres. Un service d'urgence 24/7 exemplaire !",
    score: "5/5",
    stars: 5
  },
  {
    id: "2",
    initials: "CR",
    initialsBg: "bg-[#61CE70]",
    name: "Chantal R.",
    role: "Cliente résidentielle",
    content: "Nous avons fait refaire toute la tuyauterie de notre salle de bain. Travaux d'une qualité irréprochable, prix justes et transparents dès le départ. L'équipe est très professionnelle.",
    score: "5/5",
    stars: 5
  },
  {
    id: "3",
    initials: "SB",
    initialsBg: "bg-[#8B5CF6]",
    name: "Stéphane B.",
    role: "Gestionnaire immobilier",
    content: "Je travaille avec PMV Plomberie pour mon parc immobilier depuis 3 ans. Leur réactivité est impressionnante, les interventions sont rapides et la communication est toujours fluide.",
    score: "5/5",
    stars: 5
  }
];

export const testimonialsEn: TestimonialData[] = [
  {
    id: "1",
    initials: "ML",
    initialsBg: "bg-[#2834D4]",
    name: "Marc-Antoine L.",
    role: "Residential Owner",
    content: "A major water leak in my kitchen was resolved in under an hour. The technician was extremely prompt and left the workspace perfectly clean. Exemplary 24/7 emergency care!",
    score: "5/5",
    stars: 5
  },
  {
    id: "2",
    initials: "CR",
    initialsBg: "bg-[#61CE70]",
    name: "Chantal R.",
    role: "Residential Customer",
    content: "We had our entire bathroom piping system redone. Outstandingly clean execution, very fair and clear pricing from start to finish. The team is extremely helpful and professional.",
    score: "5/5",
    stars: 5
  },
  {
    id: "3",
    initials: "SB",
    initialsBg: "bg-[#8B5CF6]",
    name: "Stephane B.",
    role: "Property Manager",
    content: "I have collaborated with PMV Plomberie for my real estate properties for 3 years. Their responsiveness is impressive, jobs are quick, and transparency is always flawless.",
    score: "5/5",
    stars: 5
  }
];
