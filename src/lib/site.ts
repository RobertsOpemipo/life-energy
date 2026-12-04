import { Home, Building2, BatteryCharging, Wrench, type LucideIcon } from 'lucide-react';

export const site = {
  name: 'LifeEnergy',
  tagline: 'Installation and maintenance of solar panels',
  phone: '+999 3265 464968',
  phoneHref: 'tel:+9993265464968',
  email: 'Lifenergy@Info.Com',
  address: '1234 Sydney Lake Street, 563 South Bend.',
  currency: '$',
};

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/service' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

const px = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const images = {
  hero: px(9875414, 2000),
  field: px(9875441),
  roofCrew: px(9875432),
  technician: px(8853502),
  wiring: px(8853509),
  install: px(2800832),
};

export const stats = [
  { value: '3.5k+', label: 'Happy clients' },
  { value: '1,400+', label: 'Systems installed' },
  { value: '20+', label: 'Industry awards' },
  { value: '93%', label: 'Positive feedback' },
];

export type Service = { title: string; desc: string; img: string; icon: LucideIcon };

export const services: Service[] = [
  {
    title: 'Residential solar',
    desc: 'Rooftop systems sized to your household’s real usage, installed by certified crews.',
    img: images.roofCrew,
    icon: Home,
  },
  {
    title: 'Commercial & industrial',
    desc: 'Large-scale arrays that cut operating costs for offices, farms and factories.',
    img: images.field,
    icon: Building2,
  },
  {
    title: 'Battery storage',
    desc: 'Store daytime energy and keep the lights on through evenings and outages.',
    img: images.install,
    icon: BatteryCharging,
  },
  {
    title: 'Maintenance & monitoring',
    desc: 'Cleaning, inspections and 24/7 performance monitoring to protect your output.',
    img: images.technician,
    icon: Wrench,
  },
];

export const steps = [
  { num: '01', title: 'Initial consultation', desc: 'We review your bills, roof and goals, then answer every question.', img: images.wiring },
  { num: '02', title: 'System design', desc: 'Our engineers model sun exposure and design a system that fits.', img: images.hero },
  { num: '03', title: 'Install & activate', desc: 'A certified crew installs, tests and connects your system to the grid.', img: images.technician },
  { num: '04', title: 'System monitoring', desc: 'We track performance and step in if anything drops below target.', img: images.field },
];

export const projects = [
  { title: 'Rooftop solar inspection', location: 'Residential', img: images.hero },
  { title: 'Solar grid field', location: 'Utility scale', img: images.field },
  { title: 'Engineers on elevated structure', location: 'Commercial', img: images.technician },
  { title: 'Structural mount install', location: 'Industrial', img: images.wiring },
  { title: 'Maintenance on the roof', location: 'Service', img: images.roofCrew },
];

export const faqs = [
  {
    question: 'Can I get a free 3-month solar installation?',
    answer: 'Our onboarding packages offer flexible deferred financing and zero upfront charges for qualifying properties.',
  },
  {
    question: 'How long does an installation take?',
    answer: 'Most residential systems are installed in one to three days once permits are approved. We handle the paperwork for you.',
  },
  {
    question: 'How do you decide what system I need?',
    answer: 'We analyse sun exposure, seasonal roof shading and your historic energy usage using satellite mapping.',
  },
  {
    question: 'What do I need to apply?',
    answer: 'A copy of a recent utility bill and your property documents is all that is required to get started.',
  },
  {
    question: 'What does your cleaning and care policy cover?',
    answer: 'Our standard care plan includes twice-yearly panel cleaning, inspections and continuous remote monitoring.',
  },
];

export const articles = [
  { title: 'Solar panels installed on homes to reduce electricity bills', img: images.hero, tag: 'Energy', date: 'Nov 18, 2026', read: '5 min read' },
  { title: 'How solar panels convert sunlight into electricity', img: images.field, tag: 'Solar', date: 'Oct 30, 2026', read: '7 min read' },
  { title: 'How geography affects your solar energy potential', img: images.install, tag: 'Guides', date: 'Oct 12, 2026', read: '4 min read' },
];
