// import projectImg1 from '../assets/logistics.png';
// import greenremedies from '../assets/greenremedies.png';
import gradific_companyy from '../assets/gradific_companyy.jpg';
import ajnetworks from '../assets/aj_network.jpg';
import bellmonie from '../assets/bellmonie.jpg';
import gradific from '../assets/gradific.png';
import bswaid from '../assets/bswaid.png';
import bellcheckout from '../assets/bellcheckout.png';
import medical_sgss from '../assets/medical_sgss.png';
import idcheck from '../assets/idcheck.png';
// import projectImg3 from '../assets/crappo.png';
// import projectImg4 from '../assets/foodex.png';
// import compressedImg1 from '../assets/compressed/audiophile.jpg';
// import compressedImg2 from '../assets/compressed/crappo.jpg';
// import compressedImg3 from '../assets/compressed/foodex.jpg';
// import compressedImg4 from '../assets/compressed/logisticsBlur.jpg';
import { BriefcaseBusiness, Laptop, Monitor } from 'lucide-react';
import CustomArr from './custom-arr';

export const navMenu = [
  { id: 1, title: 'Home', link: '#' },
  // { id: 2, title: 'About', link: '#about' },
  { id: 3, title: 'Services', link: '#services' },
  { id: 4, title: 'Projects', link: '#projects' },
  // { id: 5, title: 'Skills', link: '#skills' },
  { id: 6, title: 'Experience', link: '#experience' },
  { id: 7, title: 'Testimonials', link: '#testimonials' },
  // { id: 8, title: 'Contact', link: '#contact' },
] as const;

export const experiences = [
  {
    title: 'Frontend Developer - Contract',
    company: 'AJ Networks',
    period: 'August 2026 – November 2026',
    image: ajnetworks,
    location: 'Remote',
    description: (
      <span className='text-[15px]'>
        <CustomArr /> Architected and delivered the complete frontend for the
        SGSS Medical platform (medical.sgssmombasa.org) with React, TypeScript,
        Tailwind CSS, and Ant Design.
        <br />
        <CustomArr /> Integrated complex RESTful APIs using React Query and
        Context API, implementing client-side caching, pagination, and resilient
        loading, error, and empty states to guarantee reliability under live
        conditions. <br />
        {/* <CustomArr /> Normalized multi-source JSON payloads into clean,
        standardized UI models (formatting dates, financial figures, and member
        metrics) across modular, reusable frontend components. <br /> */}
        <CustomArr /> Collaborated closely with backend engineers to align API
        contracts, resolve edge-case integration bottlenecks, and manage
        production deployments.
      </span>
    ),
    icon: <Laptop size={16} className='text-white' />,
  },
  {
    title: 'Frontend Developer - Full time',
    company: 'BellBank (now BellMonie) MFB',
    period: 'Nov 2024 – May 2026',
    image: bellmonie,
    location: 'Remote',
    description: (
      <span className='text-[15px]'>
        <CustomArr /> Built responsive and interactive web applications from
        design concepts and requirements for Bell Checkout, a payment gateway
        platform, using React, TypeScript, Tailwind CSS, and REST API
        integrations, achieving a 90% transaction success rate
        <br /> <CustomArr /> Built reusable, maintainable, and efficient
        frontend components for a self-service transaction management module
        with real-time payment tracking, searchable transaction history, and
        downloadable PDF statements, reducing customer support requests by 30%.
        <br /> <CustomArr /> Developed the frontend of IDCheck v2, an identity
        verification platform (NIN/BVN/Passport), integrating frontend
        applications with APIs and backend services for fraud detection,
        compliance, wallet management, and analytics with 200 internal
        verifications processed. <br />
        {/* <CustomArr /> Collaborated with UI/UX
        designers and backend developers to deliver seamless digital products
        for GoTracker, a vehicle tracking platform, building responsive features
        for GPS tracker purchases, subscription management, recurring payments,
        and secure authentication <br /> */}
      </span>
    ),
    icon: <BriefcaseBusiness size={16} className='text-white' />,
  },
  {
    title: 'Frontend Developer - Apprenticeship',
    company: 'Gradific',
    period: 'Feb 2024 – Aug 2024',
    image: gradific_companyy,
    location: 'Remote',
    description: (
      <span className='text-[15px]'>
        <CustomArr /> Developed responsive and interactive web applications for
        AI-powered grading and analytics interfaces using Next.js, TypeScript,
        and Tailwind CSS, projected to improve educator workflow efficiency by
        30%.
        <br />
        <CustomArr /> Built reusable, maintainable, and efficient frontend
        components and a scalable dashboard architecture, reducing feature
        delivery time by 25% and ensuring consistent user experience across the
        platform.
        <br />
        <CustomArr /> Integrated frontend applications with APIs and backend
        services to deliver a complete billing experience, including
        subscription selection, billing cards, payment workflows, and billing
        details <br />
        <CustomArr /> Implemented invitation and collaboration workflows
        enabling platform owners, moderators, and learners to securely accept
        invitations through role-specific, cross-browser compatible onboarding
        flows.
        <br />
      </span>
    ),
    icon: <Monitor size={16} className='text-white' />,
  },

  // {
  //   title: 'Frontend Developer',
  //   company: 'Enoverlab',
  //   period: 'March 2024 – June 2024',
  //   description: (
  //     <span>
  //       Built reusable components, collaborated on design systems, and
  //       contributed to live project ({' '}
  //       <a
  //         href='https://thegreenremedies.com'
  //         className='text-blue-500 underline'
  //       >
  //         Green Remedies
  //       </a>{' '}
  //       ) using React and Tailwind.
  //     </span>
  //   ),

  //   icon: <Code size={16} className='text-white' />,
  // },
];

