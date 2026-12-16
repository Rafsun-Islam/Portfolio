export const personal = {
  name: "Rafsun Islam Taskin",
  role: "Software Engineer",
  email: "rafsunislamtaskin024@gmail.com",
  location: "Dhaka, Bangladesh",
  social: {
    github: "https://github.com/Rafsun-Islam",
    linkedin: "https://www.linkedin.com/in/rafsunislamtaskin/",
    resume: "https://drive.google.com/file/d/1Y3Eo1JuONAYTsSmul-Yc27dUBJto7QYB/view?usp=sharing",
    scholar: "https://scholar.google.com/citations?hl=en&user=-4D8Os0AAAAJ",
    researchGate: "https://www.researchgate.net/profile/Rafsun-Taskin-2",
    whatsapp: "https://wa.me/8801567998451",
  },
};

export const roles = [
  {
    year: "SEP 2026",
    employer: "Godoc Limited",
    tenure: "Sep 2026 – Present",
    title: "Junior Software Engineer",
  },
  {
    year: "JAN 2026",
    employer: "East West University",
    tenure: "06 Jan 2026 – 23 Dec 2026",
    title: "Graduate Teaching Assistant",
  },
  {
    year: "OCT 2024",
    employer: "East West University",
    tenure: "Oct 2024 – Sep 2025",
    title: "Undergraduate Teaching Assistant",
  },
];

export const projects = [
  {
    name: "Godoc Limited",
    shortName: "Godoc Limited",
    mobileName: "Godoc",
    type: "Full-stack web platform",
    description:
      "I built the website for Godoc Limited. Customers book pickups and track documents, while staff manage deliveries from a separate dashboard.",
    tags: ["C#", "ASP.NET MVC", ".NET 10", "SQL Server"],
    demoUrl: "https://godoccourier.com/",
    githubUrl: null,
    details: [
      {
        title: "Public website",
        text: "Service pages, registration and a way to contact the courier team.",
      },
      {
        title: "Customer portal",
        text: "Customers can request pickups, print waybills, track shipments and view proof of delivery.",
      },
      {
        title: "Operations",
        text: "Staff can manage branch handoffs, rider assignments, returns and billing.",
      },
    ],
  },
  {
    name: "Ikram Real Estate",
    shortName: "Ikram Real Estate",
    mobileName: "Ikram",
    type: "Frontend development",
    description:
      "I built a responsive real estate website where visitors can explore properties and learn about the company.",
    tags: ["React", "Vite", "CSS", "Vercel"],
    demoUrl: "https://ikramrealestate.vercel.app",
    githubUrl: "https://github.com/Rafsun-Islam/IkramRealEstate",
    details: [
      {
        title: "Interface",
        text: "Property listings and company information share a consistent navigation layout.",
      },
      { title: "Delivery", text: "Built with React and Vite and deployed on Vercel." },
    ],
  },
  {
    name: "Aftabnagar Bus System",
    shortName: "Aftabnagar Bus",
    mobileName: "Bus",
    type: "Full-stack web app",
    description:
      "I built a ticketing system with separate workflows for passengers and transport administrators.",
    tags: ["PHP", "MySQL", "JavaScript"],
    demoUrl: null,
    githubUrl: "https://github.com/Rafsun-Islam/AftabNagar_Bus_Management_System",
    details: [
      {
        title: "Passenger flow",
        text: "Passengers can register, purchase tickets and leave feedback.",
      },
      {
        title: "Administration",
        text: "A separate admin interface supports transport operations and passenger feedback.",
      },
    ],
  },
  {
    name: "Bank Management System",
    shortName: "Bank Management",
    mobileName: "Bank",
    type: "Desktop application",
    description:
      "I built a Java desktop application for opening accounts, checking balances and transferring funds.",
    tags: ["Java", "NetBeans", "OOP"],
    demoUrl: null,
    githubUrl: "https://github.com/Rafsun-Islam/Bank_Management_System",
    details: [
      { title: "Accounts", text: "Users can sign in, create an account and check their balance." },
      {
        title: "Transactions",
        text: "The app supports deposits, withdrawals and transfers between accounts.",
      },
    ],
  },
  {
    name: "Apex University Network",
    shortName: "Apex Network",
    mobileName: "Apex",
    type: "Network infrastructure",
    description:
      "I designed a campus network simulation with separate subnets, routing and shared network services.",
    tags: ["Cisco Packet Tracer", "DHCP", "DNS"],
    demoUrl: null,
    githubUrl: "https://github.com/Rafsun-Islam/Network-Design",
    details: [
      { title: "Topology", text: "Subnet planning and routing connect the campus network." },
      {
        title: "Network services",
        text: "DHCP assigns addresses, DNS resolves names and a web server hosts the campus site.",
      },
    ],
  },
];
