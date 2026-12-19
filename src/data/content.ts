export type SectionId =
  | 'home'
  | 'philosophy'
  | 'services'
  | 'projects'
  | 'about'
  | 'testimonials'
  | 'contact';

export type NavTarget = SectionId | 'news';
export type ServiceIconName = 'residential' | 'interior' | 'homes' | 'commercial' | 'industrial' | 'planning';
export type InfoDoc = 'privacy' | 'terms' | 'news';

export interface NavLink {
  label: string;
  target: NavTarget;
}

export interface Stat {
  index: string;
  value?: string;
  suffix?: string;
  label: string;
  purpose?: string;
  icon: 'award' | 'projects' | 'compass';
}

export interface Feature {
  title: string;
  text: string;
  icon: 'client' | 'timeless' | 'living';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconName;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  area: string;
  scope: string;
  status: string;
  image: string;
  srcSet: string;
  alt: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface SearchItem {
  title: string;
  category: string;
  description: string;
  target: SectionId;
  keywords: string;
  quick?: boolean;
}

export const navLinks: NavLink[] = [
  { label: 'Home', target: 'home' },
  { label: 'About Us', target: 'about' },
  { label: 'Services', target: 'services' },
  { label: 'Projects', target: 'projects' },
  { label: 'News', target: 'news' },
  { label: 'Testimonials', target: 'testimonials' },
  { label: 'Contact', target: 'contact' },
];

export const contact = {
  phone: '+91 124 456 7890',
  phoneHref: 'tel:+911244567890',
  email: 'hello@aakriti.studio',
  emailHref: 'mailto:hello@aakriti.studio',
  address: ['Studio 402, Golf Course Road', 'Gurugram, Haryana 122002, India'],
};

export const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Facebook', href: 'https://www.facebook.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Pinterest', href: 'https://www.pinterest.com/' },
] as const;

export const stats: Stat[] = [
  { index: '01', value: '25', suffix: '+', label: 'Years of Experience', icon: 'award' },
  { index: '02', value: '250', suffix: '+', label: 'Completed Projects', icon: 'projects' },
  {
    index: '03',
    label: "AAkriti's Purpose",
    purpose: 'To craft spaces that elevate everyday living.',
    icon: 'compass',
  },
];

export const features: Feature[] = [
  {
    title: 'Client First',
    text: 'Your vision leads every decision we make.',
    icon: 'client',
  },
  {
    title: 'Timeless Design',
    text: 'Considered forms that outlast passing trends.',
    icon: 'timeless',
  },
  {
    title: 'Better Living Spaces',
    text: 'Rooms that feel as good as they look.',
    icon: 'living',
  },
];

export const services: Service[] = [
  {
    id: 'residential-design',
    title: 'Residential Design',
    description:
      'Bespoke homes shaped around the way you live, from the first sketch to the smallest detail.',
    icon: 'residential',
  },
  {
    id: 'interior-design',
    title: 'Interior Design',
    description:
      'Layered interiors that balance material, light and proportion with a quiet sense of luxury.',
    icon: 'interior',
  },
  {
    id: 'residential-projects',
    title: 'Residential Projects',
    description:
      'End-to-end delivery of villas, apartments and farmhouses, with one team accountable throughout.',
    icon: 'homes',
  },
  {
    id: 'commercial-projects',
    title: 'Commercial Projects',
    description:
      'Workspaces, retail and hospitality environments designed to perform as beautifully as they look.',
    icon: 'commercial',
  },
  {
    id: 'industrial-projects',
    title: 'Industrial Projects',
    description:
      'Intelligent industrial architecture that unites efficiency, safety and a refined brand presence.',
    icon: 'industrial',
  },
  {
    id: 'planning-consultation',
    title: 'Planning & Consultation',
    description:
      'Master planning, feasibility studies and design advisory that bring clarity to every decision.',
    icon: 'planning',
  },
];

