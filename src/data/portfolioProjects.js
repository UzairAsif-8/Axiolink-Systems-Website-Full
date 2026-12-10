import AdelaideMartBanner from "../assets/AdelaideMartBanner.jpeg";
import FinalWaqasFoodiesBanner from "../assets/FinalWaqasFoodiesBanner.jpeg";

export const productionProjects = [
  {
    id: "waqas-foodies",
    title: "Waqas Foodies",
    categories: ["Mobile Application", "Full-Stack Development"],
    description:
      "A complete food ordering and restaurant management ecosystem that enables customers to browse menus, place orders, and track deliveries while providing dedicated operational tools for restaurant staff.",
    image: FinalWaqasFoodiesBanner,
    imageAlt: "Waqas Foodies food ordering and restaurant management app",
    technologies: [
      "Flutter",
      "Dart",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Firebase",
    ],
    highlights: [
      "Customer food ordering and checkout",
      "Cart and order management",
      "Role-based restaurant operations",
      "Push notifications",
      "Production deployment on Google Play Store",
    ],
    links: [
      {
        label: "View on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.waqasfoodies.foodordering",
        primary: true,
      },
      {
        label: "Visit Website",
        href: "https://food-website-nine-indol.vercel.app",
      },
    ],
  },
  {
    id: "adelaide-mart",
    title: "Adelaide Mart",
    categories: ["Desktop Application", "FinTech"],
    description:
      "A desktop-based currency exchange management system developed for the Australian market, featuring locally managed financial data, currency balance tracking, audit trails, and historical financial reporting.",
    image: AdelaideMartBanner,
    imageAlt: "Adelaide Mart currency exchange and financial management desktop app",
    technologies: ["React", "Electron", "SQLite"],
    highlights: [
      "Desktop application built with React and Electron",
      "Local SQLite database architecture",
      "Secure IPC-based communication",
      "Authentication and user management",
      "Fresh Cash Tracking",
      "Balance Summary Snapshots",
      "Audit trails and historical reporting",
    ],
    detailSections: [
      {
        title: "V1 — Successfully launched",
        description:
          "Established the locally running desktop application and its secure foundations.",
        highlights: [
          "Designed the frontend, backend, and database architecture",
          "Implemented authentication, user management, and audit logs",
          "Connected React and Electron with secure IPC handlers and a restricted preload layer",
        ],
      },
      {
        title: "V2 — Enhanced financial tracking",
        description:
          "Built on V1 with richer financial visibility, historical records, and audit capabilities.",
        highlights: [
          "Added Fresh Cash Tracking with currency-wise balance updates and audit trails",
          "Introduced Balance Summary Snapshots to preserve historical financial records",
          "Added cash history and balance summary dashboards with historical filtering and detailed snapshot views",
        ],
      },
    ],
    links: [],
  },
];

export const ownProducts = [];
