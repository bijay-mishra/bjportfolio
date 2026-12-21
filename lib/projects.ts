export interface Project {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tech: string[];
  type: "web" | "mobile";
  /** Font Awesome icon for the cover when there is no screenshot. */
  icon: string;
  /** Path in /public. Leave out until a screenshot is ready. */
  image?: string;
}

export const projects: Project[] = [
  {
    title: "Pumori Enterprise",
    category: "Core Banking",
    description:
      "Contributing to moving a legacy desktop core banking application to a modern web platform.",
    highlights: [
      "Responsive React.js interface",
      "Simpler workflows for daily banking tasks",
      "Better accessibility and performance",
    ],
    tech: ["React.js"],
    type: "web",
    icon: "fa-university",
    image: "/img/portfolio/pumori.jpg",
  },
  {
    title: "ERP System",
    category: "Enterprise",
    description:
      "Multi-tenant ERP that brings inventory, purchasing, sales and manufacturing together.",
    highlights: [
      "Inventory, purchasing and sales",
      "POS and cheque management",
      "Import and manufacturing modules",
    ],
    tech: ["Next.js", "TypeScript"],
    type: "web",
    icon: "fa-chart-line",
    image: "/img/portfolio/erp.jpeg",
  },
  {
    title: "POS System",
    category: "Point of Sale",
    description:
      "Point of sale for restaurants and shops, from taking the order to serving it.",
    highlights: [
      "Fast order and billing screens",
      "Kitchen, packing and serving displays",
      "Customer display and POS settings",
    ],
    tech: ["Next.js", "TypeScript"],
    type: "web",
    icon: "fa-cash-register",
    image: "/img/portfolio/pos.jpg",
  },
  {
    title: "Hotel Management System",
    category: "Hospitality",
    description:
      "A single system for hotel staff to run bookings, check-ins and daily operations.",
    highlights: [
      "Front office and housekeeping",
      "Bookings and check-ins",
      "Point of sale and reports",
    ],
    tech: ["React.js"],
    type: "web",
    icon: "fa-hotel",
    image: "/img/portfolio/hms.jpg",
  },
  {
    title: "LIMS",
    category: "Laboratory",
    description:
      "Veterinary laboratory system that follows each sample from registration to the final report.",
    highlights: [
      "Sample registration and tracking",
      "PCR, ELISA and microbiology testing",
      "Quality control, reports and billing",
    ],
    tech: ["Next.js", "TypeScript"],
    type: "web",
    icon: "fa-flask",
    image: "/img/portfolio/lims.jpg",
  },
  {
    title: "AMTS",
    category: "Attendance",
    description:
      "Attendance and movement tracking for employees across sites, floors and shifts.",
    highlights: [
      "Attendance sessions and shift closures",
      "Gate attendance and devices",
      "Movement log, exceptions and reports",
    ],
    tech: ["Next.js", "TypeScript"],
    type: "web",
    icon: "fa-user-clock",
    image: "/img/portfolio/amts.jpg",
  },
  {
    title: "BBMS",
    category: "Agriculture",
    description:
      "Poultry farm and hatchery management, from flock records to costing.",
    highlights: [
      "Flocks, feed, health and egg production",
      "Hatchery batches and traceability",
      "Costing, inventory and approvals",
    ],
    tech: ["Next.js", "TypeScript"],
    type: "web",
    icon: "fa-egg",
    // BBMS uses the same sign-in screen as the ERP.
    image: "/img/portfolio/erp.jpeg",
  },
  {
    title: "Finmax SalesApp Web",
    category: "Sales",
    description:
      "Sales dashboard for following orders, visits, dealers and team activity.",
    highlights: [
      "New dashboard modules",
      "Sales performance charts",
      "Interface design and improvements",
    ],
    tech: ["React.js"],
    type: "web",
    icon: "fa-chart-bar",
    image: "/img/portfolio/finmax.jpeg",
  },
  {
    title: "Vijaya Laghubitta (VLBS)",
    category: "Finance",
    description: "Responsive corporate website for a microfinance company.",
    highlights: [
      "English and Nepali languages",
      "Loan EMI calculator",
      "Interactive branch location map",
    ],
    tech: ["React.js", "Bootstrap"],
    type: "web",
    icon: "fa-landmark",
    image: "/img/portfolio/22.jpg",
  },
  {
    title: "Engineering License Nepal",
    category: "Education",
    description:
      "Mobile app that helps engineers in Nepal prepare for the license exam.",
    highlights: [
      "Quizzes with scores and results",
      "Past questions",
      "Many engineering disciplines",
    ],
    tech: ["React Native"],
    type: "mobile",
    icon: "fa-graduation-cap",
    image: "/img/portfolio/licence.jpeg",
  },
  {
    title: "Expense Tracker",
    category: "Personal Finance",
    description:
      "Mobile app for recording income and expenses and keeping an eye on the balance.",
    highlights: [
      "Income and expense records",
      "Total balance at a glance",
      "Simple, clean interface",
    ],
    tech: ["React Native"],
    type: "mobile",
    icon: "fa-wallet",
    image: "/img/portfolio/expense.jpeg",
  },
];

export const webProjects = projects.filter((p) => p.type === "web");
export const mobileProjects = projects.filter((p) => p.type === "mobile");
