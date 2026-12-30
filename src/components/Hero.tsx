import {
  FaArrowRightLong,
  FaGithub,
  FaLinkedin,
  FaXTwitter,
} from 'react-icons/fa6';
// import userImage from '../assets/headshot-image.jpg';
// import userImage from '../assets/image4.jpg';
// import userImage from '../assets/img.jpg';
// import userImageCompressed from '../assets/compressed/img.jpg';
// import userImage from '../assets/image3.jpg';
import { useScrollView } from '../libs/hooks';
import { useActiveSectionContext } from '../context/avtive-section-context';
import { motion, useReducedMotion } from 'framer-motion';
// import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

const Hero = () => {
  const { ref } = useScrollView('Home', 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      ref={ref}
      className='relative isolate flex min-h-[720px] w-full scroll-mt-40 items-center overflow-hidden bg-[#1b1b1b] py-28 text-white md:min-h-[780px]'
      id='#'
    >
      <img
        src='/IMG_5588.jpeg'
        alt='Mahmud Abdulazeez'
        className='absolute inset-0 h-full w-full object-cover object-[center_25%] opacity-45 md:left-auto md:w-[62%] md:object-[center_20%] md:opacity-75'
      />
      <div
        aria-hidden='true'
        className='absolute inset-0 bg-gradient-to-r from-[#1b1b1b]/95 via-[#1b1b1b]/80 to-[#1b1b1b]/45 md:from-[#1b1b1b] md:via-[#1b1b1b]/85 md:to-[#1b1b1b]/10'
      />
      <div
        aria-hidden='true'
        className='absolute inset-0 bg-gradient-to-t from-[#1b1b1b]/70 via-transparent to-[#1b1b1b]/20'
      />

      <section className='relative z-10 mx-auto w-[90%] sm:w-3/4 md:w-[88%]'>
        <motion.div
          initial={prefersReducedMotion ? false : { y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
          }}
          className='flex max-w-3xl flex-col items-start gap-7'
        >
          <p className='text-sm font-semibold uppercase tracking-[0.18em] text-orange-500'>
            Hello, my name is
          </p>
          <h1 className='text-[clamp(3.5rem,7vw,7.5rem)] font-bold leading-[0.86] text-green-300 font-jolly'>
            Mahmud
            <br />
            Abdulazeez
          </h1>
          <div className='flex flex-col gap-3'>
            <p className='text-sm font-bold uppercase tracking-[0.12em] text-white/90'>
              Frontend & Product Engineer
            </p>
            <p className='max-w-lg font-serrat text-sm leading-relaxed text-white/70 sm:text-base'>
              Great products do{' '}
              <span className='text-green-300 font-bold'>two things:</span> give
              users a good experience and drive revenue. I build products that
              does both.
            </p>
          </div>
          <aside className='flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center'>
            <div className='flex items-center gap-4'>
              <a
                className='group flex w-fit items-center justify-center gap-4 rounded-md bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-black/20 transition hover:scale-105 hover:bg-orange-500 active:scale-100'
                href='#projects'
                onClick={() => {
                  setActiveSection('Projects');
                  setTimeOfLastClick(Date.now());
                }}
              >
                View My Work{' '}
                <FaArrowRightLong className='text-white/70 transition group-hover:translate-x-1' />
              </a>
            </div>
            <div className='flex gap-4'>
              <a
                aria-label='LinkedIn'
                className='grid h-12 w-12 place-items-center rounded-full bg-white/10 text-lg text-white transition hover:scale-110 hover:bg-white/20'
                href='https://www.linkedin.com/in/mahmudabdulazeez'
                target='_blank'
                rel='noreferrer'
              >
                <FaLinkedin />
              </a>
              <a
                aria-label='X'
                className='grid h-12 w-12 place-items-center rounded-full bg-white/10 text-lg text-white transition hover:scale-110 hover:bg-white/20'
                href='https://www.x.com/MahmudAbdu99984'
                target='_blank'
                rel='noreferrer'
              >
                <FaXTwitter />
              </a>
              <a
                aria-label='GitHub'
                className='grid h-12 w-12 place-items-center rounded-full bg-white/10 text-lg text-white transition hover:scale-110 hover:bg-white/20'
                href='https://www.github.com/Mahmud1087'
                target='_blank'
                rel='noreferrer'
              >
                <FaGithub />
              </a>
            </div>
          </aside>
        </motion.div>
      </section>
    </div>
  );
};
export default Hero;