export const projects: Project[] = [
  {
    id: 'casa-solstice',
    title: 'Casa Solstice',
    category: 'Private Residence',
    location: 'Alibaug, India',
    year: '2025',
    area: '8,400 sq ft',
    scope: 'Architecture & Interiors',
    status: 'Completed',
    image: '/images/project-casa-880.webp',
    srcSet: '/images/project-casa-560.webp 560w, /images/project-casa-880.webp 880w',
    alt: 'A modern glass villa glowing at blue hour above a still reflecting pool, framed by trees.',
    description:
      'A glass pavilion arranged around a still reflecting pool, Casa Solstice was designed as a place to slow down. Deep roof overhangs shade the interiors by day, while warm timber, stone and hand-finished plaster draw the evening light inward.',
  },
  {
    id: 'courtyard-house',
    title: 'The Courtyard House',
    category: 'Private Residence',
    location: 'New Delhi, India',
    year: '2024',
    area: '6,200 sq ft',
    scope: 'Architecture & Interiors',
    status: 'Completed',
    image: '/images/project-courtyard-880.webp',
    srcSet: '/images/project-courtyard-560.webp 560w, /images/project-courtyard-880.webp 880w',
    alt: 'A tall concrete courtyard with a single olive tree and a brass pendant light in afternoon sun.',
    description:
      'In a dense city neighbourhood, this home turns inward to a quiet courtyard. Board-formed concrete, a single olive tree and carefully placed openings create a calm, changing play of light from morning to dusk.',
  },
  {
    id: 'aurelia-penthouse',
    title: 'Aurelia Penthouse',
    category: 'Residential Interiors',
    location: 'Mumbai, India',
    year: '2025',
    area: '5,600 sq ft',
    scope: 'Interior Architecture',
    status: 'Completed',
    image: '/images/project-penthouse-880.webp',
    srcSet: '/images/project-penthouse-560.webp 560w, /images/project-penthouse-880.webp 880w',
    alt: 'A warmly lit penthouse dining room with walnut shelving and night views over the Mumbai skyline.',
    description:
      'Perched above the city, Aurelia is a warm, enveloping retreat in the sky. A wall of lit walnut shelving anchors the living and dining space, while dark marble, brass and amber light make every evening feel intimate.',
  },
  {
    id: 'villa-meridian',
    title: 'Villa Meridian',
    category: 'Private Residence',
    location: 'Lonavala, India',
    year: '2023',
    area: '9,800 sq ft',
    scope: 'Architecture, Interiors & Landscape',
    status: 'Completed',
    image: '/images/project-villa-880.webp',
    srcSet: '/images/project-villa-560.webp 560w, /images/project-villa-880.webp 880w',
    alt: 'A contemporary white stone villa at dusk with an infinity pool and tall cypress trees.',
    description:
      'Set against the Sahyadri hills, Villa Meridian is composed of broad horizontal planes that frame the landscape. A stone spine, glass living pavilions and a long infinity pool blur the line between inside and out.',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'meera-kapoor',
    quote:
      'AAKRITI understood how we wanted to live before we could explain it ourselves. Every room feels calm, generous and completely ours. The studio turned a house into a home that tells our story.',
    name: 'Meera Kapoor',
    role: 'Homeowner · Casa Solstice',
    avatar: '/images/avatar-1.webp',
  },
  {
    id: 'arjun-mehta',
    quote:
      'From the first sketch to the final light fitting, their attention to detail was extraordinary. Our boutique hotel has become a destination in its own right. Guests notice the thought behind every corner.',
    name: 'Arjun Mehta',
    role: 'Founder · Mehta Hospitality',
    avatar: '/images/avatar-2.webp',
  },
  {
    id: 'nisha-rohan-malhotra',
    quote:
      'They listened closely, challenged us gently and delivered a home that is even better than we imagined. Two years on, it still feels like a privilege to walk through our own front door.',
    name: 'Nisha & Rohan Malhotra',
    role: 'Homeowners · The Courtyard House',
    avatar: '/images/avatar-3.webp',
  },
];

export const searchIndex: SearchItem[] = [
  {
    title: 'Our Philosophy',
    category: 'Section',
    description: 'Purpose-led design, timeless by intention.',
    target: 'philosophy',
    keywords: 'philosophy approach values beliefs client first timeless design living spaces',
  },
  {
    title: 'Services',
    category: 'Section',
    description: 'Complete design solutions for every space.',
    target: 'services',
    keywords: 'services what we do design solutions architecture planning',
    quick: true,
  },
  {
    title: 'Selected Projects',
    category: 'Section',
    description: 'Four recent residences and interiors by the studio.',
    target: 'projects',
    keywords: 'projects portfolio work gallery case studies villas homes houses',
    quick: true,
  },
  {
    title: 'About AAKRITI',
    category: 'Section',
    description: 'Modern living, timeless elegance. Our story since 2000.',
    target: 'about',
    keywords: 'about us story team studio company experience history awards',
    quick: true,
  },
  {
    title: 'Client Testimonials',
    category: 'Section',
    description: 'What homeowners and businesses say about working with us.',
    target: 'testimonials',
    keywords: 'testimonials reviews clients feedback stories trusted',
  },
  {
    title: 'Contact & Consultation',
    category: 'Section',
    description: 'Book a complimentary consultation with the studio.',
    target: 'contact',
    keywords: 'contact consultation call email address phone book meeting enquiry appointment',
    quick: true,
  },
  ...services.map<SearchItem>((service) => ({
    title: service.title,
    category: 'Service',
    description: service.description,
    target: 'services',
    keywords: `${service.title} ${service.description}`.toLowerCase(),
  })),
  ...projects.map<SearchItem>((project) => ({
    title: project.title,
    category: 'Project',
    description: `${project.category} · ${project.location} · ${project.year}`,
    target: 'projects',
    keywords: `${project.title} ${project.category} ${project.location} ${project.description}`.toLowerCase(),
  })),
];
