import { getMediaUrl } from '@/utils/media';

export const PROFILE = {
  name: 'Dimas Candra Febrian',
  shortName: 'Dimas Candra',
  eyebrow: 'Full Stack Developer',
  headline: 'Building reliable web and mobile systems.',
  subtext:
    'I am a Diploma graduate in Informatics Engineering from Politeknik Elektronika Negeri Surabaya (PENS) with Cum Laude honors, focusing on Full Stack Development, Software Quality Assurance, and DevOps.',
  portrait: {
    src: getMediaUrl('images/portrait.png'),
    alt: 'Portrait of Dimas Candra Febrian',
  },
  email: 'candradimas556@gmail.com',
  phone: '081233946141',
  phoneHref: 'tel:+6281233946141',
  githubUrl: 'https://github.com/candradims',
  githubHandle: 'github.com/candradims',
  aboutParagraphs: [
    'I am a Diploma graduate in Informatics Engineering from Politeknik Elektronika Negeri Surabaya (PENS) with Cum Laude honors, focusing on Full Stack Development, Software Quality Assurance, and DevOps.',
    'My work spans end-to-end web and mobile delivery, from responsive interfaces and REST API integration to relational and document database management and production deployment.',
    'Grounded in Agile methodologies, SDLC, and STLC, I continue sharpening my engineering practice through certified training programs from Dicoding, Indosat Ooredoo Hutchison (IDCamp), and DBS Foundation.',
  ],
};
