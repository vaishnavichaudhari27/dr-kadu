/**
 * Verified clinic information, treatments, biography, and patient reviews
 * sourced directly from https://punedentalcare.com/
 */

export const CLINIC_INFO = {
  name: "Dr. Kadu's Dental & Orthodontic Clinic",
  shortNameLine1: "Dr. Kadu's Dental",
  shortNameLine2: "& Orthodontic Clinic",
  footerNameLine1: "DR. KADU DENTAL",
  footerNameLine2: "& ORTHODONTIC CLINIC",
  locationTag: "Viman Nagar, Pune",
  phonePrimary: "+91-96238 91893",
  phonePrimaryHref: "tel:+919623891893",
  phoneSecondary: "+91-020 2663 2277",
  phoneSecondaryHref: "tel:+9102026632277",
  whatsappNumber: "919623891893",
  emailHeader: "info@punedentalcare.com",
  emailFooter: "drpriti_dwid@yahoo.co.in",
  timings: "Mon - Sun: 10:30am – 2:30pm, 5:30pm – 9pm",
  address:
    "Flat No. 103, Second Floor, Lunkad Plaza, Near P.N. Gadgil, Near Telephone Exchange, Clover Park, Viman Nagar, Pune, Maharashtra - 411014",
  socials: {
    facebook: "https://www.facebook.com/drkadudental/",
    linkedin: "https://www.linkedin.com/in/dr-preeti-kadu-7a2859126/",
    instagram: "https://www.instagram.com/kadudentalclinic/",
    youtube: "https://www.youtube.com/channel/UCn7PS3Hp89dNNLsirdP-wSA",
  },
  logo: "/dental-assets/kd-logo-original.jpg",
};

export const HERO_DATA = {
  eyebrow: "EXPERT DENTAL & ORTHODONTIC CARE",
  titleLine1: "Transforming",
  titleLine2: "Smiles with",
  titleLine3Before: "Advanced",
  titleLine3Red: "Dentistry",
  subtitle:
    "Personalized, Safe and Advanced Dental Care for the Whole Family in Viman Nagar, Pune.",
  features: [
    { id: "team", line1: "Expert", line2: "Dental Team" },
    { id: "tech", line1: "Advanced", line2: "Technology" },
    { id: "care", line1: "Personalized", line2: "Treatment" },
  ],
  doctorName: "Dr. Preeti Kadu",
  doctorTitle: "Cosmetic / Aesthetic Dentist",
  doctorBadge: "16+ Years of Experience",
  doctorImage: "/dental-assets/dr-preeti-kadu-original.jpg",
};

export const HERO_QUICK_SERVICES = [
  {
    id: "orthodontic-treatment",
    title: "Orthodontic",
    line2: "Treatment",
    subtitle: "(Braces & Aligners)",
    image: "/dental-assets/treatment-orthodontic.png",
    icon: "/dental-assets/icon-braces.png",
  },
  {
    id: "dental-implants",
    title: "Dental",
    line2: "Implants",
    subtitle: "",
    image: "/dental-assets/treatment-implants.png",
    icon: "/dental-assets/icon-implant.png",
  },
  {
    id: "root-canal-treatment",
    title: "Root Canal",
    line2: "Treatment",
    subtitle: "(RCT)",
    image: "/dental-assets/treatment-rct.png",
    icon: "/dental-assets/icon-tooth.png",
  },
  {
    id: "clear-aligners",
    title: "Clear",
    line2: "Aligners",
    subtitle: "",
    image: "/dental-assets/clear-aligner-3d.png",
    icon: "/dental-assets/icon-braces.png",
  },
  {
    id: "cosmetic-dentistry",
    title: "Cosmetic",
    line2: "Dentistry",
    subtitle: "(Smile Makeover)",
    image: "/dental-assets/treatment-cosmetic.png",
    icon: "/dental-assets/icon-tooth-sparkle.png",
  },
];

export const CLINIC_STATS = [
  {
    id: "experience",
    target: 16,
    suffix: "+",
    decimals: 0,
    label: "Years of Experience",
    icon: "/dental-assets/icon-calendar.png",
  },
  {
    id: "rating",
    target: 4.6,
    suffix: "",
    decimals: 1,
    hasStar: true,
    label: "Rating on Google",
    icon: "/dental-assets/icon-google.png",
  },
  {
    id: "patients",
    target: 6000,
    suffix: "+",
    decimals: 0,
    formatLocale: true,
    label: "Patients Treated",
    icon: "/dental-assets/icon-patients.png",
  },
];

