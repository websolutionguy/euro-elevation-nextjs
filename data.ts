export interface ServiceData {
  id: string;
  title: string;
  tagline: string;
  desc: string;
  // features: string[];
  img: string;
  detailedDesc?: string;
  btnText?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  slug: string;
  role: string;
  bio: string;
  expertise: string[];
  img: string;
  quote: string;
}

export const servicesData: ServiceData[] = [
  {
    id: "annual-maintenance",
    title: "Elevator Installation",
    tagline: "Annual Maintenance Contracts (AMC)",
    desc: "Our flexible Annual Maintenance Contracts are designed to ensure uninterrupted performance and maximum system lifespan. With scheduled inspections, proactive diagnostics...",
    detailedDesc: "Our flexible Annual Maintenance Contracts are designed to ensure uninterrupted performance and maximum system lifespan. With scheduled inspections, proactive diagnostics, and priority service support, we minimize downtime and prevent unexpected breakdowns — keeping your operations smooth and safe throughout the year.",
    // features: ["Precision planning", "Custom cabin design", "Eco-friendly drives", "Fast turn-around"],
    img: '/images/ei.jpg',
    btnText: "👉 Get AMC Details"
  },
  {
    id: "lift-modernization",
    title: "Lift Modernization & System Upgrades",
    tagline: "Smart Transformation",
    desc: "Enhance safety, efficiency, and aesthetics with our advanced modernization solutions. We upgrade outdated lift systems with modern control technologies, energy-efficient components...",
    detailedDesc: "Enhance safety, efficiency, and aesthetics with our advanced modernization solutions. We upgrade outdated lift systems with modern control technologies, energy-efficient components, smart displays, and enhanced safety mechanisms — ensuring compliance with updated standards while improving overall user experience.",
    // features: ["Predictive monitoring", "24/7 emergency response", "Original spare parts", "Skilled engineers"],
    img: '/images/lm.jpg',
    btnText: "👉 Upgrade Your System"
  },
  {
    id: "always-available",
    title: "24/7 Technical Emergency Support",
    tagline: "Always Available",
    desc: "Our dedicated technical response team is available around the clock to handle urgent breakdowns and technical issues. With rapid response protocols and fully equipped service engineers...",
    detailedDesc: "Our dedicated technical response team is available around the clock to handle urgent breakdowns and technical issues. With rapid response protocols and fully equipped service engineers, we ensure quick fault resolution and minimal disruption to your property operations.",
    // features: ["Control system upgrades", "Aesthetic refurbishment", "ADA compliance", "Increased capacity"],
    img: '/images/sp.jpg',
    btnText: "👉 Contact Emergency Support"
  },
  {
    id: "strategic-planning",
    title: "Lift Consultation & Custom Design",
    tagline: "Strategic Planning",
    desc: "Choosing the right lift system requires careful technical evaluation and planning. Our experts provide end-to-end consultation — from feasibility studies and load analysis...",
    detailedDesc: "Choosing the right lift system requires careful technical evaluation and planning. Our experts provide end-to-end consultation — from feasibility studies and load analysis to customized cabin design and architectural integration. We help you select the most efficient, cost-effective, and future-ready solution for your project.",
    // features: ["High-load capacity", "Weatherproofing", "Intelligent dispatching", "Vibration damping"],
    img: '/images/lc.jpg',
    btnText: "👉 Start Your Project"
  }
];

export const teamData: TeamMember[] = [
  {
    id: '1',
    name: 'Abu Sufian',
    slug: 'abu-sufian',
    role: 'Chairman',
    img: '/images/abu-sufian.jpeg',
    bio: 'Abu Sufian brings extensive experience in industrial machinery and the lift industry, with a professional journey spanning over a decade.he is focused on transferring global expertise and modern business practices to Bangladesh, with the goal of contributing meaningful value to the nation’s industrial growth.',
    expertise: ['Structural Dynamics', 'Mechanical Engineering', 'Project Management'],
    quote: 'His core principles are customer priority, integrity, and delivering commitments on time.Currently residing in the United Kingdom'
  },
  {
    id: '2',
    name: 'Shoaibur Rahman',
    slug: 'shoaibur-rahman',
    role: 'Managing Director (MD)',
    img: '/images/shoaibur-rahman.jpeg',
    bio: 'Shoaibur Rahman is a dedicated professional with over 10 years of hands-on experience in the lift and elevator industry.He believes strongly in honest business practices, transparency, and sustainable growth.',
    expertise: ['Interior Architecture', 'Luxury Finishes', 'Sustainable Materials'],
    quote: 'His long-term vision is to establish a modern manufacturing facility in Bangladesh, contributing to national development and industrial advancement.'
  },
  {
    id: '3',
    name: ' Shah Mubid Khansur',
    slug: 'shah-mubid-khansur',
    role: 'Chief Executive Officer (CEO)',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800&h=1000',
    bio: 'Shah Mubid Khansur is a seasoned business leader with prior experience as an industrial owner.As CEO, he focuses on strategic growth, operational excellence, and future-oriented planning.',
    expertise: ['Legacy Integration', 'Micro-processing', 'Efficiency Optimization'],
    quote: 'He envisions establishing a lift and elevator manufacturing facility in Bangladesh to reduce unemployment and contribute to sustainable economic development.'
  }
];
