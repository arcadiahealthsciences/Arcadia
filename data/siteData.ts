export interface InnerCategory {
  slug: string;
  code: string;
  name: string;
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
  index: string;
  name: string;
  shortLabel: string;
  tagline: string;
  summary: string;
  description: string;
  image: string;
  alt: string;
  contact: DivisionContact;
  innerCategories: InnerCategory[];
}

export const siteData = {
  brand: {
    name: "ARCADIA CASTLE",
    shortName: "Arcadia Castle",
    descriptor: "Multi-Sector Enterprise",
    tagline:
      "Thoughtfully structured divisions across healthcare, education, living, and curated lifestyle.",
    email: "hello@arcadiacastle.com",
    phoneDisplay: "+91 98470 00000",
    phoneHref: "tel:+919847000000",
    addressLine1: "Arcadia Castle Atrium, MG Avenue",
    addressLine2: "Kochi, Kerala 682016",
    hours: "Mon – Sat • 9:00 AM – 6:30 PM",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Categories", href: "/categories" },
    { label: "Gallery", href: "/gallery" },
  ],

  hero: {
    eyebrow: "ARCADIA CASTLE • FOUR CORE DIVISIONS",
    headline: "Clarity, Craft & Multi-Category Excellence.",
    subheadline:
      "An integrated group uniting specialized practices in Healthcare, Education, Living & Hospitality, and Lifestyle — designed around calm precision and everyday trust.",
    primaryCta: { label: "Explore Categories", href: "/categories" },
    secondaryCta: { label: "About Arcadia", href: "/about" },
    slides: [
      {
        title: "Arcadia Castle Flagship Atrium",
        category: "Multi-Sector Architecture",
        image:
          "https://images.unsplash.com/photo-1565262353342-6e919eab5b58?auto=format&fit=crop&w=1600&q=85",
        alt: "Minimalist white architectural interior lobby at Arcadia Castle",
      },
      {
        title: "Healthcare & Clinical Precision",
        category: "01 • 4 Specialized Practices",
        image:
          "https://images.unsplash.com/photo-1704455306251-b4634215d98f?auto=format&fit=crop&w=1600&q=85",
        alt: "Bright modern healthcare suite with precision clinical equipment",
      },
      {
        title: "Education & Academic Commons",
        category: "02 • 2 Learning Academies",
        image:
          "https://images.unsplash.com/photo-1533511105234-0029ad9ac542?auto=format&fit=crop&w=1600&q=85",
        alt: "Contemporary multi-level academic library hall",
      },
      {
        title: "Living & Architectural Spaces",
        category: "03 • 2 Hospitality Suites",
        image:
          "https://images.unsplash.com/photo-1553031775-0aaee2273970?auto=format&fit=crop&w=1600&q=85",
        alt: "Clean white geometric interior architecture",
      },
    ],
  },

  overviewMetrics: [
    {
      value: "04",
      label: "Main Categories",
      detail: "Healthcare, Education, Living & Lifestyle",
    },
    {
      value: "10",
      label: "Inner Divisions",
      detail: "Structured 4 • 2 • 2 • 2 across core verticals",
    },
    {
      value: "100%",
      label: "Focused Standards",
      detail: "Unified brand oversight with domain specialists",
    },
    {
      value: "01",
      label: "Connected Desk",
      detail: "Single gateway for consultations & inquiries",
    },
  ],

  about: {
    eyebrow: "ABOUT ARCADIA CASTLE",
    title: "Built on quiet discipline, designed to serve distinct life essentials.",
    lead: "Arcadia Castle brings four independent disciplines together under one transparent roof — allowing families, learners, and organizations to move seamlessly across care, knowledge, spaces, and craft.",
    storyParagraphs: [
      "Every division within Arcadia Castle operates with dedicated specialists while sharing a single standard: uncluttered environments, honest communication, and thoughtful long-term value.",
      "From restorative clinical care in Dental and Homeopathy to structured academic pathways, calm living suites, and mindful design retail, our portfolio is intentionally curated rather than crowded.",
    ],
    founder: {
      name: "Leadership & Stewardship",
      role: "Founder's Note • Arcadia Castle",
      quote:
        "We believe institutions earn lasting trust not through noise, but through clean spaces, attentive specialists, and consistent care in every detail.",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=85",
      alt: "Leadership portrait in a sunlit glass architectural setting",
    },
    pillars: [
      {
        number: "01",
        title: "Clinical & Academic Integrity",
        body: "Evidence-led specialists across healthcare practices and structured mentoring across every educational cohort.",
      },
      {
        number: "02",
        title: "Calm Architectural Environments",
        body: "White-space clarity, natural daylight, and human-centered layouts across our clinics, classrooms, and suites.",
      },
      {
        number: "03",
        title: "Cohesive Multi-Category Access",
        body: "A clear hierarchy of four main categories and ten focused sub-divisions built for effortless discovery.",
      },
    ],
  },

  categories: [
    {
      slug: "healthcare",
      index: "01",
      name: "Healthcare",
      shortLabel: "Healthcare",
      tagline: "Clinical precision paired with calm, patient-first restorative care.",
      summary:
        "Four focused clinical practices spanning Dental Studio, Homeopathy, Diagnostics, and Clinical Wellness.",
      description:
        "Our largest division brings modern dental aesthetics, classical homeopathic care, precision diagnostic screening, and rehabilitative wellness into clean, tranquil clinical settings.",
      image:
        "https://images.unsplash.com/photo-1704455306251-b4634215d98f?auto=format&fit=crop&w=1400&q=85",
      alt: "Modern bright white healthcare clinical interior",
      contact: {
        eyebrow: "DIVISION 01 • HEALTHCARE DESK",
        title: "Arcadia Healthcare Wing",
        addressLine1: "Level 1, Clinical East Wing, Arcadia Castle",
        addressLine2: "MG Avenue, Kochi, Kerala 682016",
        phoneDisplay: "+91 98470 10101",
        phoneHref: "tel:+919847010101",
        email: "healthcare@arcadiacastle.com",
        hours: "Mon – Sat • 8:30 AM – 7:00 PM",
      },
      innerCategories: [
        {
          slug: "dental-studio",
          code: "01.A",
          name: "Dental Studio",
          tagline: "Preventive, restorative & precision smile care",
          summary:
            "Gentle digital dentistry in calm, spotless operatories focused on long-term oral health.",
          description:
            "Designed around low-stress consultations and high-clarity diagnostics, our Dental Studio covers routine hygiene, digital imaging, aligners, implants, and restorative procedures.",
          highlights: [
            "Digital Diagnostics & 3D Smile Planning",
            "Preventive Hygiene & Pain-Managed Procedures",
            "Cosmetic & Restorative Dentistry",
          ],
          image:
            "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85",
          alt: "Modern dental clinic chair and bright treatment studio",
          gallery: [
            {
              image:
                "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85",
              caption: "Primary Dental Operatory",
            },
            {
              image:
                "https://images.unsplash.com/photo-1704455306251-b4634215d98f?auto=format&fit=crop&w=1400&q=85",
              caption: "Minimal Sterile Treatment Room",
            },
          ],
        },
        {
          slug: "homeopathy-clinic",
          code: "01.B",
          name: "Homeopathy Clinic",
          tagline: "Individualized constitutional & botanical care",
          summary:
            "Holistic, classical homeopathic consultations tailored to root-cause balance and gentle recovery.",
          description:
            "Our Homeopathy Clinic takes time for comprehensive case-taking, chronic lifestyle support, family immunity, and thoughtfully prepared remedies in a peaceful environment.",
          highlights: [
            "Individualized Constitutional Assessments",
            "Chronic Allergy, Skin & Respiratory Care",
            "Pediatric & Family Wellness Guidance",
          ],
          image:
            "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1400&q=85",
          alt: "Amber glass homeopathy remedy dropper bottle in natural light",
          gallery: [
            {
              image:
                "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1400&q=85",
              caption: "Classical Apothecary Formulations",
            },
            {
              image:
                "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=1400&q=85",
              caption: "Dedicated Clinical Consultation",
            },
          ],
        },
        {
          slug: "diagnostics-lab",
          code: "01.C",
          name: "Diagnostics & Lab",
          tagline: "Accurate pathology & preventive health screening",
          summary:
            "Rapid, calibrated clinical testing with transparent reporting for physicians and families.",
          description:
            "Equipped for routine blood panels, metabolic profiles, and preventive checkups, our Diagnostics & Lab division prioritizes accuracy, hygiene, and swift digital turnaround.",
          highlights: [
            "Automated Hematology & Biochemistry",
            "Preventive Full-Body Wellness Panels",
            "Clean Sample Collection & Digital Reports",
          ],
          image:
            "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1400&q=85",
          alt: "Clean clinical diagnostics laboratory with specialist",
          gallery: [
            {
              image:
                "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1400&q=85",
              caption: "Automated Testing Suite",
            },
            {
              image:
                "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1400&q=85",
              caption: "Precision Assay Preparation",
            },
          ],
        },
        {
          slug: "clinical-wellness",
          code: "01.D",
          name: "Clinical Wellness & Care",
          tagline: "General medicine, mobility & recovery guidance",
          summary:
            "Structured primary consultations, preventive screenings, and guided recovery programs.",
          description:
            "Connecting outpatient medical care with guided mobility and lifestyle medicine, Clinical Wellness ensures continuity from diagnosis through sustained everyday vitality.",
          highlights: [
            "General Consultation & Vitals Monitoring",
            "Post-Care Mobility & Recovery Plans",
            "Preventive Lifestyle Counseling",
          ],
          image:
            "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=85",
          alt: "Medical stethoscope and modern digital clinical consultation",
          gallery: [
            {
              image:
                "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=85",
              caption: "Integrated Care Coordination",
            },
            {
              image:
                "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=1400&q=85",
              caption: "Specialist Physician Support",
            },
          ],
        },
      ],
    },
    {
      slug: "education",
      index: "02",
      name: "Education",
      shortLabel: "Education",
      tagline: "Focused learning environments designed for clarity and growth.",
      summary:
        "Two dedicated learning pathways covering Academic Excellence and Career & Skill Training.",
      description:
        "Arcadia Castle's Education division supports disciplined scholarship and practical capability — combining quiet architectural study environments with mentored cohorts.",
      image:
        "https://images.unsplash.com/photo-1533511105234-0029ad9ac542?auto=format&fit=crop&w=1400&q=85",
      alt: "Multi-level modern academic library hall",
      contact: {
        eyebrow: "DIVISION 02 • EDUCATION DESK",
        title: "Arcadia Academic Commons",
        addressLine1: "Level 2, Academic Commons, Arcadia Castle",
        addressLine2: "MG Avenue, Kochi, Kerala 682016",
        phoneDisplay: "+91 98470 20202",
        phoneHref: "tel:+919847020202",
        email: "education@arcadiacastle.com",
        hours: "Mon – Sat • 9:00 AM – 6:00 PM",
      },
      innerCategories: [
        {
          slug: "academic-excellence",
          code: "02.A",
          name: "Academic Excellence",
          tagline: "Structured foundations & higher-study mentoring",
          summary:
            "Small-cohort instruction, curated library access, and concept-first academic preparation.",
          description:
            "Built to help students develop genuine subject mastery rather than rote memorization, our Academic Excellence wing offers guided seminars, assessment feedback, and quiet study halls.",
          highlights: [
            "Small-Batch Concept Mastery",
            "Curated Reference Library & Study Halls",
            "Individual Progress Mentorship",
          ],
          image:
            "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1400&q=85",
          alt: "Clean bright modern classroom and study space",
          gallery: [
            {
              image:
                "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1400&q=85",
              caption: "Minimalist Lecture Classroom",
            },
            {
              image:
                "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=85",
              caption: "Arcadia Reference Library",
            },
          ],
        },
        {
          slug: "skill-career-academy",
          code: "02.B",
          name: "Skill & Career Academy",
          tagline: "Applied workshops & modern professional readiness",
          summary:
            "Hands-on certifications, communication labs, and project-based industry training.",
          description:
            "Bridging academic foundations with real-world careers, our Skill & Career Academy conducts collaborative workshops in communication, digital tools, and leadership readiness.",
          highlights: [
            "Hands-On Collaborative Workshops",
            "Portfolio & Career Coaching",
            "Weekend & Modular Certification Tracks",
          ],
          image:
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=85",
          alt: "Collaborative learners in a modern workshop session",
          gallery: [
            {
              image:
                "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=85",
              caption: "Peer Studio & Mentorship",
            },
            {
              image:
                "https://images.unsplash.com/photo-1533511105234-0029ad9ac542?auto=format&fit=crop&w=1400&q=85",
              caption: "Central Knowledge Commons",
            },
          ],
        },
      ],
    },
    {
      slug: "living-hospitality",
      index: "03",
      name: "Living & Hospitality",
      shortLabel: "Hospitality",
      tagline: "Architectural stillness across residences and boutique stays.",
      summary:
        "Two curated spatial verticals offering Boutique Residences and Retreat Suites.",
      description:
        "Guided by natural light, clean geometry, and restorative comfort, our Living & Hospitality division crafts serene residential stays and leisure retreats.",
      image:
        "https://images.unsplash.com/photo-1553031775-0aaee2273970?auto=format&fit=crop&w=1400&q=85",
      alt: "Minimalist white curved architectural building interior",
      contact: {
        eyebrow: "DIVISION 03 • HOSPITALITY DESK",
        title: "Arcadia Living & Residences",
        addressLine1: "Courtyard Pavilion, North Wing, Arcadia Castle",
        addressLine2: "MG Avenue, Kochi, Kerala 682016",
        phoneDisplay: "+91 98470 30303",
        phoneHref: "tel:+919847030303",
        email: "hospitality@arcadiacastle.com",
        hours: "Daily • 8:00 AM – 9:00 PM",
      },
      innerCategories: [
        {
          slug: "boutique-residences",
          code: "03.A",
          name: "Boutique Residences",
          tagline: "Light-filled contemporary suites & quiet living",
          summary:
            "Minimalist residential sanctuaries designed for serene urban and waterside stays.",
          description:
            "Thoughtful natural ventilation, linen textures, and calm neutral interiors create spaces where guests and long-stay residents feel immediately grounded.",
          highlights: [
            "Daylit Minimalist Interiors",
            "Extended-Stay & Executive Comfort",
            "Concierge Housekeeping & Privacy",
          ],
          image:
            "https://images.unsplash.com/photo-1591965293284-79d4586f4520?auto=format&fit=crop&w=1400&q=85",
          alt: "Sunlit minimalist white living space overlooking calm water",
          gallery: [
            {
              image:
                "https://images.unsplash.com/photo-1591965293284-79d4586f4520?auto=format&fit=crop&w=1400&q=85",
              caption: "Daylit Residence Suite",
            },
            {
              image:
                "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1400&q=85",
              caption: "Signature Suite Bedroom",
            },
          ],
        },
        {
          slug: "retreat-leisure-suites",
          code: "03.B",
          name: "Retreat & Leisure Suites",
          tagline: "Restorative hospitality & destination lounges",
          summary:
            "Calm leisure escapes combining open-air decks, warm service, and quiet refinement.",
          description:
            "Crafted for restorative getaways and intimate gatherings, our Retreat Suites blend bespoke hospitality with tranquil poolside and garden courtyards.",
          highlights: [
            "Curated Leisure & Poolside Decks",
            "Private Hosting & Quiet Lounges",
            "Bespoke Hospitality Service",
          ],
          image:
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85",
          alt: "Boutique leisure retreat poolside deck",
          gallery: [
            {
              image:
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85",
              caption: "Outdoor Retreat Courtyard",
            },
            {
              image:
                "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85",
              caption: "Sunlit Timber & Linen Villa",
            },
          ],
        },
      ],
    },
    {
      slug: "lifestyle-craft",
      index: "04",
      name: "Lifestyle & Craft",
      shortLabel: "Lifestyle",
      tagline: "Everyday objects, specialty coffee, and quiet design spaces.",
      summary:
        "Two experiential spaces uniting Artisan Retail & Objects and Specialty Coffee Studio.",
      description:
        "Our Lifestyle & Craft division celebrates tactile materials and slower daily rituals — curating thoughtful design objects alongside calm workspace hospitality.",
      image:
        "https://images.unsplash.com/photo-1766802981819-602e8f93b0de?auto=format&fit=crop&w=1400&q=85",
      alt: "Minimalist architectural gallery and ceramic store",
      contact: {
        eyebrow: "DIVISION 04 • LIFESTYLE DESK",
        title: "Arcadia Lifestyle & Coffee Studio",
        addressLine1: "Ground Atrium Gallery, Arcadia Castle",
        addressLine2: "MG Avenue, Kochi, Kerala 682016",
        phoneDisplay: "+91 98470 40404",
        phoneHref: "tel:+919847040404",
        email: "lifestyle@arcadiacastle.com",
        hours: "Tue – Sun • 9:30 AM – 8:30 PM",
      },
      innerCategories: [
        {
          slug: "artisan-objects-retail",
          code: "04.A",
          name: "Artisan Objects & Retail",
          tagline: "Tactile ceramics, textiles & minimal essentials",
          summary:
            "Gallery-like retail presenting handcrafted ceramics, essentials, and enduring home objects.",
          description:
            "Inspired by minimalist gallery proportions, our retail space showcases small-batch ceramics, natural textiles, and curated everyday pieces selected for longevity.",
          highlights: [
            "Small-Batch Ceramics & Homeware",
            "Natural Textiles & Minimal Apparel",
            "Architectural Gallery Curation",
          ],
          image:
            "https://images.unsplash.com/photo-1766802981819-602e8f93b0de?auto=format&fit=crop&w=1400&q=85",
          alt: "Minimal white architectural boutique displaying ceramics",
          gallery: [
            {
              image:
                "https://images.unsplash.com/photo-1766802981819-602e8f93b0de?auto=format&fit=crop&w=1400&q=85",
              caption: "Gallery Showroom Floor",
            },
            {
              image:
                "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1400&q=85",
              caption: "Curated Textile Capsule",
            },
          ],
        },
        {
          slug: "specialty-coffee-studio",
          code: "04.B",
          name: "Specialty Coffee & Studio",
          tagline: "Pour-over craft & quiet creative seating",
          summary:
            "A serene specialty coffee bar paired with clean acoustic tables for reading and work.",
          description:
            "Designed for focused mornings and unhurried conversations, our Coffee Studio pairs single-origin pour-overs with calm white architectural seating.",
          highlights: [
            "Single-Origin Pour-Over & Espresso Bar",
            "Quiet Reading & Co-Work Tables",
            "Minimalist Acoustic Interior",
          ],
          image:
            "https://images.unsplash.com/photo-1508739826987-b79cd8b7da12?auto=format&fit=crop&w=1400&q=85",
          alt: "Minimalist white workspace desk with pour-over coffee kettle",
          gallery: [
            {
              image:
                "https://images.unsplash.com/photo-1508739826987-b79cd8b7da12?auto=format&fit=crop&w=1400&q=85",
              caption: "Minimal Work & Brew Table",
            },
            {
              image:
                "https://images.unsplash.com/photo-1565262353342-6e919eab5b58?auto=format&fit=crop&w=1400&q=85",
              caption: "Atrium Lounge & Seating",
            },
          ],
        },
      ],
    },
  ] as MainCategory[],
};
