import servicehub1 from '@/assets/images/projects/servicehub-1.png';
import servicehub2 from '@/assets/images/projects/servicehub-2.png';
import servicehub3 from '@/assets/images/projects/servicehub-3.png';

import hris1 from '@/assets/images/projects/hris-1.png';
import hris2 from '@/assets/images/projects/hris-2.png';
import hris3 from '@/assets/images/projects/hris-3.png';

import plazakreasi1 from '@/assets/images/projects/plazakreasi-1.png';
import plazakreasi2 from '@/assets/images/projects/plazakreasi-2.png';
import plazakreasi3 from '@/assets/images/projects/plazakreasi-3.jpg';

import bizly1 from '@/assets/images/projects/bizly-1.png';
import bizly2 from '@/assets/images/projects/bizly-2.png';

import finneta1 from '@/assets/images/projects/finneta-1.jpg';
import finneta2 from '@/assets/images/projects/finneta-2.jpg';
import finneta3 from '@/assets/images/projects/finneta-3.jpg';

import sibk1 from '@/assets/images/projects/sibk-1.png';
import sibk2 from '@/assets/images/projects/sibk-2.png';
import sibk3 from '@/assets/images/projects/sibk-3.png';

export const PROJECTS = [
  {
    id: 'servicehub',
    title: 'ServiceHub',
    category: 'Web App',
    featured: true,
    summary:
      'Internal enterprise platform for employee service requests, approval workflows, SLA monitoring, employee records, organizational structures, and contract administration.',
    stack: ['Laravel 13', 'Filament', 'Livewire', 'Blade', 'Tailwind CSS', 'PostgreSQL'],
    link: 'https://servicehub.silog.co.id/',
    linkLabel: 'Visit Live App',
    images: [
      { src: servicehub1, alt: 'ServiceHub admin services management table' },
      { src: servicehub2, alt: 'ServiceHub Human Capital dashboard overview' },
      { src: servicehub3, alt: 'ServiceHub employee service catalog by department' },
    ],
    aspect: 'wide',
  },
  {
    id: 'hris',
    title: 'HRIS',
    category: 'Web App',
    featured: false,
    summary:
      'Web-based human resource platform managing employee data, attendance, payroll runs, tax slips, and leave requests.',
    stack: ['React.js', 'Tailwind CSS', 'FastAPI', 'MongoDB'],
    link: 'https://payroll.plazakreasi.com/',
    linkLabel: 'Visit Live App',
    images: [
      { src: hris3, alt: 'HRIS HR Console login screen' },
      { src: hris1, alt: 'HRIS payroll administration dashboard' },
      { src: hris2, alt: 'HRIS employee self-service portal for leave and payslips' },
    ],
    aspect: 'standard',
  },
  {
    id: 'plaza-kreasi-store',
    title: 'Plaza Kreasi Store',
    category: 'Web App',
    featured: false,
    summary:
      'E-commerce storefront for browsing, customizing, and ordering digital printing products, custom apparel, and corporate merchandise.',
    stack: ['React.js', 'Tailwind CSS', 'FastAPI', 'MongoDB'],
    link: 'https://plazakreasi.com/',
    linkLabel: 'Visit Storefront',
    images: [
      { src: plazakreasi1, alt: 'Plaza Kreasi Store homepage hero and merchandise catalog' },
      { src: plazakreasi2, alt: 'Plaza Kreasi Store featured best-selling products grid' },
      { src: plazakreasi3, alt: 'Plaza Kreasi Store product detail and ordering page' },
    ],
    aspect: 'standard',
  },
  {
    id: 'bizly',
    title: 'Bizly',
    category: 'Web App',
    featured: false,
    summary:
      'Financial management web app helping UMKM track cash flow, categorize expenses, and review machine learning financial insights.',
    stack: ['React.js', 'Tailwind CSS', 'Express.js', 'Node.js', 'TensorFlow', 'PostgreSQL'],
    link: 'https://github.com/bizly-dbs/bizly-webapp',
    linkLabel: 'View Repository',
    images: [
      { src: bizly1, alt: 'Bizly financial cash flow and expense tracking dashboard' },
      { src: bizly2, alt: 'Bizly landing overview for small business owners' },
    ],
    aspect: 'standard',
  },
  {
    id: 'finneta',
    title: 'FinNeta',
    category: 'Web App',
    featured: false,
    summary:
      'Centralized financial feasibility platform automating contract calculations, sales performance tracking, and real-time proposal evaluation.',
    stack: ['React.js', 'Tailwind CSS', 'Express.js', 'Node.js', 'Supabase'],
    link: 'https://github.com/candradims/KKF',
    linkLabel: 'View Repository',
    images: [
      { src: finneta3, alt: 'PLN FinNeta Financial Network Feasibility System login screen' },
      { src: finneta1, alt: 'FinNeta revenue distribution and sales performance analytics' },
      { src: finneta2, alt: 'FinNeta proposal filter and contract evaluation table' },
    ],
    aspect: 'standard',
  },
  {
    id: 'sibk',
    title: 'SIBK',
    category: 'Mobile App',
    featured: false,
    summary:
      'Flutter mobile application built for school counselors and guardians to record student guidance sessions and violation histories.',
    stack: ['Flutter', 'Express.js', 'Supabase'],
    link: 'https://github.com/candradims/mobile-bk',
    linkLabel: 'View Repository',
    images: [
      { src: sibk1, alt: 'SIBK mobile dashboard showing student and counseling totals' },
      { src: sibk2, alt: 'SIBK mobile student violation history filter screen' },
      { src: sibk3, alt: 'SIBK mobile login screen' },
    ],
    aspect: 'mobile',
  },
];