export const HOME_TREATMENTS = [
  {
    id: "orthodontic-treatment",
    title: "Orthodontic Treatment",
    subtitle: "(Braces & Aligners)",
    image: "/dental-assets/treatment-orthodontic.png",
    icon: "/dental-assets/icon-braces.png",
    shortDesc:
      "Most advanced orthodontic care including ceramic, metal, and self-ligating Damon braces.",
    fullDesc:
      "Dr. Kadu's Orthodontic And Dental Clinic specializes in correcting crooked teeth, bite alignment, and jaw harmony using modern metal braces, aesthetic ceramic braces, self-ligating Damon systems, and Clear Path / Invisalign clear aligners.",
  },
  {
    id: "dental-implants",
    title: "Dental Implants",
    subtitle: "",
    image: "/dental-assets/treatment-implants.png",
    icon: "/dental-assets/icon-implant.png",
    shortDesc:
      "Team of highly experienced implantologists delivering natural, permanent tooth replacements.",
    fullDesc:
      "Missing teeth are restored with precision titanium implants and Nobel Biocare systems that look, feel, and function like natural teeth while preserving jawbone strength.",
  },
  {
    id: "root-canal-treatment",
    title: "Root Canal Treatment",
    subtitle: "(RCT)",
    image: "/dental-assets/treatment-rct.png",
    icon: "/dental-assets/icon-tooth.png",
    shortDesc:
      "Painless root canal treatment with advanced endodontic technology and specialist care.",
    fullDesc:
      "Comfortable, virtually painless single-sitting and multi-sitting root canal procedures performed by experienced endodontists using digital apex locators and rotary instrumentation.",
  },
  {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    subtitle: "",
    image: "/dental-assets/treatment-whitening.png",
    icon: "/dental-assets/icon-tooth-sparkle.png",
    shortDesc:
      "Get your whitest smile safely using laser-activated in-office teeth brightening.",
    fullDesc:
      "Brighten teeth by 3 to 8 shades in a single 30–60 minute visit with laser-assisted whitening designed to minimize sensitivity and maximize brilliance.",
  },
  {
    id: "dental-veneers",
    title: "Dental Veneers",
    subtitle: "",
    image: "/dental-assets/treatment-veneers.png",
    icon: "/dental-assets/icon-tooth.png",
    shortDesc:
      "Custom porcelain veneers crafted to refine tooth shape, shade, and symmetry.",
    fullDesc:
      "Ultra-thin aesthetic porcelain laminates and composite veneers tailored to mask gaps, chips, and deep discoloration for a balanced, camera-ready smile.",
  },
  {
    id: "dental-crowns-bridges",
    title: "Dental Crowns & Bridges",
    subtitle: "",
    image: "/dental-assets/treatment-crowns.png",
    icon: "/dental-assets/icon-implant.png",
    shortDesc:
      "Durable zirconia and all-ceramic crowns & bridges restoring bite strength.",
    fullDesc:
      "Precision-fitted ceramic and zirconia crowns and dental bridges designed to protect weakened teeth and bridge missing tooth spaces seamlessly.",
  },
  {
    id: "dentures",
    title: "Dentures",
    subtitle: "(Complete & Partial)",
    image: "/dental-assets/treatment-dentures.png",
    icon: "/dental-assets/icon-patients.png",
    shortDesc:
      "Comfortable complete and partial dentures engineered for natural speech and chewing.",
    fullDesc:
      "Custom-contoured complete, partial, and implant-supported dentures built for secure fit, facial support, and effortless daily comfort.",
  },
  {
    id: "wisdom-tooth-extraction",
    title: "Wisdom Tooth Extraction",
    subtitle: "",
    image: "/dental-assets/treatment-wisdom.png",
    icon: "/dental-assets/icon-tooth.png",
    shortDesc:
      "Painless wisdom tooth removal and surgical impactions by oral surgery experts.",
    fullDesc:
      "Safe, gentle surgical extraction of impacted or painful third molars under strict sterilization and soothing pain-management protocols.",
  },
  {
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    subtitle: "(Smile Makeover)",
    image: "/dental-assets/treatment-cosmetic.png",
    icon: "/dental-assets/icon-tooth-sparkle.png",
    shortDesc:
      "Personalized smile designing combining aesthetics, alignment, and whitening.",
    fullDesc:
      "Comprehensive aesthetic dentistry including smile designing, cosmetic bonding, inlays/onlays, and tooth jewellery customized to your facial features.",
  },
  {
    id: "laser-dentistry",
    title: "Laser Dentistry",
    subtitle: "",
    image: "/dental-assets/treatment-laser.png",
    icon: "/dental-assets/icon-laser.png",
    shortDesc:
      "No injection, no drills, no cut — precise soft-tissue care with Sol Dental Laser.",
    fullDesc:
      "Minimally invasive dental laser surgeries, gum contouring, laser curettage, and frenectomy procedures with faster healing and minimal discomfort.",
  },
];

