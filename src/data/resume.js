// src/data/resume.js
const resume = {
  name: "Harsa Vardan A K",
  title: "Mobile Application Developer",
  location: "Madurai, Tamil Nadu, India",
  email: "harsavardanharsa@gmail.com",
  phone: "+91 7373630040",
  linkedin: "linkedin.com/in/harsavardan02",
  linkedinUrl: "https://linkedin.com/in/harsavardan02",
  summary:
"Mobile Application Developer at Absol with experience building scalable mobile and web applications integrated with NetSuite ERP. Skilled in Java, REST APIs, and modern front-end frameworks, delivering secure, high-performance solutions including AI platforms, POS, and HRMS systems.Proven track record of achieving 99.5% uptime while implementing strong security standards (AES-256, SSL/TLS). Focused on translating business needs into efficient, user-centric solutions.",
  experience: [
    {
      id: 1,
      role: "Mobile Application Developer",
      company: "Absol",
      period: "2025 – Present",
      location: "Chennai",
      type: "Full-time",
      bullets: [
        "Design and deliver cross-platform mobile and web applications serving enterprise clients with complex ERP integration requirements.",
        "Architect and integrate NetSuite ERP APIs (Orders, Invoices, Payments, Customer Records) ensuring real-time data synchronization.",
        "Implement end-to-end security using AES-256 encryption and SSL/TLS, ensuring enterprise data security compliance.",
        "Lead development of AI-powered product suggestion modules and automated invoice synchronization workflows.",
        "Maintain 99.5% platform uptime SLAs through performance optimization and robust error-handling strategies.",
        "Deployed TSSF HRMS to Google Play and Palmetto to the Apple App Store, guiding production releases through store submission requirements.",
        "Produce comprehensive technical documentation and deliver client training programs post-deployment.",
        "Implemented secure biometric authentication (Fingerprint, Face ID, and device PIN) in Flutter using local_auth and Flutter Secure Storage, with persistent login and server-side session token validation across Android and iOS.",
        "Developed a cross-platform receipt printing module in Flutter supporting Windows browser printing, Android and iOS thermal printers (ESC/POS over TCP/IP, port 9100), and A4 printers (Mopria, AirPrint), with a configurable printer settings screen, network diagnostics, error handling, and retry logic to prevent duplicate transactions."
      ],
    },
    {
      id: 2,
      role: "Web Development Intern",
      company: "Thanvi Technologies",
      period: "April 2023",
      location: "Madurai",
      type: "Internship",
      bullets: [
        "Built responsive web pages for the Cloud Kitchen food-ordering platform using HTML, CSS, JavaScript, and Bootstrap.",
        "Collaborated with backend team to implement user authentication, menu management, and mobile-optimized UI flows.",
      ],
    },
  ],

  projects: [
    {
      id: 1,
      title: "IMPAL Customer Portal",
      subtitle: "Mobile & Desktop",
      period: "2025",
      company: "Absol",
      category: "Enterprise",
      categories: ["Enterprise", "Mobile App"],
      tags: ["NetSuite ERP", "REST APIs", "AES-256", "Mobile", "Web"],
      color: "#1565C0",
      description:
        "A self-service customer portal (mobile + web) fully integrated with NetSuite ERP for a leading automotive parts distributor.",
      bullets: [
        "Real-time outstanding balance views, new order placement, invoice access, and secure online payments.",
        "Built AI-based product recommendation engine and automated invoice/payment synchronization.",
        "Branch/manager approval module with 24-hour SLA and role-based access controls.",
        "99.5% uptime via fault-tolerant architecture; AES-256 + SSL/TLS security.",
        "Delivered: Mobile App, Web Portal, NetSuite API Middleware, Documentation & Training.",
      ],
    },
    {
      id: 2,
      title: "Atyab Al Marshoud",
      subtitle: "POS, HRMS & Sales Reporting",
      period: "2025",
      company: "Absol",
      category: "Enterprise",
      categories: ["Enterprise", "Mobile App"],
      tags: ["NetSuite ERP", "POS", "HRMS", "Sales Reports", "Thermal Printing", "Wi-Fi Printing", "Desktop", "Mobile", "REST APIs"],
      color: "#0D47A1",
      description:
        "Full digital ecosystem for a multi-location retail brand in the Gulf region — POS, HRMS, and sales reporting apps integrated with NetSuite, including mobile receipt printing.",
      bullets: [
        "Full-featured POS system (Desktop & Mobile) integrated with NetSuite for real-time inventory, finance, and sales.",
        "Mobile POS with built-in printer setup: connects to Wi-Fi thermal printers over the local network, saves the default printer, and prints formatted receipts directly from the app.",
        "Sales Report application delivering daily, branch-wise, and item-level sales insights from NetSuite data for management decision-making.",
        "HRMS application integrated with NetSuite to automate employee records, payroll, and HR workflows.",
        "Scalable architecture supporting multi-branch operations and future business growth.",
      ],
    },
    {
      id: 3,
      title: "Procurement Automation Platform",
      subtitle: "NetSuite Integrated",
      period: "2025",
      company: "Absol",
      category: "Enterprise",
      tags: ["NetSuite ERP", "Node.js", "React", "REST APIs", "RFQ", "Procurement", "Workflow Automation"],
      color: "#0A5C9E",
      description:
        "A centralized Procurement Automation Platform integrated with NetSuite to digitize and streamline the end-to-end procurement lifecycle — from Purchase Requisition to Vendor Bill.",
      bullets: [
        "Requisition Management: Users raise Purchase Requisitions via a custom web app; items, quantities, dates, project/class/location and attachments captured and pushed to NetSuite for approval workflows.",
        "PO & Fulfillment: Purchase Orders created and managed in NetSuite with full lifecycle support — approvals, amendments, partial receipts, closures, and GRN reflected in the application.",
        "Invoice & Bill Processing: Vendor invoices uploaded via app or email; 2-way/3-way matching (PO, GRN, Invoice); approved invoices auto-converted to Vendor Bills in NetSuite.",
        "End-to-end audit trail: Requisition → Inventory/RFQ → PO → GRN → Bill, with operational and compliance reporting dashboards.",
      ],
    },
    {
      id: 5,
      title: "Cruise Booking System",
      subtitle: "Face Authentication",
      period: "May 2025",
      company: "Academic Project",
      category: "Full-Stack",
      tags: ["Python", "OpenCV", "Face Recognition", "MySQL", "Chatbot", "Flood Prediction", "360° Room Preview"],
      color: "#1976D2",
      images: [
        { src: "/cruise/Screenshot 2026-12-08 123329.png", alt: " Cruise Login Screen" },
        { src: "/cruise/Screenshot 2026-12-08 123404.png", alt: "Cruise dashboard Screen" },
        { src: "/cruise/Screenshot 2026-12-08 123419.png", alt: "Cruise Flood Prediction screen" },
        { src: "/cruise/Screenshot 2026-12-08 123440.png", alt: "Cruise Selection Screen" },
        { src: "/cruise/Screenshot 2026-12-08 123453.png", alt: "Cruise Room 360 Preview Screen" },
        { src: "/cruise/Screenshot 2026-12-08 123510.png", alt: "Cruise Activity Booking Screen" },
        { src: "/cruise/Screenshot 2026-12-08 123528.png", alt: "Cruise Admin Login screen" },
      ],
      description:
        "Full-stack cruise booking platform with biometric user authentication, admin management, immersive room previews, activity reservations, intelligent assistance, and customer feedback features.",
      bullets: [
        "User registration and secure biometric login using face recognition powered by Python and OpenCV.",
        "Dedicated admin login for managing users, cruise content, rooms, activities, and platform operations.",
        "Flood Prediction feature to provide users with advance weather and safety insights during cruise planning.",
        "Room 360 Preview Screen for exploring room layouts and available accommodation options before booking.",
        "Activity Booking Screen for browsing and reserving onboard cruise activities and experiences.",
        "Integrated chatbot for quick assistance with cruise information, bookings, rooms, and activities.",
        "Feedback module allowing customers to share ratings and comments after their cruise experience.",
      ],
    },
    {
      id: 6,
      title: "Cloud Kitchen",
      subtitle: "Website Food Ordering Platform",
      period: "April 2023",
      company: "Thanvi Technologies",
      category: "Full-Stack",
      categories: ["Full-Stack"],
      tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "MySQL", "CRUD", "Responsive Web"],
      color: "#1565C0",
      images: [
        { src: "/cloud_kitchen/Screenshot 2026-12-08 130200.png", alt: "Cloud Kitchen Admin Chef List screen" },
        { src: "/cloud_kitchen/Screenshot 2026-12-08 130215.png", alt: "Cloud Kitchen Admin Product List screen" },
        { src: "/cloud_kitchen/Screenshot 2026-12-08 130230.png", alt: "Cloud Kitchen Chef Profile Screen" },
        { src: "/cloud_kitchen/Screenshot 2026-12-08 130243.png", alt: "Cloud Kitchen Chef Product List Screen" },
        { src: "/cloud_kitchen/Screenshot 2026-12-08 130301.png", alt: "Cloud Kitchen Customer shopping screen" },
        { src: "/cloud_kitchen/Screenshot 2026-12-08 130319.png", alt: "Cloud Kitchen Delivery Guy Orders Screen" },
        { src: "/cloud_kitchen/Screenshot 2026-12-08 130335.png", alt: "Cloud Kitchen Home Screen 1" },
        { src: "/cloud_kitchen/Screenshot 2026-12-08 130351.png", alt: "Cloud Kitchen Home Screen 2" },
      ],
      description:
        "A full-stack home kitchen food ordering website with separate Chef, Customer, and Delivery Guy dashboards, backed by MySQL for product, user, and order management.",
      bullets: [
        "Built a responsive food ordering website with HTML, CSS, JavaScript, and Bootstrap for smooth customer browsing and ordering.",
        "Chef dashboard: chefs add, update, and manage food products that are displayed on the customer dashboard.",
        "Customer dashboard: customers browse available products, add items to the cart, and place orders through the website.",
        "Delivery Guy dashboard: newly placed customer orders are displayed for delivery assignment and order fulfillment.",
        "Integrated MySQL for structured storage of users, chef products, customer orders, and delivery status updates.",
        "Implemented CRUD operations, authentication, order tracking, and data validation across all dashboards.",
      ],
    },
    {
      id: 7,
      title: "Stationery Shop Manager",
      subtitle: "Desktop Inventory Management",
      period: "2025",
      company: "Academic Project",
      category: "Full-Stack",
      tags: ["Python", "Tkinter", "ttk", "CSV Storage", "CRUD", "Data Validation"],
      color: "#C62828",
      images: [
        { src: "/stationary/Screenshot 2026-12-08 140905.png", alt: "Stationery Shop Manager dashboard" },
        { src: "/stationary/Screenshot 2026-12-08 140953.png", alt: "Stationery Shop Manager inventory screen" },
      ],
      description:
        "A custom Tkinter desktop app that lets a small stationery shop manage stock, pricing, discounts, and low-stock alerts from one screen.",
      bullets: [
        "Dashboard cards for total items, units in stock, discounted stock value, and low- or out-of-stock counts.",
        "Full CRUD workflow with duplicate-ID prevention and confirmation before deleting items.",
        "Automatic discount pricing with a live final-price preview and validation against invalid quantities or prices.",
        "Live search by item name or ID, sortable columns, striped rows, and visual low-stock and out-of-stock states.",
        "CSV export, keyboard shortcuts (Ctrl+N, Ctrl+S, Ctrl+F, and Delete), and automatic migration from the original text-file format.",
        "Replaced fragile text-file storage with structured CSV persistence and fixed deletion to match the exact item ID.",
      ],
    },
    {
      id: 8,
      title: "CryptoPulse",
      subtitle: "Mobile Crypto Market Tracker",
      period: "2025",
      company: "Personal Project",
      category: "Mobile-App",
      categories: ["Mobile App"],
      tags: ["Python", "CoinGecko API", "Mobile", "REST API", "Dark UI", "Data Visualization"],
      color: "#1565C0",
      images: [
        { src: "/crypto/Screenshot 2026-12-08 131259.png", alt: "CryptoPulse markets screen" },
        { src: "/crypto/Screenshot 2026-12-08 131308.png", alt: "CryptoPulse watchlist screen" },
        { src: "/crypto/Screenshot 2026-12-08 131318.png", alt: "CryptoPulse asset details screen" },
        { src: "/crypto/Screenshot 2026-12-08 131410.png", alt: "CryptoPulse Home screen" },
      ],
      description:
        "A mobile app for tracking live cryptocurrency prices, powered by a Python backend that fetches and serves clean market data from CoinGecko.",
      bullets: [
        "Live Markets feed with asset logos, names, tickers, current prices, and color-coded 24-hour changes.",
        "Mini sparkline trend charts for quick visual comparison of asset performance.",
        "Sort controls for Market Cap, Price, and 24-hour Change, plus search by asset name or ticker.",
        "Device-saved Watchlist for starring assets, with a saved-asset count and dedicated Watchlist tab.",
        "Bottom navigation across Home, Markets, Watchlist, and Search in a high-contrast dark theme.",
        "Python backend cleans and normalizes CoinGecko data so the mobile app receives consistent API responses.",
      ],
    },
  ],

 skills: [
  {
    category: "Mobile Development",
    icon: "📱",
    items: [
      "Flutter",
      "Dart",
      "Cross-Platform Development",
      "Responsive UI Design",
      "Material Design",
      "Desktop Applications"
    ],
  },
  {
    category: "State Management",
    icon: "⚡",
    items: [
      "GetX",
      "BLoC",
      "Provider",
      "MVVM Architecture",
      "Reactive Programming"
    ],
  },
  {
    category: "Backend & APIs",
    icon: "🔗",
    items: [
      "REST APIs",
      "NetSuite ERP Integration",
      "JSON Parsing",
      "HTTP Client",
      "API Integration"
    ],
  },
  {
    category: "Firebase & Storage",
    icon: "🔥",
    items: [
      "Firebase Authentication",
      "Cloud Firestore",
      "Firebase Storage",
      "SharedPreferences",
      "Local JSON Cache"
    ],
  },
  {
    category: "Programming Languages",
    icon: "💻",
    items: [
      "Dart",
      "Java",
      "JavaScript",
      
    ],
  },
  {
    category: "Web Technologies",
    icon: "🌐",
    items: [
      "React",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Responsive Web Design"
    ],
  },
  {
    category: "Databases",
    icon: "🗄️",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Cloud Firestore"
    ],
  },
  {
    category: "Tools & Version Control",
    icon: "🛠️",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Android Studio",
      "Postman",
      "Figma"
    ],
  },
  {
    category: "Software Engineering",
    icon: "🚀",
    items: [
      "Clean Architecture",
      "MVC",
      "MVVM",
      "Offline-First Applications",
      "Agile Development",
      "Technical Documentation"
    ],
  },
],

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "University College of Engineering, BIT Campus",
      location: "Tiruchirappalli",
      period: "2023 – 2025",
      cgpa: "8.2 / 10",
    },
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "Subbalakshmi Lakshmipathy College of Science",
      location: "Madurai",
      period: "2020 – 2023",
      cgpa: "8.3 / 10",
    },
  ],

  certifications: [
    {
      name: "Microsoft Technology Associate: Security Fundamentals",
      issuer: "Microsoft",
      detail: "Network security, OS security, software security",
    },
    {
      name: "Microsoft Technology Associate: Introduction to Programming Using Python",
      issuer: "Microsoft",
      detail: "Core syntax, data types, control flow, programming fundamentals",
    },
    {
      name: "Rashtrabhasha Praveen Uttardath Certification",
      issuer: "Government of India",
      detail: "Professional proficiency in Hindi language",
    },
  ],

  languages: [ ],
};

export default resume;
