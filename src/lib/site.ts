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

// Every photo below was checked by eye; the comment says what it actually shows.
export const images = {
  hero: px(4254168, 2000), // engineer in a hard hat inspecting a large panel array
  rooftopCarry: px(9875414), // installer carrying a panel up to a house roof
  rooftopInstall: px(9875408), // installer fitting a panel on a tiled house roof
  rooftopPanel: px(9875441), // installer holding a panel on a tiled roof
  rooftopStanding: px(9875420), // installer standing on a roof with a panel
  houseInstall: px(9875411), // installer placing a panel on a house roof edge
  engineerTablet: px(4254170), // engineer with a tablet beside a solar array
  crew: px(8853499), // crew installing panels on a flat roof
  technician: px(8853502), // technician in a hard hat working on panels
  workerPanels: px(8853505), // worker in hi-vis beside rows of panels
  workerCheck: px(8853507), // worker in a hard hat checking a panel
  frameDetail: px(8853500), // gloved hand fixing a panel frame
  panelCloseup: px(8853509), // close-up of solar cells
  panelsSky: px(356036), // panels under a blue sky with clouds
  solarFarm: px(2800832), // aerial rows of a solar farm
  snowFarm: px(433308), // solar farm in snow with a wind turbine
};

export type Stat = { value: number; decimals?: number; suffix: string; label: string };

export const stats: Stat[] = [
  { value: 3.5, decimals: 1, suffix: 'k+', label: 'Happy clients' },
  { value: 1400, suffix: '+', label: 'Systems installed' },
  { value: 20, suffix: '+', label: 'Industry awards' },
  { value: 93, suffix: '%', label: 'Positive feedback' },
];

export type Service = { title: string; desc: string; img: string; icon: LucideIcon };

export const services: Service[] = [
  {
    title: 'Residential solar',
    desc: 'Rooftop systems sized to your household’s real usage, installed by certified crews.',
    img: images.rooftopInstall,
    icon: Home,
  },
  {
    title: 'Commercial & industrial',
    desc: 'Large-scale arrays that cut operating costs for offices, farms and factories.',
    img: images.engineerTablet,
    icon: Building2,
  },
  {
    title: 'Battery storage',
    desc: 'Store daytime energy and keep the lights on through evenings and outages.',
    img: images.panelsSky,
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
  { num: '01', title: 'Initial consultation', desc: 'We review your bills, roof and goals, then answer every question.', img: images.engineerTablet },
  { num: '02', title: 'System design', desc: 'Our engineers model sun exposure and design a system that fits.', img: images.panelCloseup },
  { num: '03', title: 'Install & activate', desc: 'A certified crew installs, tests and connects your system to the grid.', img: images.rooftopPanel },
  { num: '04', title: 'System monitoring', desc: 'We track performance and step in if anything drops below target.', img: images.workerCheck },
];

export const projects = [
  { title: 'Rooftop installation', location: 'Residential', img: images.rooftopCarry },
  { title: 'Solar farm', location: 'Utility scale', img: images.solarFarm },
  { title: 'Commercial array', location: 'Commercial', img: images.workerPanels },
  { title: 'Mounting frame install', location: 'Industrial', img: images.frameDetail },
  { title: 'Home system upgrade', location: 'Residential', img: images.rooftopStanding },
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
  { title: 'Solar panels installed on homes to reduce electricity bills', img: images.houseInstall, tag: 'Energy', date: 'Nov 18, 2026', read: '5 min read' },
  { title: 'How solar panels convert sunlight into electricity', img: images.panelCloseup, tag: 'Solar', date: 'Oct 30, 2026', read: '7 min read' },
  { title: 'How geography affects your solar energy potential', img: images.snowFarm, tag: 'Guides', date: 'Oct 12, 2026', read: '4 min read' },
];
