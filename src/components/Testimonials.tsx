import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { useState } from 'react';
import { useScrollView } from '../libs/hooks';
import SectionHeading from './SectionHeading';

const testimonials = [
  {
    name: 'Harry Haruna',
    role: 'Senior Product Manager',
    initials: 'HH',
    image:
      'https://media.licdn.com/dms/image/v2/D4E03AQGTmhXdbG1vNQ/profile-displayphoto-scale_400_400/B4EaBEGaQ0G8Ag-/0/1787848931609?e=1800489600&v=beta&t=7T4vaPeoEC3M1IVCGCgJk1za7AbJurzzkZJpDDs_zDU',
    quote: `I worked with Mahmud at Gradific. He demonstrated strong technical skills, creativity, and a clear understanding of user experience and design implementation. Mahmud has the ability to translate complex ideas into clean, functional, and visually engaging interfaces. He consistently delivered high-quality work, collaborated effectively with designers, backend developers, and project managers, and always approached challenges with a positive, solutions-driven mindset. Mahmud is a great team player, reliable, communicative, and passionate about continuous learning.`,
  },
  {
    name: 'Senyo Abrogah',
    role: 'Technical Consultant',
    initials: 'SA',
    image:
      'https://media.licdn.com/dms/image/v2/D4D03AQEFkPzyea3VtQ/profile-displayphoto-scale_400_400/B4DZ0rbBqPIYAk-/0/1774550001144?e=1800489600&v=beta&t=XfJ9X67AcZeLhuZSTYy-iK95jW2bWGVLxtWOwmk4xaA',
    quote:
      'I had the privilege of working with Mahmud Abdulazeez on a project where he led a team with clarity and confidence. As Project Lead, Mahmud kept the team aligned, encouraged collaboration, and ensured we delivered a solution that was both technically sound and user‑centric. He has a rare ability to turn complex requirements into clean, scalable systems while keeping user experience front and center. Mahmud is a natural collaborator who elevates those around him, and I’m confident he will continue to make a meaningful impact.',
  },
  {
    name: 'Adeola Ademuyiwa',
    role: 'Technical Support Engineer',
    initials: 'AA',
    image:
      'https://media.licdn.com/dms/image/v2/D4D03AQEC1mivHL0hZA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1683216406650?e=1800489600&v=beta&t=RqSsUl8H_ZA6PcbPf3XbaSOsDne-zuQFkS6zAXykLCc',
    quote:
      'One of the very rare characteristics I observed about Mahmud is his passion and dedication to getting things done. He is that person that would continue pushing boundaries, regardless of the situation on ground. His willingness to work is one of his key strengths. I also commend his level of professionalism, communication and collaborative skills',
  },
  {
    name: 'Owughikem Nkemakolam Samuel',
    role: 'Software Engineer',
    initials: 'OS',
    image:
      'https://media.licdn.com/dms/image/v2/D4D03AQEaiq-qcmBKBw/profile-displayphoto-scale_400_400/B4DaFtF8bVLEAg-/0/1792831640589?e=1800489600&v=beta&t=b5taappinWbmG6uL-OLd5N5HxC5zoP95-1GXu0Pxj4o',
    quote:
      'I had the pleasure of working with Mahmud on a live project and I enjoyed every bit of it, from his ever readiness to take in new tasks to being timely on his deliverables. Mahmud is a man with great potential and I am happy to have been one to witness such greatness up close.',
  },
  {
    name: 'Emmanuel Kingson',
    role: 'Frontend Engineer',
    initials: 'EK',
    image:
      'https://media.licdn.com/dms/image/v2/D4D03AQHfG-gxzVX_JQ/profile-displayphoto-scale_400_400/B4DZj1U5LNH4Ag-/0/1756462560201?e=1800489600&v=beta&t=qc7BVYxhOVCH2_sAHfsueBDNANh_3gKKb6nApEC-xO4',
    quote:
      'Mahmud was not only technically proficient but also an excellent team player. He was always willing to lend a hand, share his knowledge, and collaborate closely with designers and other developers to ensure that our vision was brought to life. His problem-solving skills and proactive attitude made him an invaluable member of the team',
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 32 : -32,
  }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -32 : 32,
  }),
};

const Testimonials = () => {
  const { ref } = useScrollView('Testimonials', 0.2);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReducedMotion = useReducedMotion();
  const activeTestimonial = testimonials[activeIndex];
  const animationVariants = prefersReducedMotion
    ? {
        enter: { opacity: 1, x: 0 },
        center: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: 0 },
      }
    : slideVariants;

  const move = (step: number) => {
    setDirection(step);
    setActiveIndex(
      (current) => (current + step + testimonials.length) % testimonials.length,
    );
  };

  return (
    <section
      ref={ref}
      id='testimonials'
      aria-roledescription='carousel'
      aria-label='Testimonials'
      className='scroll-mt-28 w-[90%] max-w-6xl py-16'
    >
      <SectionHeading
        number='05'
        title='Testimonials'
        subtitle='What people are saying about my work and collaboration.'
      />
      <div className='relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-gray-800/70 sm:p-10 sm:py-7'>
        <Quote
          aria-hidden='true'
          size={34}
          className='absolute right-7 top-7 text-orange-500/25 sm:right-10 sm:top-10'
        />
        <AnimatePresence mode='wait' custom={direction} initial={false}>
          <motion.article
            key={activeTestimonial.name}
            custom={direction}
            variants={animationVariants}
            initial='enter'
            animate='center'
            exit='exit'
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              ease: 'easeOut',
            }}
            className='min-h-36'
            aria-live='polite'
          >
            <p className='pr-10 text-lg leading-relaxed text-gray-800 dark:text-gray-100 sm:text-xl'>
              “{activeTestimonial.quote}”
            </p>
            <div className='mt-8 flex items-center gap-4'>
              <div
                aria-hidden='true'
                className='grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-orange-500 to-rose-500 text-sm font-bold text-white'
              >
                {activeTestimonial.image ? (
                  <img
                    src={activeTestimonial.image}
                    alt={activeTestimonial.name}
                    className='w-full h-full rounded-full'
                  />
                ) : (
                  activeTestimonial.initials
                )}
              </div>
              <div>
                <p className='font-semibold text-gray-900 dark:text-white'>
                  {activeTestimonial.name}
                </p>
                <p className='text-sm text-gray-500 dark:text-gray-400'>
                  {activeTestimonial.role}
                </p>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>

        <div className='mt-8 flex items-center justify-between border-t border-gray-200 pt-5 dark:border-white/10'>
          <p className='text-xl tabular-nums text-orange-500 font-jolly'>
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(testimonials.length).padStart(2, '0')}
          </p>
          <div className='flex items-center gap-2'>
            <button
              type='button'
              aria-label='Previous testimonial'
              onClick={() => move(-1)}
              className='grid h-10 w-10 place-items-center rounded-full border border-gray-300 text-gray-700 transition hover:border-orange-500 hover:text-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:border-white/20 dark:text-gray-200 dark:hover:text-orange-400'
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type='button'
              aria-label='Next testimonial'
              onClick={() => move(1)}
              className='grid h-10 w-10 place-items-center rounded-full border border-gray-300 text-gray-700 transition hover:border-orange-500 hover:text-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:border-white/20 dark:text-gray-200 dark:hover:text-orange-400'
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
