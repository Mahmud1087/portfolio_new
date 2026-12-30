import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useScrollView } from '../libs/hooks';
import SectionHeading from './SectionHeading';
import frontendDev from '../assets/landing-page.png';
import web_redesign from '../assets/responsive-design.png';
import apis from '../assets/api.png';

const services: {
  id: string;
  title: string;
  description: string;
  image: string;
}[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description:
      'I build responsive, modern, and user-friendly web applications using React, Next.js, and TypeScript. From landing pages to complex dashboards, I turn ideas and designs into functional digital experiences.',
    image: frontendDev,
  },
  {
    id: 'website_redesign',
    title: 'Complete Website Redesign',
    description:
      'I help businesses refresh their online presence with modern, responsive designs that improve user experience, drive engagement, and makes them more money.',
    image: web_redesign,
  },
  {
    id: 'maintenance',
    title: 'Maintenance & Integration',
    description:
      'I help businesses improve existing applications by fixing bugs, integrating APIs, optimizing performance, and adding new features. My goal is to make applications more reliable, efficient, and easier to use.',
    image: apis,
  },
];

const Services = () => {
  const { ref } = useScrollView('Services', 0.2);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      ref={ref}
      id='services'
      className='scroll-mt-28 w-[90%] max-w-6xl py-16'
    >
      <SectionHeading number='01' title='Services' jolly />
      <div className='grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:mt-20'>
        {services.map(({ id, title, description, image }, index) => {
          const panelId = `service-description-${id}`;

          return (
            <motion.article
              key={id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.4,
                delay: prefersReducedMotion ? 0 : index * 0.08,
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className='rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-colors hover:border-orange-500/50 hover:shadow-lg dark:border-white/0 dark:bg-gray-800 dark:hover:border-orange-500/40 sm:p-7'
            >
              <div
                aria-controls={panelId}
                className='flex w-full items-start gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500'
              >
                <span className=' text-orange-600 dark:text-orange-400 size-10'>
                  <img
                    src={image}
                    alt={title}
                    className='h-full w-full object-cover'
                  />
                </span>
              </div>
              <AnimatePresence initial={false}>
                <motion.div
                  id={panelId}
                  key={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.28,
                    ease: 'easeInOut',
                  }}
                  className='overflow-hidden'
                >
                  <h3 className='mt-4 text-lg font-semibold text-gray-900 dark:text-white font-serrat'>
                    {title}
                  </h3>
                  <p className='border-t mt-2 border-gray-400 pt-4 text-sm leading-relaxed text-gray-600 dark:border-white/20 dark:text-gray-300 sm:text-base'>
                    {description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
