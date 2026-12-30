import { FaArrowUp, FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { useEffect, useRef } from 'react';
import ThemeSwitcher from './ThemeSwitcher';

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const backgroundOffset = useMotionValue(0);
  const backgroundY = useSpring(backgroundOffset, {
    stiffness: 80,
    damping: 24,
  });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let frameId: number | null = null;
    const updateParallax = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        const footer = footerRef.current;
        if (!footer) return;

        const bounds = footer.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(
            1,
            (window.innerHeight - bounds.top) /
              (window.innerHeight + bounds.height),
          ),
        );
        backgroundOffset.set(prefersReducedMotion ? 0 : (progress - 0.5) * 36);
      });
    };

    window.addEventListener('scroll', updateParallax, { passive: true });
    window.addEventListener('resize', updateParallax);
    updateParallax();
    return () => {
      window.removeEventListener('scroll', updateParallax);
      window.removeEventListener('resize', updateParallax);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [backgroundOffset, prefersReducedMotion]);

  return (
    <footer
      ref={footerRef}
      className='relative mt-12 w-full overflow-hidden border-t border-gray-200 bg-gray-50 px-[5%] py-12 text-center text-gray-600 dark:border-white/10 dark:bg-gray-950 dark:text-white/70'
    >
      <motion.div
        aria-hidden='true'
        style={{ y: backgroundY }}
        className='pointer-events-none absolute -inset-x-10 -top-16 bg-[radial-gradient(ellipse_at_50%_100%,rgba(249,115,22,0.10),transparent_65%)]'
      />
      <div className='relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-3'>
        <a
          href='#'
          className='font-jolly text-3xl text-gray-900 transition-colors hover:text-orange-600 dark:text-white dark:hover:text-orange-400'
        >
          Mahmud
          <span className='text-orange-600 dark:text-orange-500'>
            {' '}
            Abdulazeez
          </span>
        </a>
        <p className='text-sm md:text-base'>
          &copy; {new Date().getFullYear()} All rights reserved ❣️.
        </p>
        <nav aria-label='Social links' className='flex items-center gap-3'>
          <a
            aria-label='LinkedIn'
            className='grid h-10 w-10 place-items-center rounded-full border border-gray-300 bg-white text-gray-800 transition-colors hover:border-orange-500 hover:text-orange-600 dark:border-white/15 dark:bg-white/5 dark:text-gray-200 dark:hover:text-orange-400'
            href='https://www.linkedin.com/in/mahmudabdulazeez'
            target='_blank'
            rel='noreferrer'
          >
            <FaLinkedin />
          </a>
          <a
            aria-label='X'
            className='grid h-10 w-10 place-items-center rounded-full border border-gray-300 bg-white text-gray-800 transition-colors hover:border-orange-500 hover:text-orange-600 dark:border-white/15 dark:bg-white/5 dark:text-gray-200 dark:hover:text-orange-400'
            href='https://twitter.com/MahmudEnesi'
            target='_blank'
            rel='noreferrer'
          >
            <FaXTwitter />
          </a>
          <a
            aria-label='GitHub'
            className='grid h-10 w-10 place-items-center rounded-full border border-gray-300 bg-white text-gray-800 transition-colors hover:border-orange-500 hover:text-orange-600 dark:border-white/15 dark:bg-white/5 dark:text-gray-200 dark:hover:text-orange-400'
            href='https://www.github.com/Mahmud1087'
            target='_blank'
            rel='noreferrer'
          >
            <FaGithub />
          </a>
        </nav>
      </div>

      <motion.a
        initial={prefersReducedMotion ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        href='#'
        aria-label='Back to top'
        className='group fixed bottom-6 right-4 z-40 grid h-10 w-10 place-items-center rounded-full bg-orange-600 text-white shadow-lg transition-colors hover:bg-orange-500 active:scale-95 sm:bottom-10 sm:right-16'
      >
        <FaArrowUp className='text-sm transition-transform group-hover:-translate-y-1' />
      </motion.a>

      <div className='fixed bottom-6 left-4 z-40 sm:hidden'>
        <ThemeSwitcher />
      </div>
    </footer>
  );
};

export default Footer;