export const projectsData = [
  {
    projectName: 'Medical SGSS',
    description:
      'A web application that provides a comprehensive platform for managing medical records, appointments, and patient information. It aims to streamline healthcare processes and improve patient care.',
    stackUsed: [
      'ReactJS',
      'Typescript',
      'TailwindCSS',
      'Ant Design',
      'React Query',
    ],
    imageUrl: medical_sgss,
    url: 'https://medical.sgssmombasa.org/',
    compressedImg: '',
    hasMoreLinks: false,
    mainUrlName: '',
    moreLinks: [],
    status: 'Completed',
  },
  {
    projectName: 'Bell Checkout',
    description:
      'A payment gateway that enables businesses to accept online payments securely and efficiently. It provides features such as transaction management, payment tracking, and accepts USSD, bank transfer, and Card.',
    stackUsed: [
      'React',
      'TailwindCSS',
      'Typescript',
      'Ant Design',
      // 'API Integration',
      'React Query',
    ],
    imageUrl: bellcheckout,
    url: 'https://checkout.bellmfb.com/pay/PAY26033023311672523516',
    compressedImg: '',
    hasMoreLinks: true,
    mainUrlName: 'Payment Checkout',
    moreLinks: [
      {
        name: 'Transaction Managment',
        url: 'https://checkout.bellmfb.com/details',
      },
    ],
    status: 'Completed',
  },
  {
    projectName: 'Bswaid',
    description:
      'A travel agency platform that allows users plan, save, and travel for Hajj, Umrah & China. Users can also explore flexible packages, apply for visa processing — All in One Place.',
    stackUsed: [
      'NextJS',
      'TailwindCSS',
      'Typescript',
      'API Integration',
      'React Query',
    ],
    imageUrl: bswaid,
    url: 'https://bswaid.netlify.app',
    compressedImg: '',
    hasMoreLinks: false,
    mainUrlName: '',
    moreLinks: [],
    status: 'In-Progress',
  },
  {
    projectName: 'Gradific',
    description:
      'A web application that provides a comprehensive platform for grading and analytics, allowing educators to manage student assessments, track performance, and generate reports.',
    stackUsed: [
      'NextJS',
      'Typescript',
      'TailwindCSS',
      'React Query',
      'Shadcn UI',
    ],
    imageUrl: gradific,
    url: 'https://gradific.com/',
    compressedImg: '',
    hasMoreLinks: false,
    mainUrlName: '',
    moreLinks: [],
    status: 'Completed',
  },
  {
    projectName: 'IDCheck v2',
    description:
      'A web application that provides a comprehensive platform for identity verification, allowing users to verify their identity using various methods such as NIN, BVN, and Passport. ',
    stackUsed: [
      'ReactJS',
      'Typescript',
      'TailwindCSS',
      'Ant Design',
      'React Query',
      'API Integration',
    ],
    imageUrl: idcheck,
    url: 'https://idcheck-dev.netlify.app/',
    compressedImg: '',
    hasMoreLinks: false,
    moreLinks: [],
    mainUrlName: '',
    status: 'In-Progress',
  },
  // {
  //   projectName: 'Transit flow Logististcs',
  //   description:
  //     'A fully responsive landing page for a logistics company (TransitFlow)',
  //   stackUsed: ['React', 'TailwindCSS', 'Figma'],
  //   imageUrl: projectImg1,
  //   url: 'https://transit-flow-logistics.netlify.app',
  //   compressedImg: compressedImg1,
  //   status: 'Completed',
  // },
  // {
  //   projectName: 'Audiophile E-commerce',
  //   description:
  //     'A fully responsive and functional e-commerce website for a company that sells hadphones, earphones, and speakers',
  //   stackUsed: ['React', 'TailwindCSS', 'Framer Motion', 'Figma'],
  //   imageUrl: projectImg2,
  //   url: 'https://audiophile-estore.netlify.app',
  //   compressedImg: compressedImg2,
  //   status: 'Completed',
  // },
  // {
  //   projectName: 'Crappo Cryptocurrency',
  //   description:
  //     'A fully responsive landing page for a crypto currency website.',
  //   stackUsed: ['HTML', 'CSS', 'JavaScript'],
  //   imageUrl: projectImg3,
  //   url: 'https://crappo-crypto-page.netlify.app',
  //   compressedImg: compressedImg3,
  //   status: 'Completed',
  // },
  // {
  //   projectName: 'FoodEx Restaurant',
  //   description:
  //     'A fully responsive static landing page for a restaurant (foodex). Users can view the restaurant menu, chefs, and also blog post uploaded by the restaurant',
  //   stackUsed: ['HTML', 'CSS', 'JavaScript'],
  //   imageUrl: projectImg4,
  //   url: 'https://foodex-restaurant.netlify.app',
  //   compressedImg: compressedImg4,
  //   status: 'Completed',
  // },
] as const;

export const skillsData = [
  'HTML',
  'CSS',
  'JavaScript',
  'TailwindCSS',
  'NextJS',
  'Ant Design',
  'ReactJS',
  'TypeScript',
  'Figma',
  'NodeJS',
  'ExpressJS',
  'MongoDB',
  'React Query',
  'Framer Motion',
  'Git & GitHub',
  'Responsive Design',
  'Testing Libraries',
  'Collaboration',
  'API Integration',
] as const;
