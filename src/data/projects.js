import { getMediaUrl } from '@/utils/media';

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
      { src: getMediaUrl('images/projects/servicehub-katalog.png'), alt: 'ServiceHub Personal Panel service catalog by department' },
      { src: getMediaUrl('images/projects/servicehub-sla.png'), alt: 'ServiceHub Admin Panel SLA monitoring and compliance dashboard' },
      { src: getMediaUrl('images/projects/servicehub-ga.png'), alt: 'ServiceHub General Affair Panel vehicle brands management' },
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
      { src: getMediaUrl('images/projects/hris-3.png'), alt: 'HRIS HR Console login screen' },
      { src: getMediaUrl('images/projects/hris-1.png'), alt: 'HRIS payroll administration dashboard' },
      { src: getMediaUrl('images/projects/hris-2.png'), alt: 'HRIS employee self-service portal for leave and payslips' },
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
      { src: getMediaUrl('images/projects/plazakreasi-1.png'), alt: 'Plaza Kreasi Store homepage hero and merchandise catalog' },
      { src: getMediaUrl('images/projects/plazakreasi-2.png'), alt: 'Plaza Kreasi Store featured best-selling products grid' },
      { src: getMediaUrl('images/projects/plazakreasi-3.jpg'), alt: 'Plaza Kreasi Store product detail and ordering page' },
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
      { src: getMediaUrl('images/projects/bizly-1.png'), alt: 'Bizly financial cash flow and expense tracking dashboard' },
      { src: getMediaUrl('images/projects/bizly-2.png'), alt: 'Bizly landing overview for small business owners' },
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
      { src: getMediaUrl('images/projects/finneta-3.jpg'), alt: 'PLN FinNeta Financial Network Feasibility System login screen' },
      { src: getMediaUrl('images/projects/finneta-1.jpg'), alt: 'FinNeta revenue distribution and sales performance analytics' },
      { src: getMediaUrl('images/projects/finneta-2.jpg'), alt: 'FinNeta proposal filter and contract evaluation table' },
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
      { src: getMediaUrl('images/projects/sibk-1.png'), alt: 'SIBK mobile dashboard showing student and counseling totals' },
      { src: getMediaUrl('images/projects/sibk-2.png'), alt: 'SIBK mobile student violation history filter screen' },
      { src: getMediaUrl('images/projects/sibk-3.png'), alt: 'SIBK mobile login screen' },
    ],
    aspect: 'mobile',
  },
];
