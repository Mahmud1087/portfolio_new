// import { useScrollView } from '../libs/hooks';
import { useActiveSectionContext } from '../context/avtive-section-context';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const AboutMe = () => {
  // const { ref } = useScrollView('About');
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.55,
        ease: 'easeOut',
      }}
      viewport={{ once: true, amount: 0.2 }}
      // ref={ref}
      className='scroll-mt-32 w-full lg:mt-16 px-[5%] py-10 sm:py-14'
      id='about'
    >
      <div className='mx-auto grid max-w-4xl grid-cols-1 items-center md:grid-cols-[1fr_1fr]'>
        <div className='hidden md:block group relative mx-auto h-[340px] w-full max-w-xl overflow-hidden sm:h-[420px] md:mx-0 md:h-[500px] shadow-2xl'>
          {/* <div className='absolute left-0 top-0 bg-black/20 z-10 w-full h-full' /> */}
          <img
            src='https://media.licdn.com/dms/image/v2/D4E03AQHYT4tdpNzmzA/profile-displayphoto-scale_400_400/B4EaGQflAhJkAg-/0/1793425560358?e=1800489600&v=beta&t=LG3exgLcaLxrmEUHDGw5Y8vMjTUqz8KCV7NDct_ZPFY'
            alt='Profile picture of Mahmud Abdulazeez'
            className='absolute left-0 top-0 h-full w-full rounded-lg shadow-lg object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100'
          />
        </div>

        <div className='relative z-10 border border-gray-200/80 bg-gray-50 p-6 shadow-xl shadow-gray-900/10 dark:border-white/10 dark:bg-gray-800 dark:shadow-black/30 sm:p-9 md:-ml-16 md:mt-0 lg:-ml-20'>
          <p className='text-sm font-bold uppercase tracking-[0.2em] text-sky-700 dark:text-orange-300 italic'>
            This is me!
          </p>

          <div className='mt-4 space-y-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300 sm:text-base'>
            <p>
              I’m a Frontend & Product Engineer with 3 years of experience
              building web applications that drive real business results. Using
              React, Next.js, TypeScript, and Tailwind CSS, I focus on turning
              complex workflows into fast, intuitive interfaces.
            </p>
            <p>
              My work includes engineering seamless payment gateway checkouts,
              transaction management dashboards, identity verification
              platforms, and complex data heavy dashboards—products where speed,
              trust, and user conversion matter most
            </p>
            {/* <p>
              I am a product-minded engineer who enjoys solving complex
              problems, adapting quickly, and turning ideas into experiences
              that are useful, scalable, and built to deliver real value.
            </p> */}

            {/* <p>
              <span className='text-green-500 font-semibold uppercase'>
                Fun Fact:
              </span>{' '}
              <span>
                I get excited at the thought of <i>building amazing products</i>
              </span>
            </p> */}
          </div>

          <a
            href='#projects'
            onClick={() => {
              setActiveSection('Experience');
              setTimeOfLastClick(Date.now());
            }}
            className='group mt-7 inline-flex items-center gap-3 bg-orange-500 rounded-md px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500'
          >
            View My Work
            <ArrowRight
              size={16}
              aria-hidden='true'
              className='transition-transform group-hover:translate-x-1 motion-reduce:transition-none'
            />
          </a>
        </div>
      </div>
    </motion.section>
  );
};
export default AboutMe;