export const ALL_CLINIC_TREATMENTS = [
  "Orthodontic (Braces) Treatment",
  "Wisdom Tooth Extraction",
  "Advance Ceramic & Metal Braces",
  "Self Ligating Braces (Damon's Braces)",
  "Laser Dentistry",
  "Dental Implant",
  "Invisalign / Clear Aligner Treatment",
  "Teeth Whitening",
  "Root Canal Treatment",
  "Child Dental Treatment",
  "Smile Designing",
  "Cosmetic Dentistry",
  "Dental Crowns, Bridges & Dentures",
  "Gum Treatment",
  "Oral Surgery",
  "Tooth Jewellery",
];

export const DOCTOR_PROFILE = {
  eyebrow: "MEET OUR DOCTOR",
  name: "Dr. Preeti Kadu",
  role: "Cosmetic / Aesthetic Dentist",
  shortBio:
    "Dr. Preeti Kadu is the founder and chief dentist of Dr. Kadu's Orthodontic & Dental Clinic with more than 16 years of dental practice experience. She specializes in Orthodontics and uses the latest technology including Dental Laser. She is a certified Clear Path (Clear Aligner) Practitioner and a member of the Pune East Indian Dental Association.",
  extendedBio: [
    "After obtaining her dental license, Dr. Preeti Kadu worked at A.C.P.M. Dental College, Dhule and Rangoonwala Dental College, Pune for several years before moving to Nagpur for specialized training in Orthodontics and cross-training across allied dental disciplines.",
    "In 2009, she established Dr. Kadu's Orthodontic & Dental Clinic in Pune, growing it into a trusted, state-of-the-art multi-specialty center in Viman Nagar equipped with Dental Laser technology, Damon Self-Ligating Braces, and Nobel Biocare implant systems.",
    "Known for her calm, perfectionist diagnostic approach and gentle chairside manner, she believes in explaining every treatment plan transparently so families feel comfortable at every visit.",
  ],
  highlights: [
    "16+ Years of Clinical Experience",
    "Certified Clear Path (Clear Aligner) Practitioner",
    "Member, Pune East Indian Dental Association",
    "Specialist in Orthodontics, Aesthetic & Laser Dentistry",
  ],
};

export const PATIENT_TESTIMONIALS = [
  {
    id: 4,
    name: "Shanu Thakur",
    rating: 5,
    quote:
      "I am a person who is scared of treatments so much, but being treated by her was the best thing. It was a painless treatment even during my frenectomy surgery, with zero pain. They have all the latest machines for everything. Trust her and she will make your smile perfect.",
  },
  {
    id: 1,
    name: "Ratna Prabha Bhairagond",
    rating: 5,
    quote:
      "The BEST dentist in Pune. Experienced and professional. Very calm and friendly doctor. 5-Star Experience. Affordable, worth every penny.",
  },
  {
    id: 2,
    name: "Sarika Waghchaure",
    rating: 5,
    quote:
      "It was a great experience to be treated by Dr. Kadu! She has wide experience in dental diagnosis and being a perfectionist does not rush to treat unless proper diagnosis is done. Her procedures are engaging and virtually pain free. The ambience of the clinic is sophisticated and very neat.",
  },
  {
    id: 3,
    name: "Prachi Cute",
    rating: 5,
    quote:
      "I had done my braces treatment and fixed retainer done at this clinic and I am very happy with the result I got from treatment. Dr. Kadu is the best dentist I have ever met.",
  },
  {
    id: 5,
    name: "Rashi Baskiyar",
    rating: 5,
    quote:
      "I took my eldest daughter for orthodontic treatment. Her braces were removed and she now has a perfect smile. We strongly recommend Dr. Preeti Kadu to anyone wanting orthodontic treatment for themselves or their children. She is a very good Orthodontist and very personable.",
  },
  {
    id: 6,
    name: "Gaurav",
    rating: 5,
    quote:
      "Dr. Kadu is an excellent doctor. I have done my root canal treatment and it was totally painless. I have also corrected my teeth with clear aligners and I am very happy with the results.",
  },
];

export const NAV_ITEMS = [
  { label: "Home", href: "#hero", id: "hero" },
  { label: "About", href: "#doctor", id: "doctor" },
  { label: "Treatments", href: "#treatments", id: "treatments", hasDropdown: true },
  { label: "Blog", href: "#treatments", id: "blog" },
  { label: "News", href: "#doctor", id: "news" },
  { label: "Events", href: "#doctor", id: "events" },
  { label: "Smile Gallery", href: "#treatments", id: "gallery" },
  { label: "Testimonial", href: "#testimonials", id: "testimonials" },
  { label: "Contact", href: "#footer", id: "footer" },
];
