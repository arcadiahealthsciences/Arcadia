export type CategoryIconKey =
  | "heart-pulse"
  | "droplets"
  | "smile"
  | "leaf"
  | "brain"
  | "graduation-cap"
  | "book-open"
  | "waves"
  | "palette"
  | "trees"
  | "sprout"
  | "fish"
  | "apple"
  | "flower-2"
  | "sun"
  | "compass"
  | "bus"
  | "map-pin";

export interface InnerCategory {
  slug: string;
  name: string;
  icon: CategoryIconKey;
  tagline: string;
  summary: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
  gallery: {
    image: string;
    caption: string;
  }[];
  video?: {
    src: string;
    poster: string;
    caption: string;
  };
}

export interface DivisionContact {
  eyebrow: string;
  title: string;
  addressLine1: string;
  addressLine2: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  hours: string;
}

export interface MainCategory {
  slug: string;
  name: string;
  shortLabel: string;
  icon: CategoryIconKey;
  tagline: string;
  summary: string;
  description: string;
  image: string;
  alt: string;
  contact: DivisionContact;
  innerCategories: InnerCategory[];
}

export interface HeroSlide {
  type: "image" | "video";
  src: string;
  mobileSrc?: string;
  poster?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  alt: string;
  href: string;
  ctaLabel: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  division: string;
  quote: string;
}

