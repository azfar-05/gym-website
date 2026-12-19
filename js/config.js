/*
  =====================================================================
  GYM CONFIG — the only file you need to edit for a new gym.
  =====================================================================
  Everything gym-specific lives here: name, contact details, colours,
  plans, timetable, trainers, photos, testimonials, FAQs and hours.
  index.html and js/main.js read from this object and build the page.

  Tips:
  - Phone numbers for WhatsApp: digits only, with country code, no "+"
    (e.g. "919876543210").
  - Times: use 12-hour format, e.g. "6:30 AM".
  - Images: put the file in /images and write its path, e.g.
    "images/trainer-1.jpg". Leave as "" to show a styled placeholder.
*/

const CONFIG = {
  // ---------- Basic details ----------
  gym: {
    name: "Iron Forge Fitness",
    // Shown in the navbar logo: first part plain, second part in accent colour.
    logoText: ["Iron", "Forge"],
    tagline: "Strength training & group classes in Mangaluru",
    city: "Mangaluru",
    pageTitle: "Gym Website Demo | Zyke Dev",
    metaDescription:
      "Demo gym website with membership plans, class timetable, trainers and free-trial booking on WhatsApp. Built by Zyke Dev.",
  },

  // ---------- Colours (dark theme + one accent) ----------
  theme: {
    accent: "#ff6b1a", // main orange
    accentStrong: "#ff8a45", // lighter shade used for hovers/glows
    background: "#0b0b0d",
    surface: "#141417", // cards
  },

  // ---------- Contact ----------
  contact: {
    // PLACEHOLDER — replace with the gym's real WhatsApp number.
    whatsapp: "910000000000",
    phoneDisplay: "+91 00000 00000",
    email: "hello@example.com",
    instagram: "ironforge.demo", // without the @
    addressLines: [
      "1st Floor, Sample Building",
      "Placeholder Road",
      "Mangaluru, Karnataka 575001",
    ],
    // Paste the gym's "Share > Copy link" URL from Google Maps here.
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mangaluru%2C+Karnataka",
  },

  // Prefilled WhatsApp messages. {gym} and {plan} are replaced automatically.
  messages: {
    general: "Hi {gym}! I'd like to know more about your memberships.",
    plan: "Hi {gym}! I'm interested in the {plan} plan. Please share the details.",
  },

  // ---------- Hero ----------
  hero: {
    eyebrow: "Mangaluru's home of strength",
    // Each item is one line of the headline. The line with highlight: true
    // is shown in the accent colour.
    headline: [
      { text: "Forge your" },
      { text: "strongest", highlight: true },
      { text: "self." },
    ],
    subtext:
      "Serious equipment, coaches who know your name, and classes that push you further. Your first class is on us.",
    primaryButton: "Join now",
    secondaryButton: "Free trial class",
    image: "images/hero.jpg",
    imagePosition: "center 65%",
  },

  // ---------- Stats strip (fictional demo numbers) ----------
  stats: [
    { value: 1200, suffix: "+", label: "Members" },
    { value: 12, suffix: "", label: "Expert trainers" },
    { value: 6, suffix: "", label: "Years strong" },
    { value: 40, suffix: "+", label: "Classes per week" },
  ],

  // ---------- Membership plans (prices in ₹) ----------
  plans: [
    {
      name: "Monthly",
      price: 1999,
      period: "/ month",
      note: "Flexible, no long commitment",
      features: [
        "Full gym floor access",
        "Locker & shower access",
        "2 group classes per week",
        "Fitness assessment",
      ],
    },
    {
      name: "Quarterly",
      price: 4999,
      period: "/ 3 months",
      note: "Works out to ₹1,666 / month",
      popular: true,
      features: [
        "Everything in Monthly",
        "Unlimited group classes",
        "Personalised workout plan",
        "Monthly progress check-in",
      ],
    },
    {
      name: "Yearly",
      price: 14999,
      period: "/ year",
      note: "Works out to ₹1,250 / month",
      features: [
        "Everything in Quarterly",
        "4 personal training sessions",
        "Basic diet guidance",
        "2 weeks membership freeze",
      ],
    },
  ],

  // ---------- Weekly class timetable ----------
  // Keys must be: Mon, Tue, Wed, Thu, Fri, Sat, Sun
  timetable: {
    Mon: [
      { time: "6:00 AM", name: "Strength Foundations", trainer: "Rohan", duration: "60 min" },
      { time: "7:30 AM", name: "HIIT Burn", trainer: "Sneha", duration: "45 min" },
      { time: "6:00 PM", name: "Functional Fitness", trainer: "Arjun", duration: "60 min" },
      { time: "7:30 PM", name: "Zumba", trainer: "Sneha", duration: "45 min" },
    ],
    Tue: [
      { time: "6:00 AM", name: "Mobility & Core", trainer: "Arjun", duration: "45 min" },
      { time: "7:30 AM", name: "Powerlifting Basics", trainer: "Rohan", duration: "60 min" },
      { time: "6:30 PM", name: "HIIT Burn", trainer: "Sneha", duration: "45 min" },
    ],
    Wed: [
      { time: "6:00 AM", name: "Strength Foundations", trainer: "Rohan", duration: "60 min" },
      { time: "7:30 AM", name: "Yoga Flow", trainer: "Sneha", duration: "60 min" },
      { time: "6:00 PM", name: "Functional Fitness", trainer: "Arjun", duration: "60 min" },
      { time: "7:30 PM", name: "Boxing Conditioning", trainer: "Arjun", duration: "45 min" },
    ],
    Thu: [
      { time: "6:00 AM", name: "Mobility & Core", trainer: "Arjun", duration: "45 min" },
      { time: "7:30 AM", name: "Powerlifting Basics", trainer: "Rohan", duration: "60 min" },
      { time: "6:30 PM", name: "Zumba", trainer: "Sneha", duration: "45 min" },
    ],
    Fri: [
      { time: "6:00 AM", name: "Strength Foundations", trainer: "Rohan", duration: "60 min" },
      { time: "7:30 AM", name: "HIIT Burn", trainer: "Sneha", duration: "45 min" },
      { time: "6:00 PM", name: "Boxing Conditioning", trainer: "Arjun", duration: "45 min" },
    ],
    Sat: [
      { time: "7:00 AM", name: "Bootcamp", trainer: "Arjun", duration: "75 min" },
      { time: "9:00 AM", name: "Yoga Flow", trainer: "Sneha", duration: "60 min" },
      { time: "5:30 PM", name: "Open Lifting Clinic", trainer: "Rohan", duration: "90 min" },
    ],
    Sun: [
      { time: "8:00 AM", name: "Community Run & Stretch", trainer: "All coaches", duration: "60 min" },
    ],
  },

  // ---------- Trainers ----------
  trainers: [
    {
      name: "Rohan Shetty",
      role: "Head Strength Coach",
      bio: "Specialises in powerlifting and helping beginners lift with confident, safe technique.",
      specialties: ["Powerlifting", "Strength"],
      image: "images/trainer-1.jpg",
      imageAlt: "Rohan Shetty holding a pair of hex dumbbells on the gym floor",
      imagePosition: "center 18%",
    },
    {
      name: "Sneha D'Souza",
      role: "Group Classes Lead",
      bio: "High-energy HIIT, Zumba and yoga sessions that make showing up the easy part.",
      specialties: ["HIIT", "Zumba", "Yoga"],
      image: "",
    },
    {
      name: "Arjun Kamath",
      role: "Functional & Boxing Coach",
      bio: "Builds real-world strength, mobility and conditioning with functional and boxing drills.",
      specialties: ["Functional", "Boxing", "Mobility"],
      image: "images/trainer-3.jpg",
      imageAlt: "Arjun Kamath in a black cap holding dumbbells near the cable rack",
      imagePosition: "center 20%",
    },
  ],

  // ---------- Gallery (6 slots) ----------
  gallery: [
    { label: "Free weights floor", alt: "Close-up of cast-iron weight plates racked beside a flat bench", image: "images/gallery-1.jpg", position: "center center" },
    { label: "Squat racks", alt: "Power rack with adjustable bench, barbell plates and a dumbbell rack behind", image: "images/gallery-2.jpg", position: "center 45%" },
    { label: "Group class studio", alt: "Coach spotting a lifter during an incline dumbbell bench press", image: "images/gallery-3.jpg", position: "center 12%" },
    { label: "Cardio zone", alt: "Stationary bikes lined up on the cardio floor", image: "images/gallery-4.jpg", position: "center 55%" },
    { label: "Boxing corner", alt: "Rack of medicine balls, lifting belts, bumper plates and ergometers in the conditioning bay", image: "images/gallery-5.jpg", position: "center 50%" },
    { label: "Locker rooms", alt: "Athlete focusing before a lift on the strength floor", image: "images/gallery-6.jpg", position: "center 20%" },
  ],

  // ---------- Testimonials (demo content) ----------
  testimonials: [
    {
      quote:
        "I'd never touched a barbell before. Six months in, I'm deadlifting more than I thought possible and the coaches still check my form every session.",
      name: "Priya N.",
      detail: "Member for 6 months",
    },
    {
      quote:
        "The evening HIIT and boxing classes are the best part of my day. Great energy, clean equipment and no one makes you feel like a beginner.",
      name: "Karthik R.",
      detail: "Member for 1 year",
    },
    {
      quote:
        "Flexible timings fit my shift work, and the personalised plan actually got me results. Lost 9 kg and feel stronger than ever.",
      name: "Fathima S.",
      detail: "Member for 8 months",
    },
  ],

  // ---------- Free trial form ----------
  trial: {
    heading: "Book your free trial class",
    subtext:
      "Fill in your details and we'll confirm your slot on WhatsApp. No payment, no pressure.",
    timeSlots: ["Morning (6 AM – 10 AM)", "Evening (5 PM – 9 PM)"],
    goals: ["Lose weight", "Build muscle", "Get fitter overall", "Just exploring"],
  },

  // ---------- FAQs ----------
  faqs: [
    {
      q: "Is the trial class really free?",
      a: "Yes. Your first group class is completely free, with no payment details needed. Just book on WhatsApp and show up.",
    },
    {
      q: "I'm a complete beginner. Is that okay?",
      a: "Absolutely. Most of our members started as beginners. A coach will show you around and help you start at the right level.",
    },
    {
      q: "What should I bring?",
      a: "Comfortable workout clothes, indoor shoes, a water bottle and a small towel. Lockers and showers are available.",
    },
    {
      q: "Can I pause my membership?",
      a: "Yearly members can freeze their membership for up to 2 weeks. Message us on WhatsApp and we'll set it up.",
    },
    {
      q: "Do you offer personal training?",
      a: "Yes. Personal training is available as an add-on to any plan, and the Yearly plan includes 4 sessions.",
    },
  ],

  // ---------- Opening hours (12-hour format) ----------
  hours: [
    { days: "Monday – Friday", time: "5:30 AM – 10:00 PM" },
    { days: "Saturday", time: "6:00 AM – 9:00 PM" },
    { days: "Sunday", time: "7:00 AM – 12:00 PM" },
  ],

  // ---------- Footer demo credit ----------
  credit: {
    text: "Demo website by Zyke Dev",
    linkText: "Want one for your gym?",
    // PLACEHOLDER — replace with your own WhatsApp number (digits only).
    whatsapp: "910000000000",
    message: "Hi Zyke Dev! I saw your gym demo website and I'd like one for my gym.",
  },
};
