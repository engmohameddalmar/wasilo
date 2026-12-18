

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export const Footnav = [
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/projects", label: "Projects" },
  { href: "/affiliate", label: "Affiliate" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];

/* ------------------------------------------------------------------ */
/* Sectors we serve (business plan: "Target customers")                */
/* ------------------------------------------------------------------ */



/* ------------------------------------------------------------------ */
/* Services (business plan: "Services offered")                        */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Portfolio                                                           */
/* ------------------------------------------------------------------ */





export const site = {
  name: "Wasilo Digital",
  tagline: "Software development and digital solutions agency based in Somalia.",
  location: "Based in Somalia",
  mission:
    "To help businesses and organizations operate more efficiently through reliable, affordable, and practical digital solutions.",
  vision:
    "To become a trusted software solutions provider in Somalia and eventually an internationally recognized software company.",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "252000000000",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "hello@wasilo.digital",
};


// Used by Footer.tsx. Edit freely.
export const Footernav = [...Footnav];

/* ------------------------------------------------------------------ */
/* Sectors we serve (business plan: "Target customers")                */
/* ------------------------------------------------------------------ */

export type NicheId = "finance" | "education" | "business" | "health" | "hospitality" | "logistics";

export const niches: {
  id: NicheId;
  name: string;
  who: string;
  line: string;
  solutions: string[];
  rgb: string;
}[] = [
  {
    id: "education",
    name: "Education",
    who: "Schools, academies and universities",
    line: "Systems that handle students, registration, attendance, fees and exams, so staff spend less time on paperwork.",
    solutions: ["School Management System", "Student Registration System", "School and academy websites"],
    rgb: "245 158 11",
  },
  {
    id: "business",
    name: "Business & Finance",
    who: "SMEs, companies, shops and distributors",
    line: "Accounting, payroll and stock tools that keep money, people and products organized in one place.",
    solutions: ["Accounting System", "HR & Payroll System", "Inventory & POS System"],
    rgb: "14 165 233",
  },
  {
    id: "health",
    name: "Healthcare",
    who: "Hospitals and clinics",
    line: "Software that helps health providers manage patients, appointments, records and billing.",
    solutions: ["Hospital Management System", "Patient and appointment tools", "Health provider websites"],
    rgb: "244 63 94",
  },
  {
    id: "hospitality",
    name: "Hospitality",
    who: "Hotels, guesthouses, restaurants and cafes",
    line: "Booking, ordering and billing systems that keep guests served and the day-to-day running smoothly.",
    solutions: ["Hotel Management System", "Restaurant Management System", "Hospitality websites"],
    rgb: "139 92 246",
  },
  {
    id: "logistics",
    name: "Logistics",
    who: "Logistics and transport companies",
    line: "Tracking systems and custom tools that give you a clear view of shipments, vehicles and deliveries.",
    solutions: ["Tracking Systems", "Custom logistics software", "Business websites"],
    rgb: "20 184 166",
  },
];

/* ------------------------------------------------------------------ */
/* Services (business plan: "Services offered")                        */
/* ------------------------------------------------------------------ */

export const services = [
  {
    title: "Web Design",
    text: "Business website designs, landing pages, UI/UX design and corporate website layouts that look professional and are easy to use.",
    tags: ["Business websites", "Landing pages", "UI/UX design", "Corporate layouts"],
  },
  {
    title: "Web Development",
    text: "Business, e-commerce and educational websites, plus custom web applications, built for speed and performance.",
    tags: ["Business sites", "E-commerce", "Educational sites", "Custom web apps"],
  },
  {
    title: "Software Development",
    text: "Management systems, business automation, database-driven applications, web apps and API integrations built around how your organization works.",
    tags: ["Management systems", "Business automation", "Web apps", "APIs & integrations"],
  },
  {
    title: "Domain & Hosting",
    text: "Domain registration, business email, website hosting, VPS and cloud deployment, with SSL and DNS configured for you.",
    tags: ["Domains", "Business email", "Hosting & VPS", "SSL & DNS"],
  },
  {
    title: "Maintenance & Support",
    text: "Bug fixes, security updates, backups, software upgrades and technical support, so your website or system keeps running.",
    tags: ["Bug fixes", "Security updates", "Backups", "Upgrades & support"],
  },
];

export const stats = [
  { value: "11+", label: "Projects shipped" },
  { value: "5★", label: "Client happiness" },
  { value: "5", label: "Core services" },
];

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */

export type Plan = {
  name: string;
  blurb: string;
  price: string;
  unit?: string;
  popular?: boolean;
  features: string[];
  missing?: string;
};

export const pricing: { id: string; label: string; plans: Plan[] }[] = [
  {
    id: "design",
    label: "Design",
    plans: [
      {
        name: "Starter Site",
        blurb: "For individuals and small projects",
        price: "$150",
        unit: "/project",
        features: ["1–3 pages", "Mobile-responsive design", "Blog setup", "Custom theme setup", "Contact form", "Speed optimization", "2 Revisions", "24/7 Support", "Free Consultant"],
      },
      {
        name: "Business Pro",
        blurb: "For growing businesses",
        price: "$200",
        unit: "/project",
        popular: true,
        features: ["Up to 6 Pages", "Premium theme customization", "Pro Elementor", "Images from your business", "Free Video Shooting", "Advanced SEO setup", "Speed optimization", "Training session", "3 Revisions", "24/7 Support", "Free Consultant"],
      },
      {
        name: "Enterprise",
        blurb: "For large-scale websites",
        price: "$250",
        unit: "/project",
        features: ["7–12 Pages", "Premium theme customization", "eCommerce setup", "Premium plugins installed", "SEO optimization (on-page)", "Training session", "Unlimited Revisions", "24/7 Support", "Free Consultant"],
      },
    ],
  },
  {
    id: "dev",
    label: "Web Dev",
    plans: [
      {
        name: "Basic",
        blurb: "For simple static websites",
        price: "$250",
        unit: "/project",
        features: ["1–3 static pages", "Hand-coded", "Fully responsive", "Simple contact form", "Basic SEO Structure", "Fast-loading design", "2 Revisions", "24/7 Support", "Free Consultant"],
        missing: "Training Session",
      },
      {
        name: "Pro",
        blurb: "For growing businesses needing dynamic sites",
        price: "$350",
        unit: "/project",
        popular: true,
        features: ["Up to 6 pages", "Coded with React.js", "Blog or Portfolio section", "SEO-friendly structure", "Google Maps integration", "Speed optimization", "3 Revisions", "24/7 Support", "Free Consultant", "Training Session"],
      },
      {
        name: "Enterprise",
        blurb: "For complex websites and custom systems",
        price: "$500",
        unit: "/project",
        features: ["7–12 pages", "Built with React.js / Next.js", "Dynamic features like sliders", "Optional backend", "SEO-optimized", "Advanced Animations", "24/7 Support", "Free Consultant", "Custom training video", "Competitor Analysis"],
      },
    ],
  },
  {
    id: "software",
    label: "Software",
    plans: [
      {
        name: "Custom Software",
        blurb: "Management systems, automation and web apps scoped to your needs",
        price: "Custom quote",
        popular: true,
        features: ["Free discovery call", "Fixed price after scoping", "Management systems", "Business automation", "Database-driven applications", "Web applications", "API development and integration", "Training session", "Free Consultant"],
      },
    ],
  },
  {
    id: "hosting",
    label: "Hosting",
    plans: [
      {
        name: "Domain, Hosting & Care",
        blurb: "Keep your website or system online, secure and up to date",
        price: "Custom quote",
        popular: true,
        features: ["Domain registration and renewal", "Business email setup", "Website hosting", "VPS and cloud deployment", "SSL and DNS configuration", "Bug fixes and security updates", "Backups", "Technical support"],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Portfolio                                                           */
/* ------------------------------------------------------------------ */

export const projects = [
  {
    title: "Samewade Academy",
    text: "Full-stack e-learning platform with interactive courses, quizzes, and user progress tracking.",
    kind: "Development",
    stack: ["React", "Node.js"],
    tags: ["Education", "Web development", "React"],
    hue: "245 158 11",
    image: undefined as string | undefined,
    url: undefined as string | undefined,
  },
  {
    title: "E-learning Website",
    text: "Modern e-learning platform with a focus on user engagement and interactive content.",
    kind: "Design",
    stack: ["WordPress", "Tutor LMS"],
    tags: ["Education", "Web design", "WordPress"],
    hue: "22 128 66",
    image: undefined as string | undefined,
    url: undefined as string | undefined,
  },
  {
    title: "School Website",
    text: "Modern school website with a focus on student engagement and academic resources.",
    kind: "Design",
    stack: ["WordPress", "Elementor"],
    tags: ["Education", "Web design", "WordPress"],
    hue: "14 165 233",
    image: undefined as string | undefined,
    url: undefined as string | undefined,
  },
  {
    title: "Eab Group Website",
    text: "Professional corporate website for Eab Group, showcasing their services and projects.",
    kind: "Design",
    stack: ["WordPress", "Elementor Pro"],
    tags: ["Web design", "WordPress"],
    hue: "100 116 139",
    image: undefined as string | undefined,
    url: undefined as string | undefined,
  },
  {
    title: "Spectre Cybersecurity",
    text: "Spectre provides cybersecurity and IT solutions to protect businesses and strengthen their digital security.",
    kind: "Design & Development",
    stack: ["Next Js", "Tailwind CSS"],
    tags: ["Web development", "Next Js"],
    hue: "139 92 246",
    image: undefined as string | undefined,
    url: undefined as string | undefined,
  },
  {
    title: "Dvt Solution",
    text: "Providing security, fire protection, and communication solutions to keep people and properties safe.",
    kind: "Design & Development",
    stack: ["Wordpress", "Elementor"],
    tags: ["Web Design", "Wordpress"],
    hue: "139 92 246",
    image: undefined as string | undefined,
    url: undefined as string | undefined,
  }
];

export const filters = ["All", "Education", "Web design", "Web development", "WordPress", "React", "Next Js"];

export const testimonials = [
  {
    name: "Eng Sakariye",
    handle: "@dvtsolution.com",
    role: "dvtsolution.com.com · Company Website",
    rating: 4,
    text: "DVT Solution delivered excellent service with professionalism and dedication. Their team demonstrated great expertise, clear communication, and a strong commitment to quality. We are so gratefull to wasilo digital team.",
  },
  {
    name: "Cabdumajiid Cabduqaadir",
    handle: "@samewadeacademy",
    role: "Wasilo Digital · School system and website",
    rating: 5,
    text: "Wasilo Digital created Samewade.com, a complete system for school management and a professional website. The team understood my needs perfectly, delivered on time, and ensured everything runs smoothly. I'm extremely satisfied with their expertise and support.",
  },
  {
    name: "Eng Cabdirisaaq",
    handle: "@spectrecybersecurity",
    role: "spectrecybersecurity.com · Cybersecurity & IT Solutions",
    rating: 4,
    text: "Working with Wasilo Digital has been an amazing experience. Their professionalism, creativity, and commitment to quality truly stand out. They understood our vision and delivered impressive results with excellent attention to detail. I highly recommend Wasilo Digital to anyone looking for professional digital solutions.",
  },
];

/* ------------------------------------------------------------------ */
/* Software products (business plan: "Software product portfolio")     */
/* phase 1 = first products, 2 = expand, 3 = industry-specific         */
/* ------------------------------------------------------------------ */

export const phases: Record<number, string> = {
  1: "First release",
  2: "Next up",
  3: "Coming later",
};

// Shared modules reused across every product (business plan: "Build reusable modules")
export const sharedCore = [
  "Login & authentication",
  "User permissions",
  "Reporting",
  "Invoicing",
  "Financial management",
];

export const systems = [
  {
    niche: "Education",
    phase: 1,
    title: "School Management System",
    text: "Run your school from one place: students, registration, attendance, fees, examinations, reports and finance.",
    features: ["Students & registration", "Attendance & exams", "Fees, finance & reports"],
    plans: "$30 · $60 · $120 / month",
  },
  {
    niche: "Business & Finance",
    phase: 1,
    title: "Accounting System",
    text: "Keep your books accurate with a chart of accounts, journals, invoices, expenses, financial statements and reporting.",
    features: ["Chart of accounts & journals", "Invoices & expenses", "Financial statements"],
    plans: "$30 · $75 · $150 / month",
  },
  {
    niche: "Business & Finance",
    phase: 2,
    title: "HR & Payroll System",
    text: "Manage employees, attendance, leave and salaries, and produce payroll reports without spreadsheets.",
    features: ["Employee records", "Attendance & leave", "Salaries & payroll reports"],
    plans: "$30 · $50 · $100 / month",
  },
  {
    niche: "Business & Finance",
    phase: 2,
    title: "Inventory & POS System",
    text: "Track products, stock, sales and purchases, and sell at the counter with a point-of-sale screen.",
    features: ["Products & stock", "Sales & purchases", "Point of sale"],
    plans: "Inventory from $30 · POS from $30 / month",
  },
  {
    niche: "Healthcare",
    phase: 3,
    title: "Hospital Management System",
    text: "Help clinics and hospitals organize patients, appointments, records, staff and billing in one place.",
    features: ["Patient records", "Appointments & scheduling", "Billing & reports"],
    plans: "$100 · $250 · $500 / month",
  },
  {
    niche: "Hospitality",
    phase: 3,
    title: "Hotel Management System",
    text: "Manage rooms, bookings, guests and billing for hotels and guesthouses.",
    features: ["Rooms & bookings", "Guests & check-in", "Billing & reports"],
    plans: "$40 · $100 · $200 / month",
  },
  {
    niche: "Hospitality",
    phase: 3,
    title: "Restaurant Management System",
    text: "Handle menus, tables, orders and sales for restaurants and cafes.",
    features: ["Menu & orders", "Tables & kitchen", "Sales & reports"],
    plans: "$30 · $50 · $100 / month",
  },
];

export const faqs = [
  {
    q: "What services does Wasilo Digital offer?",
    a: "Five services: web design, web development, software development, domain and hosting, and maintenance and support. We also build ready-made management systems for schools, businesses, hospitals, hotels and restaurants.",
  },
  {
    q: "Do you sell ready-made software?",
    a: "Yes. We are building reusable management systems, starting with school management and accounting, followed by HR and payroll and inventory and POS, then hospital, hotel and restaurant systems. Message us to ask about early access.",
  },
  {
    q: "Can you build something custom for my organization?",
    a: "Yes. We build custom websites, web apps, management systems, business automation and integrations. Tell us what you need and we will send a clear plan, timeline and price.",
  },
  {
    q: "How does your pricing work?",
    a: "Websites have fixed prices per project, shown on the pricing page. Custom software gets a fixed quote after a free discovery call. Ready-made systems are monthly subscriptions.",
  },
  {
    q: "Do you handle domains and hosting?",
    a: "Yes. We register and renew domains, set up business email, host your website, deploy to VPS and cloud servers, and configure SSL and DNS.",
  },
  {
    q: "What happens after my website or system goes live?",
    a: "We stay with you. Maintenance and support covers bug fixes, security updates, backups, upgrades and technical support.",
  },
  {
    q: "Can I upgrade or adjust my project scope?",
    a: "Yes. Tell us what you want to add and we will update the quote before any extra work begins.",
  },
  {
    q: "Do you create mobile-friendly websites?",
    a: "Every website we build is fully responsive and tested on phones, tablets and desktops.",
  },
  {
    q: "Where do you work?",
    a: "We are based in Somalia and start with clients here, with plans to expand to Saudi Arabia. We also work online with organizations elsewhere, so message us wherever you are.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We agree on payment methods and milestones in your project proposal. Message us on WhatsApp to confirm the options for your country.",
  },
];
