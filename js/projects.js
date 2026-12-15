/* Shared site records. Narrative sections read these strings so copy stays in one place. */

(function (site) {
  const projects = [
    {
      slug: "id-vital",
      title: "Id Vital",
      summary:
        "Healthcare application with personal records, QR scanning, appointments and reminders. Interface design, web, and mobile.",
      categories: ["UI/UX Design", "Web Development", "Mobile Development"],
      stackLabel: "Technologies",
      stack: ["Flutter", "Dart"],
      page: "projects/id-vital.html",
      cover: "assets/images/projects/idvita/cover.png",
      stores: [
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.idvital.idvital&hl=en" },
        { label: "App Store", href: "https://apps.apple.com/dz/app/id-vital/id6753915478" }
      ]
    },
    {
      slug: "id-vital-pro",
      title: "Id Vital Pro",
      summary: "Id Vital Pro. Interface design, web, and mobile.",
      categories: ["UI/UX Design", "Web Development", "Mobile Development"],
      page: "projects/id-vital-pro.html",
      cover: "assets/images/projects/idvital-pro/idvital pro cover.png",
      stores: [
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.idvital.pro&hl=en" },
        { label: "App Store", href: "https://apps.apple.com/dz/app/id-vital-pro/id6753916184" }
      ]
    },
    {
      slug: "errafik",
      title: "Errafik",
      summary: "Errafik. Interface design, web, and mobile.",
      categories: ["UI/UX Design", "Web Development", "Mobile Development"],
      page: "projects/errafik.html",
      cover: "assets/images/projects/errafik/cover.png",
      stores: [
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.eclairetnetservices.errafik&hl=en" },
        { label: "App Store", href: "https://apps.apple.com/dz/app/errafik/id6754685013" }
      ]
    },
    {
      slug: "unac",
      title: "UNAC",
      summary:
        "Business application with communication, live news, agreements and productivity features. Web and mobile are released. The new interface is not in the released app yet.",
      categories: ["Web Development", "Mobile Development"],
      stackLabel: "Technologies",
      stack: ["Flutter", "Dart", "Firebase", "Riverpod"],
      page: "projects/unac.html",
      cover: "assets/images/projects/UNAC/cover.png",
      stores: [
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.unacpn.app" },
        { label: "App Store", href: "https://apps.apple.com/dz/app/unac-pn/id6747297384" }
      ]
    },
    {
      slug: "ikab-facture",
      title: "IKAB Facture",
      summary: "IKAB Facture. Web and mobile.",
      categories: ["Web Development", "Mobile Development"],
      page: "projects/ikab-facture.html",
      cover: "assets/images/projects/ikab facture/cover.png",
      stores: [
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.informatikab.facture" }
      ]
    },
    {
      slug: "previndex",
      title: "Previndex",
      summary: "A family of applications covering interface design, web, and mobile.",
      categories: ["UI/UX Design", "Web Development", "Mobile Development"],
      page: "projects/previndex.html",
      cover: "assets/images/projects/previndex/hero-section-img.avif",
      apps: [
        {
          title: "Terrain",
          stores: [
            { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.previndex.terrain" },
            { label: "App Store", href: "https://apps.apple.com/dz/app/previndex-terrain/id6804715251" }
          ]
        },
        {
          title: "Rondier",
          stores: [
            { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.previndex.rondier" },
            { label: "App Store", href: "https://apps.apple.com/dz/app/previndex-rondier/id6767240292" }
          ]
        },
        {
          title: "Dati",
          stores: [
            { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.previndex.dati" },
            { label: "App Store", href: "https://apps.apple.com/dz/app/previndex-dati/id6776602615" }
          ]
        },
        {
          title: "Contrôle Qualité",
          stores: [
            { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.previndex.control" },
            { label: "App Store", href: "https://apps.apple.com/dz/app/previndex-contr%C3%B4le-qualit%C3%A9/id6761522499" }
          ]
        },
        {
          title: "Planification",
          note: "Not submitted yet."
        }
      ]
    },
    {
      slug: "advanced-med-pharma",
      title: "Advanced Med Pharma",
      summary:
        "Advanced Med Pharma helps pharmaceutical and medical device companies navigate regulatory approvals in Algeria and the MENA region.",
      categories: ["UI/UX Design", "Web Development"],
      page: "projects/advanced-med-pharma.html",
      cover: "assets/images/projects/AMP/cover.png",
      stores: [
        { label: "Website", href: "https://advancedpharma-dz.com/en" }
      ]
    },
    {
      slug: "linktopharma",
      title: "LinkToPharma",
      summary:
        "LinkToPharma brings buyers, project owners, manufacturers, suppliers, and specialized service providers together on one dedicated B2B platform.",
      categories: ["UI/UX Design", "Web Development"],
      page: "projects/linktopharma.html",
      cover: "assets/images/projects/linktopharma/001.png",
      stores: [
        { label: "Website", href: "https://www.linktopharma.com/" }
      ]
    }
  ];

  function project(slug) {
    return projects.find(function (item) {
      return item.slug === slug;
    }) || null;
  }

  function adjacent(slug) {
    const index = projects.findIndex(function (item) {
      return item.slug === slug;
    });
    if (index === -1) {
      return { previous: null, next: null };
    }
    const last = projects.length - 1;
    return {
      previous: projects[index === 0 ? last : index - 1],
      next: projects[index === last ? 0 : index + 1]
    };
  }

  site.meta = {
    name: "Kouider-Bouabdallah Zouhir",
    mark: "KOUIDER ZOUHIR",
    location: "Constantine, Algeria",
    email: "zouhir.kba@gmail.com",
    roles: ["UI/UX Designer", "Flutter Mobile Developer", "Front-End Developer"],
    degree: "Computer Science Master's degree",
    portrait: "assets/images/portrait.svg",
    positioning:
      "I design and build digital experiences, bridging the gap between design and development.",
    socials: [
      { label: "Email", href: "mailto:zouhir.kba@gmail.com" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/kouider-bouabdallah-zouhir-75382a19a/" },
      { label: "GitHub", href: "https://github.com/KBZouhir" },
      { label: "Behance", href: "" }
    ]
  };

  site.nav = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Expertise", href: "#expertise" },
    { label: "Contact", href: "#contact" }
  ];

  site.copy = {
    greeting: "Hi, I'm",
    heroTitle: "I DESIGN. I BUILD. I BRING IDEAS TO LIFE.",
    heroText:
      "I'm a multidisciplinary designer and developer creating intuitive interfaces and functional digital experiences for web and mobile.",
    about:
      "Hey, I'm Zouhir — a multidisciplinary designer and developer. I bridge the gap between visual design and technical implementation. I don't just design interfaces; I bring them to life through web and mobile development.",
    aboutFacts: [
      "UI/UX design background",
      "Professional Flutter experience",
      "Front-end development experience",
      "Computer Science Master's degree"
    ],
    workHeading: "Masterpiece Projects",
    contactHeading: "Have an idea? Let's bring it to life.",
    contactText:
      "Whether it's a mobile application, a website, or a digital product, I'm always interested in meaningful projects and collaborations."
  };

  site.cta = {
    explore: "Explore My Work",
    talk: "Let's Talk",
    moreAbout: "More About Me",
    viewWork: "View My Work",
    start: "Start a Project",
    email: "Email Me"
  };

  site.marquee = [
    "UI/UX Design",
    "Flutter Development",
    "Web Development",
    "Digital Products"
  ];

  site.expertise = [
    {
      id: "design",
      title: "UI/UX Design",
      skills: [
        "User Interface Design",
        "User Experience",
        "Wireframing",
        "Prototyping",
        "Design Systems",
        "Figma"
      ]
    },
    {
      id: "mobile",
      title: "Mobile Development",
      skills: ["Flutter", "Dart", "Java", "Kotlin", "Firebase", "REST APIs", "State Management"]
    },
    {
      id: "web",
      title: "Web Development",
      skills: ["JavaScript", "Vue.js", "Nuxt.js", "HTML", "CSS", "Responsive Interfaces"]
    }
  ];

  site.experience = [
    {
      role: "Product Designer",
      org: "INFORMATIKAB",
      start: "September 2024",
      end: "September 2026"
    },
    {
      role: "Flutter & Front-End Developer",
      org: "INFORMATIKAB",
      start: "January 2021",
      end: "September 2024"
    },
    {
      role: "Freelance Flutter & Front-End Developer",
      org: "",
      start: "August 2020",
      end: "January 2021"
    }
  ];

  site.technologies = {
    design: ["Figma", "Adobe XD"],
    mobile: ["Flutter", "Dart", "Java", "Kotlin", "Firebase"],
    web: ["JavaScript", "Vue.js", "Nuxt.js", "HTML", "CSS"]
  };

  site.projects = projects;
  site.project = project;
  site.adjacent = adjacent;
})(window.Site = window.Site || {});
