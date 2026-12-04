import { Home, Building2, BatteryCharging, Wrench, type LucideIcon } from 'lucide-react';
import type { StaticImageData } from 'next/image';
import heroImg from '@/assets/photos/hero-engineer-array.jpg';
import rooftopCarryImg from '@/assets/photos/rooftop-carry.jpg';
import rooftopInstallImg from '@/assets/photos/rooftop-install.jpg';
import rooftopPanelImg from '@/assets/photos/rooftop-panel.jpg';
import rooftopStandingImg from '@/assets/photos/rooftop-standing.jpg';
import houseInstallImg from '@/assets/photos/house-install.jpg';
import engineerTabletImg from '@/assets/photos/engineer-tablet.jpg';
import crewImg from '@/assets/photos/crew-flat-roof.jpg';
import technicianImg from '@/assets/photos/technician-panels.jpg';
import workerPanelsImg from '@/assets/photos/worker-panels.jpg';
import workerCheckImg from '@/assets/photos/worker-check.jpg';
import frameDetailImg from '@/assets/photos/frame-detail.jpg';
import panelCloseupImg from '@/assets/photos/panel-closeup.jpg';
import panelsSkyImg from '@/assets/photos/panels-sky.jpg';
import solarFarmImg from '@/assets/photos/solar-farm.jpg';
import snowFarmImg from '@/assets/photos/snow-farm.jpg';
import avatar1Img from '@/assets/photos/avatar-1.jpg';
import avatar2Img from '@/assets/photos/avatar-2.jpg';
import avatar3Img from '@/assets/photos/avatar-3.jpg';
import supportAgentImg from '@/assets/photos/support-agent.jpg';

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

/*
 * Photos are stored in src/assets/photos and served by the site itself (not hotlinked from Pexels),
 * so they always load and Next.js can resize them and add blurred placeholders.
 * Sources: Pexels and Unsplash (free to use). Each comment says what the photo actually shows.
 */
export const images = {
  hero: heroImg, // engineer in a hard hat inspecting a large panel array
  rooftopCarry: rooftopCarryImg, // installer carrying a panel up to a house roof
  rooftopInstall: rooftopInstallImg, // installer fitting a panel on a tiled house roof
  rooftopPanel: rooftopPanelImg, // installer holding a panel on a tiled roof
  rooftopStanding: rooftopStandingImg, // installer standing on a roof with a panel
  houseInstall: houseInstallImg, // installer placing a panel on a house roof edge
  engineerTablet: engineerTabletImg, // engineer with a tablet beside a solar array
  crew: crewImg, // crew installing panels on a flat roof
  technician: technicianImg, // technician in a hard hat working on panels
  workerPanels: workerPanelsImg, // worker in hi-vis beside rows of panels
  workerCheck: workerCheckImg, // worker in a hard hat checking a panel
  frameDetail: frameDetailImg, // gloved hand fixing a panel frame
  panelCloseup: panelCloseupImg, // close-up of solar cells
  panelsSky: panelsSkyImg, // panels under a blue sky with clouds
  solarFarm: solarFarmImg, // aerial rows of a solar farm
  snowFarm: snowFarmImg, // solar farm in snow with a wind turbine
  avatar1: avatar1Img, // client portrait
  avatar2: avatar2Img, // client portrait
  avatar3: avatar3Img, // client portrait
  supportAgent: supportAgentImg, // support team member
};

export type Stat = { value: number; decimals?: number; suffix: string; label: string };

export const stats: Stat[] = [
  { value: 3.5, decimals: 1, suffix: 'k+', label: 'Happy clients' },
  { value: 1400, suffix: '+', label: 'Systems installed' },
  { value: 20, suffix: '+', label: 'Industry awards' },
  { value: 93, suffix: '%', label: 'Positive feedback' },
];

export type Service = { title: string; desc: string; img: StaticImageData; icon: LucideIcon };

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

/**
 * Transition type for a link from the current page to `href`: pages further right in the
 * menu slide in from the right, pages to the left slide in from the left.
 */
export function navTransition(from: string, href: string): string[] | undefined {
  const order = navLinks.map((l) => l.href);
  const a = order.indexOf(from);
  const b = order.indexOf(href);
  if (a === -1 || b === -1 || a === b) return undefined;
  return [b > a ? 'nav-forward' : 'nav-back'];
}