export const siteData = {
  brand: {
    name: "Arcadia Castle",
    shortName: "Arcadia Castle",
    descriptor: "Biodiversity & Wellness Campus",
    logo: "/logo/arcadia-castle-logo.jpg",
    tagline:
      "Centre for Healthcare, Integral Education, Sustainable Agriculture, and Guided Travels in Chalakudy, Kerala.",
    email: "arcadiahealthsciences@gmail.com",
    phoneDisplay: "+91 95442 13366",
    phoneHref: "tel:+919544213366",
    secondaryPhoneDisplay: "+91 95442 13366",
    secondaryPhoneHref: "tel:+919544213366",
    whatsappHref:
      "https://wa.me/919544213366?text=Hello%20Arcadia%20Castle%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.",
    addressLine1: "Green Garden Avenue, Potta Ashramam Road",
    addressLine2: "Potta P.O., Chalakudy, Thrissur, Kerala",
    hours: "Mon – Sat · 8:30 AM – 6:30 PM",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
  ],

  hero: {
    slides: [
      {
        type: "image",
        src: "/img/des.png",
        mobileSrc: "/img/mob.png",
        eyebrow: "Arcadia Castle · Chalakudy",
        title: "Healthcare, Education & Nature in One Campus",
        subtitle:
          "Homeopathy, Dental, Ayurveda, Psychiatry, Integral Education, Agriculture, and Tours & Travels under one trusted roof.",
        alt: "Arcadia Castle main campus building at Green Garden Avenue, Chalakudy",
        href: "/services",
        ctaLabel: "Explore Services",
      },
      {
        type: "image",
        src: "/img/tours-retreat-poolside.jpg",
        mobileSrc: "/img/tours-retreat-poolside.jpg",
        eyebrow: "Biodiversity & Wellness Campus",
        title: "Where Nature Heals, Learning Inspires & Life Thrives",
        subtitle:
          "United in Chalakudy across Healthcare, Integral Education, Sustainable Agriculture, and Guided Retreats.",
        alt: "Lush green courtyard, swimming pool, and Arcadia pavilion at Chalakudy campus",
        href: "/services",
        ctaLabel: "Explore Divisions",
      },
      {
        type: "image",
        src: "/img/campus-pool-evening.jpg",
        mobileSrc: "/img/campus-pool-evening.jpg",
        eyebrow: "Specialized Divisions",
        title: "Designed for Families, Students & Visitors",
        subtitle:
          "From clinical consultations and youth academies to eco-retreats and guided travel experiences.",
        alt: "Illuminated evening courtyard and pool at Arcadia Castle",
        href: "/contact",
        ctaLabel: "Book a Visit",
      },
    ] as HeroSlide[],
  },

  about: {
    eyebrow: "About Arcadia Castle",
    title: "A Peaceful Green Campus Built Around Holistic Growth",
    lead: "Located on Potta Ashramam Road in Chalakudy, Arcadia Castle brings clinical healthcare, integral education, sustainable agriculture, and curated travel retreats together in a single restorative setting.",
    storyParagraphs: [
      "Founded as the Arcadia Life Biodiversity Campus, our centre unites qualified practitioners in Homeopathy, Dentistry, Ayurveda, and Psychiatry alongside educators, coaches, and ecological growers.",
      "Rather than fragmented facilities, families and visitors experience calm open grounds, transparent guidance, and coordinated care across every division.",
    ],
    campusImage: "/img/campus-inauguration-courtyard.jpg",
    campusAlt: "Arcadia Castle courtyard gathering and main campus wing",
    secondaryImage: "/img/campus-pool-garden.jpg",
    secondaryAlt: "Arcadia Castle pool and landscaped green garden",
    vision:
      "To nurture a calm, self-sustaining biodiversity sanctuary in Kerala where integrative healthcare, value-based learning, ecological farming, and restorative hospitality thrive together for every generation.",
    mission:
      "To deliver attentive, root-cause care across our clinics, inspire confident lifelong learners through integral education, cultivate chemical-free harvests, and welcome families and visitors into an unhurried green campus.",
    pillars: [
      {
        title: "Integrative Healthcare",
        body: "HomeoCare, Dental Clinic, Ayurjeevanam, and PsychCare working with patient-first clarity.",
      },
      {
        title: "Integral Education",
        body: "Academic mentoring, martial arts, swimming, fine arts, and outdoor biodiversity sessions.",
      },
      {
        title: "Green Self-Reliance",
        body: "Organic orchards, medicinal nurseries, freshwater aquaculture, and eco-conscious retreats.",
      },
    ],
  },

  campusVideoBanner: {
    eyebrow: "Inside the Campus",
    title: "Life at Arcadia Biodiversity Campus",
    description:
      "A glimpse into our green grounds in Chalakudy — from freshwater aquaculture and orchard harvests to clinical care and youth academies.",
    videoSrc: "/video/arcadia-aquaculture-pond.mp4",
    poster: "/img/campus-pool-garden.jpg",
    ctaLabel: "Plan Your Visit",
    ctaHref: "/contact",
  },

  testimonials: [
    {
      name: "Varghese K.",
      role: "Dental & HomeoCare Patient",
      division: "Healthcare",
      quote:
        "Calm atmosphere and very attentive doctors. My family relies on both the dental studio and homeopathy consultations at Potta.",
    },
    {
      name: "Deepa Menon",
      role: "Parent · Summer Camp & Karate",
      division: "Education",
      quote:
        "My children love the swimming coaching and karate classes here. The open green campus feels safe, disciplined, and welcoming.",
    },
    {
      name: "Fr. Thomas & Group",
      role: "Community Seminar Visitors",
      division: "Tours & Retreats",
      quote:
        "From the auditorium talks and art gallery walk to wholesome campus meals by the garden, our group retreat was memorable.",
    },
    {
      name: "Dr. Lakshmi Nair",
      role: "Ayurjeevanam Wellness Guest",
      division: "Healthcare",
      quote:
        "The herbal garden walk, authentic Ayurvedic therapies, and serene green surroundings made my rejuvenation stay deeply restorative.",
    },
    {
      name: "Mathew Joseph",
      role: "Organic Nursery & Aquaculture Visitor",
      division: "Agriculture",
      quote:
        "Seeing chemical-free fruit orchards, medicinal plant distribution, and natural pond aquaculture together in Chalakudy was truly inspiring.",
    },
    {
      name: "Anitha Rajeev",
      role: "Integral Education Parent",
      division: "Education",
      quote:
        "Beyond academics, the biodiversity field studies and fine arts sessions give children a grounded, joyful learning environment.",
    },
  ] as TestimonialItem[],

  categories: [
    {
      slug: "healthcare",
      name: "Healthcare",
      shortLabel: "Healthcare",
      icon: "heart-pulse",
      tagline: "Integrative clinical care across four specialized practices.",
      summary:
        "Homeopathy, Dental, Ayurveda, and Psychiatry delivered with calm precision and personal attention.",
      description:
        "Arcadia Healthcare unites four independent medical and wellness practices — HomeoCare, Dental Clinic, Ayurjeevanam, and PsychCare — within tranquil, accessible clinical wings in Chalakudy.",
      image: "/img/health-homeopathy-doctors.jpg",
      alt: "Arcadia Castle medical doctors during clinical consultation",
      contact: {
        eyebrow: "Healthcare Desk",
        title: "Arcadia Healthcare Centre",
        addressLine1: "Green Garden Avenue, Potta Ashramam Road",
        addressLine2: "Potta P.O., Chalakudy, Kerala",
        phoneDisplay: "+91 95442 13366",
        phoneHref: "tel:+919544213366",
        email: "arcadiahealthsciences@gmail.com",
        hours: "Mon – Sat · 8:30 AM – 6:30 PM",
      },
      innerCategories: [
        {
          slug: "homeopathy",
          name: "Homeopathy",
          icon: "droplets",
          tagline: "Arcadia HomeoCare — gentle, root-cause healing",
          summary:
            "Constitutional homeopathic care for respiratory, digestive, pediatric, women's health, and skin conditions.",
          description:
            "Arcadia HomeoCare offers thorough individual case-taking and preventive remedies tailored for allergies, asthma, lifestyle disorders, pediatric immunity, and chronic recovery.",
          highlights: [
            "Respiratory, Allergy & Pediatric Support",
            "Women's Health & Hormonal Balance",
            "Skin, Hair & Chronic Digestive Care",
          ],
          image: "/img/health-homeopathy-doctors.jpg",
          alt: "Arcadia HomeoCare physicians consulting patients",
          gallery: [
            {
              image: "/img/health-homeopathy-doctors.jpg",
              caption: "Clinical Consultation Team",
            },
            {
              image: "/img/health-homeopathy-consultation.jpg",
              caption: "Patient Case Evaluation",
            },
            {
              image: "/img/health-homeopathy-clinic-desk.jpg",
              caption: "HomeoCare Physician Desk",
            },
            {
              image: "/img/health-homeopathy-camp.jpg",
              caption: "Community Preventive Health Camp",
            },
            {
              image: "/img/health-homeopathy-lounge.jpg",
              caption: "Peaceful Clinic Waiting Lounge",
            },
          ],
        },
        {
          slug: "dental",
          name: "Dental",
          icon: "smile",
          tagline: "Arcadia Dental Clinic & Conservative Health Centre",
          summary:
            "Modern restorative dentistry, digital imaging, pediatric dental care, and gentle conservative treatments.",
          description:
            "Equipped with digital radiography and modern operatories, Arcadia Dental Clinic focuses on tooth preservation, painless procedures, prosthetic restorations, and pediatric oral wellness.",
          highlights: [
            "Digital Radiograph & Precision Diagnostics",
            "Conservative & Restorative Procedures",
            "Dedicated Pediatric & Senior Dental Care",
          ],
          image: "/img/health-dental-studio.jpg",
          alt: "Bright modern operatory at Arcadia Dental Clinic",
          gallery: [
            {
              image: "/img/health-dental-studio.jpg",
              caption: "Modern Dental Operatory",
            },
            {
              image: "/img/health-dental-care-senior.jpg",
              caption: "Compassionate Senior Care",
            },
            {
              image: "/img/health-dental-digital-xray.jpg",
              caption: "Digital X-Ray Review",
            },
            {
              image: "/img/health-dental-consultation.jpg",
              caption: "Patient-First Consultation",
            },
            {
              image: "/img/health-dental-checkup.jpg",
              caption: "Comprehensive Oral Checkup",
            },
            {
              image: "/img/health-dental-smile-patient.jpg",
              caption: "Comfortable Treatment Experience",
            },
          ],
        },
        {
          slug: "ayurveda",
          name: "Ayurveda",
          icon: "leaf",
          tagline: "Arcadia Ayurjeevanam — classical & rejuvenative therapies",
          summary:
            "Authentic Panchakarma, joint and spine care, nutritional support, and botanical wellness.",
          description:
            "Guided by experienced Ayurvedic physicians, Arcadia Ayurjeevanam combines pure herbal formulations, therapeutic treatments, nutritional regulation, and serene natural surroundings.",
          highlights: [
            "Panchakarma & Detoxification Therapies",
            "Joint, Spine & Neurological Support",
            "Nutritional & Lifestyle Rejuvenation",
          ],
          image: "/img/health-ayurveda-herbal-garden.jpg",
          alt: "Medicinal plants and herbal garden at Arcadia Ayurjeevanam",
          gallery: [
            {
              image: "/img/health-ayurveda-herbal-garden.jpg",
              caption: "Campus Medicinal Garden",
            },
            {
              image: "/img/health-ayurveda-botanicals.jpg",
              caption: "Fresh Botanical Nursery",
            },
            {
              image: "/img/health-ayurveda-wholesome-dining.jpg",
              caption: "Wholesome Traditional Nutrition",
            },
            {
              image: "/img/health-ayurveda-nature-meal.jpg",
              caption: "Garden Wellness Dining",
            },
            {
              image: "/img/health-ayurveda-wellness-camp.jpg",
              caption: "Community Wellness Outreach",
            },
          ],
        },
        {
          slug: "psychiatry",
          name: "Psychiatry",
          icon: "brain",
          tagline: "Arcadia PsychCare — compassionate mental health & counseling",
          summary:
            "Early intervention, clinical counseling, adolescent guidance, and family emotional support.",
          description:
            "Arcadia PsychCare provides confidential counseling and psychological support for stress, anxiety, depression, learning difficulties, sleep concerns, and family well-being.",
          highlights: [
            "Stress, Anxiety & Sleep Support",
            "Adolescent & Learning Guidance",
            "Family Counseling & Awareness Seminars",
          ],
          image: "/img/health-psychiatry-counseling.jpg",
          alt: "Clinical counseling and family support desk at Arcadia PsychCare",
          gallery: [
            {
              image: "/img/health-psychiatry-counseling.jpg",
              caption: "Interactive Counseling Session",
            },
            {
              image: "/img/health-psychiatry-family-support.jpg",
              caption: "Family & Youth Guidance",
            },
            {
              image: "/img/health-psychiatry-session.jpg",
              caption: "Supportive Evaluation Desk",
            },
            {
              image: "/img/health-psychiatry-group-therapy.jpg",
              caption: "Mindfulness & Group Dialogue",
            },
            {
              image: "/img/health-psychiatry-seminar.jpg",
              caption: "Community Mental Health Seminar",
            },
          ],
        },
      ],
    },
    {
      slug: "education",
      name: "Education",
      shortLabel: "Education",
      icon: "graduation-cap",
      tagline: "Integral learning across academics, sports, arts, and nature.",
      summary:
        "Academic & communication coaching, karate & swimming training, creative arts, and biodiversity workshops.",
      description:
        "Arcadia Edu Zone promotes integral education that nurtures curiosity, confidence, physical discipline, and creative expression in an unhurried green campus.",
      image: "/img/edu-integral-auditorium.jpg",
      alt: "Integral education lecture and seminar at Arcadia Castle",
      contact: {
        eyebrow: "Education Desk",
        title: "Arcadia Edu Zone",
        addressLine1: "Green Garden Avenue, Potta Ashramam Road",
        addressLine2: "Potta P.O., Chalakudy, Kerala",
        phoneDisplay: "+91 95442 13366",
        phoneHref: "tel:+919544213366",
        email: "arcadiahealthsciences@gmail.com",
        hours: "Mon – Sat · 9:00 AM – 6:00 PM",
      },
      innerCategories: [
        {
          slug: "integral-education",
          name: "Integral Education",
          icon: "book-open",
          tagline: "Edu Prime — communication, science & leadership skills",
          summary:
            "Communicative English, personality development, study mentoring, and competitive readiness.",
          description:
            "Designed to build confidence and independent thinking, our Integral Education wing conducts interactive seminars, spoken English workshops, and academic mentoring.",
          highlights: [
            "Communicative English & Public Speaking",
            "Personality & Leadership Development",
            "Academic & Competitive Exam Mentoring",
          ],
          image: "/img/edu-integral-auditorium.jpg",
          alt: "Students attending integral education session in Arcadia hall",
          gallery: [
            {
              image: "/img/edu-integral-auditorium.jpg",
              caption: "Campus Seminar Hall",
            },
            {
              image: "/img/edu-integral-seminar.jpg",
              caption: "Interactive Student Session",
            },
            {
              image: "/img/edu-integral-awards.jpg",
              caption: "Student Merit Recognition",
            },
            {
              image: "/img/edu-integral-workshop.jpg",
              caption: "Youth Dialogue Workshop",
            },
          ],
        },
        {
          slug: "martial-arts-swimming",
          name: "Martial Arts & Swimming",
          icon: "waves",
          tagline: "Karate academy & supervised swimming coaching",
          summary:
            "Structured martial arts discipline and safe swimming camps for children and adults.",
          description:
            "Led by certified instructors in our open-air pavilion and campus pool, learners build strength, water safety, balance, and self-discipline across all age groups.",
          highlights: [
            "Arcadia Karate & Self-Defense Classes",
            "All-Age Supervised Swimming Coaching",
            "Summer Fitness & Youth Camps",
          ],
          image: "/img/edu-karate-academy.jpg",
          alt: "Youth karate training in Arcadia Castle open pavilion",
          gallery: [
            {
              image: "/img/edu-karate-academy.jpg",
              caption: "Arcadia Karate Pavilion",
            },
            {
              image: "/img/edu-karate-training.jpg",
              caption: "Kata & Technique Practice",
            },
            {
              image: "/img/edu-karate-discipline.jpg",
              caption: "Youth Martial Arts Cohort",
            },
            {
              image: "/img/edu-swimming-coaching.jpg",
              caption: "Poolside Swimming Coaching",
            },
            {
              image: "/img/edu-swimming-learners.jpg",
              caption: "Safe Water Confidence Camp",
            },
          ],
        },
        {
          slug: "arts-creative-studio",
          name: "Arts & Creative Studio",
          icon: "palette",
          tagline: "Drawing, painting, music & gallery appreciation",
          summary:
            "Foundational drawing and painting classes, instrumental music, and seasonal campus art exhibitions.",
          description:
            "From beginner sketching and canvas painting to violin, guitar, keyboard, and dance, our creative studio encourages imagination with individual teacher attention.",
          highlights: [
            "Drawing & Painting Foundations",
            "Music Hub (Violin, Guitar, Keyboard)",
            "On-Campus Art Exhibitions",
          ],
          image: "/img/edu-arts-gallery-hall.jpg",
          alt: "Arcadia Castle fine arts exhibition room",
          gallery: [
            {
              image: "/img/edu-arts-gallery-hall.jpg",
              caption: "Arcadia Art Gallery Space",
            },
            {
              image: "/img/edu-arts-exhibition.jpg",
              caption: "Community Painting Exhibition",
            },
            {
              image: "/img/edu-arts-canvas.jpg",
              caption: "Fine Arts Canvas Showcase",
            },
          ],
        },
        {
          slug: "biodiversity-learning",
          name: "Biodiversity Learning",
          icon: "trees",
          tagline: "Outdoor ecology & nature-based field workshops",
          summary:
            "Hands-on environmental literacy, ecosystem restoration talks, and guided botanical walks.",
          description:
            "Turning our living campus into an open classroom, students explore native flora, sustainable water use, and biodiversity conservation firsthand.",
          highlights: [
            "Guided Nature & Botanical Walks",
            "Ecosystem Restoration Workshops",
            "Practical Environmental Stewardship",
          ],
          image: "/img/edu-biodiversity-field-study.jpg",
          alt: "Students studying biodiversity outdoors on Arcadia campus",
          gallery: [
            {
              image: "/img/edu-biodiversity-field-study.jpg",
              caption: "Outdoor Field Study",
            },
            {
              image: "/img/edu-biodiversity-canopy.jpg",
              caption: "Learning Under Green Canopy",
            },
            {
              image: "/img/edu-biodiversity-garden.jpg",
              caption: "Botanical Observation Walk",
            },
          ],
        },
      ],
    },
    {
      slug: "agriculture",
      name: "Agriculture",
      shortLabel: "Agriculture",
      icon: "sprout",
      tagline: "Arcadia Agri Concepts — sustainable cultivation & aquaculture.",
      summary:
        "Freshwater fish farming, organic orchards, medicinal plant nurseries, and living campus ecology.",
      description:
        "Rooted in natural taste and ecological balance, Arcadia Agri Concepts demonstrates practical, chemical-free cultivation across ponds, orchards, and sapling nurseries.",
      image: "/img/agri-aquaculture-harvest.jpg",
      alt: "Freshwater aquaculture harvest at Arcadia Castle farm",
      contact: {
        eyebrow: "Agriculture Desk",
        title: "Arcadia Agri Concepts",
        addressLine1: "Green Garden Avenue, Potta Ashramam Road",
        addressLine2: "Potta P.O., Chalakudy, Kerala",
        phoneDisplay: "+91 95442 13366",
        phoneHref: "tel:+919544213366",
        email: "arcadiahealthsciences@gmail.com",
        hours: "Mon – Sat · 7:30 AM – 5:30 PM",
      },
      innerCategories: [
        {
          slug: "aquaculture",
          name: "Aquaculture",
          icon: "fish",
          tagline: "Clean freshwater pond farming & live harvests",
          summary:
            "Managed freshwater aquaculture ponds producing healthy, farm-fresh fish on campus.",
          description:
            "Our integrated aquaculture tanks maintain balanced water quality and natural feed practices, supplying fresh harvests directly from the campus pond.",
          highlights: [
            "Clean Freshwater Pond Cultivation",
            "Scheduled Farm-Direct Harvests",
            "Integrated Water & Garden Reuse",
          ],
          image: "/img/agri-aquaculture-harvest.jpg",
          alt: "Fresh fish harvest weighed at Arcadia aquaculture unit",
          gallery: [
            {
              image: "/img/agri-aquaculture-harvest.jpg",
              caption: "Fresh Pond Harvest Weighing",
            },
            {
              image: "/img/agri-aquaculture-net.jpg",
              caption: "Live Aquaculture Netting",
            },
          ],
          video: {
            src: "/video/arcadia-aquaculture-pond.mp4",
            poster: "/img/agri-aquaculture-harvest.jpg",
            caption: "Live Aquaculture Harvest at Arcadia Pond",
          },
        },
        {
          slug: "organic-orchards",
          name: "Organic Orchards",
          icon: "apple",
          tagline: "Seasonal tropical fruits & chemical-free vegetables",
          summary:
            "Jackfruit, mango, berries, gourds, and kitchen-garden produce grown naturally.",
          description:
            "Cultivated without synthetic pesticides, our campus orchards yield seasonal fruits and vegetables that also nourish campus gatherings and wellness programs.",
          highlights: [
            "Natural Tropical Fruit Orchards",
            "Trellis Vegetables & Leafy Greens",
            "Compost-Enriched Soil Practices",
          ],
          image: "/img/agri-orchard-harvest.jpg",
          alt: "Fresh fruit harvest in Arcadia organic orchard",
          gallery: [
            {
              image: "/img/agri-orchard-harvest.jpg",
              caption: "Seasonal Fruit Harvest",
            },
            {
              image: "/img/agri-orchard-jackfruit.jpg",
              caption: "Campus Jackfruit Cultivation",
            },
            {
              image: "/img/agri-orchard-vegetables.jpg",
              caption: "Organic Vegetable Trellis",
            },
            {
              image: "/img/agri-orchard-berries.jpg",
              caption: "Homegrown Fruit Picking",
            },
          ],
        },
        {
          slug: "plant-nursery",
          name: "Plant Nursery",
          icon: "flower-2",
          tagline: "Medicinal herbs, fruit saplings & green distribution",
          summary:
            "Healthy potted saplings, Ayurvedic herbs, and ornamental plants prepared for community planting.",
          description:
            "Supporting home gardens and school green drives, our nursery raises resilient fruit, timber, and medicinal saplings suited to Kerala's climate.",
          highlights: [
            "Medicinal & Ayurvedic Herb Saplings",
            "Grafted Fruit & Garden Plants",
            "Community Sapling Distribution",
          ],
          image: "/img/agri-nursery-planting.jpg",
          alt: "Nursery sapling preparation at Arcadia Biodiversity Campus",
          gallery: [
            {
              image: "/img/agri-nursery-planting.jpg",
              caption: "Sapling Care & Potting",
            },
            {
              image: "/img/agri-nursery-inspection.jpg",
              caption: "Nursery Walkthrough",
            },
            {
              image: "/img/agri-nursery-distribution.jpg",
              caption: "Community Sapling Dispatch",
            },
          ],
        },
        {
          slug: "biodiversity-campus",
          name: "Biodiversity Campus",
          icon: "sun",
          tagline: "Eco-landscaping & green stewardship",
          summary:
            "Tree-lined walkways, rainwater harmony, and clean green campus grounds.",
          description:
            "Every corner of Arcadia Castle is maintained as a living green sanctuary supporting birds, pollinators, clean air, and tranquil outdoor spaces.",
          highlights: [
            "Lush Native Tree Cover",
            "Clean Waste & Compost Systems",
            "Restorative Green Walkways",
          ],
          image: "/img/campus-green-avenue.jpg",
          alt: "Lush green garden pathway at Arcadia Castle",
          gallery: [
            {
              image: "/img/campus-green-avenue.jpg",
              caption: "Green Garden Avenue",
            },
            {
              image: "/img/campus-lawn-walkway.jpg",
              caption: "Stone-Paved Lawn Pathway",
            },
            {
              image: "/img/campus-pool-garden.jpg",
              caption: "Garden Courtyard",
            },
          ],
        },
      ],
    },
    {
      slug: "tours-travels",
      name: "Tours & Travels",
      shortLabel: "Tours & Travels",
      icon: "compass",
      tagline: "Campus retreats, study excursions, and curated group journeys.",
      summary:
        "Day retreats at Arcadia grounds, educational coach excursions, and wellness travel coordination.",
      description:
        "Arcadia Tours & Travels organizes refreshing day retreats within our green campus as well as coordinated coach excursions and wellness journeys for families, schools, and community groups.",
      image: "/img/tours-retreat-poolside.jpg",
      alt: "Arcadia poolside retreat and landscaped grounds",
      contact: {
        eyebrow: "Tours & Travels Desk",
        title: "Arcadia Tours & Retreats",
        addressLine1: "Green Garden Avenue, Potta Ashramam Road",
        addressLine2: "Potta P.O., Chalakudy, Kerala",
        phoneDisplay: "+91 95442 13366",
        phoneHref: "tel:+919544213366",
        email: "arcadiahealthsciences@gmail.com",
        hours: "Daily · 8:00 AM – 8:00 PM",
      },
      innerCategories: [
        {
          slug: "campus-retreats",
          name: "Campus Day Retreats",
          icon: "trees",
          tagline: "Poolside leisure, garden dining & evening gatherings",
          summary:
            "Peaceful full-day campus retreats featuring swimming pool access, open-air dining, and evening screenings.",
          description:
            "Ideal for family get-togethers, alumni meets, and wellness day-outs, our campus offers quiet garden lawns, pool access, hall facilities, and wholesome traditional meals.",
          highlights: [
            "Poolside Courtyard & Lawn Access",
            "Traditional Garden Dining",
            "Evening Open-Air Screenings",
          ],
          image: "/img/tours-retreat-poolside.jpg",
          alt: "Poolside leisure retreat at Arcadia Castle",
          gallery: [
            {
              image: "/img/tours-retreat-poolside.jpg",
              caption: "Daytime Poolside Courtyard",
            },
            {
              image: "/img/tours-retreat-evening-cinema.jpg",
              caption: "Evening Poolside Screening",
            },
            {
              image: "/img/tours-retreat-garden-dining.jpg",
              caption: "Outdoor Group Dining",
            },
            {
              image: "/img/campus-pool-evening.jpg",
              caption: "Illuminated Night Pool",
            },
          ],
        },
        {
          slug: "educational-excursions",
          name: "Study Excursions",
          icon: "bus",
          tagline: "Guided coach tours & institutional field visits",
          summary:
            "Organized group travel, student field trips, and comfortable coach coordination.",
          description:
            "We arrange end-to-end itinerary planning, comfortable tourist coaches, and guided educational or cultural outings across Kerala for schools and community groups.",
          highlights: [
            "Coordinated Tourist Coach Transfers",
            "Student & Biodiversity Field Trips",
            "Safe Group Logistics & Hosting",
          ],
          image: "/img/tours-excursion-coach.jpg",
          alt: "Travelers boarding tour coach for Arcadia excursion",
          gallery: [
            {
              image: "/img/tours-excursion-coach.jpg",
              caption: "Group Tour Coach Departure",
            },
            {
              image: "/img/tours-excursion-convoy.jpg",
              caption: "Visitor Fleet Arrival",
            },
            {
              image: "/img/tours-excursion-campus-arrival.jpg",
              caption: "Campus Driveway Welcome",
            },
          ],
        },
        {
          slug: "wellness-journeys",
          name: "Wellness Journeys",
          icon: "map-pin",
          tagline: "Restorative travel paired with nature & care",
          summary:
            "Custom travel assistance connecting Chalakudy campus stays with regional Kerala destinations.",
          description:
            "Tailored for guests visiting Arcadia for Ayurvedic or holistic care, our travel desk coordinates airport pickups, scenic hill or backwater day trips, and calm itineraries.",
          highlights: [
            "Personalized Kerala Day Itineraries",
            "Airport & Rail Transfer Assistance",
            "Calm Nature & Cultural Outings",
          ],
          image: "/img/campus-welcome-gate.jpg",
          alt: "Welcoming garden entrance at Arcadia Castle",
          gallery: [
            {
              image: "/img/campus-welcome-gate.jpg",
              caption: "Warm Campus Arrival",
            },
            {
              image: "/img/campus-courtyard-crowd.jpg",
              caption: "Community Gathering & Hosting",
            },
            {
              image: "/img/campus-clinic-entrance.jpg",
              caption: "Arcadia Main Campus Wing",
            },
          ],
        },
      ],
    },
  ] as MainCategory[],
};
