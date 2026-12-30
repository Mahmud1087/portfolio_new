import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CalendarDays, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { experiences } from '../libs/data';
import { useScrollView } from '../libs/hooks';
import SectionHeading from './SectionHeading';

type ExperienceItem = (typeof experiences)[number];
type CompanyGroup = {
  company: string;
  roles: ExperienceItem[];
  period?: string;
  image?: string;
};

const companyGroups = experiences.reduce<CompanyGroup[]>((groups, role) => {
  const companyGroup = groups.find((group) => group.company === role.company);
  if (companyGroup) {
    companyGroup.roles.push(role);
  } else {
    groups.push({
      company: role.company,
      roles: [role],
      period: role.period,
      image: role.image,
    });
  }
  return groups;
}, []);

const Experience = () => {
  const { ref } = useScrollView('Experience', 0.1);
  const [selectedCompany, setSelectedCompany] = useState<CompanyGroup | null>(
    null,
  );
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedCompany) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusFrame = window.requestAnimationFrame(() =>
      closeButtonRef.current?.focus(),
    );
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCompany(null);
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusableElements =
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])',
          );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [selectedCompany]);

  const closeModal = () => setSelectedCompany(null);

  return (
    <section
      ref={ref}
      id='experience'
      className='scroll-mt-28 w-[90%] max-w-6xl py-16'
    >
      <SectionHeading
        number='04'
        title='Experience'
        subtitle='Teams and products I have contributed to.'
      />
      <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
        {companyGroups.map((group, index) => (
          <motion.button
            key={group.company}
            type='button'
            initial={prefersReducedMotion ? 'rest' : 'hidden'}
            whileInView={prefersReducedMotion ? 'rest' : 'visible'}
            whileHover={prefersReducedMotion ? undefined : 'hover'}
            whileFocus={prefersReducedMotion ? undefined : 'hover'}
            variants={{
              hidden: { opacity: 0, y: 18 },
              rest: { opacity: 1, y: 0 },
              visible: { opacity: 1, y: 0 },
              hover: { opacity: 1, y: -4 },
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.4,
              delay: prefersReducedMotion ? 0 : index * 0.08,
            }}
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setSelectedCompany(group);
            }}
            aria-haspopup='dialog'
            aria-label={`View experience at ${group.company}`}
            className='group overflow-hidden rounded-xl border border-gray-200 bg-white text-left shadow-sm transition-shadow hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500 dark:border-white/10 dark:bg-gray-800/70'
          >
            <div className='relative flex h-56 items-end overflow-hidden bg-gradient-to-br from-gray-800 via-gray-900 to-orange-950 p-6'>
              <aside className='absolute left-0 top-0 transition-transform duration-500 group-hover:-translate-y-2 h-full w-full'>
                <img src={group.image} className='w-full h-full object-cover' />
              </aside>
              <div className='absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-900/20 to-transparent' />

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  rest: { opacity: 0, y: 8 },
                  visible: { opacity: 0, y: 8 },
                  hover: { opacity: 1, y: 0 },
                }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
                className='absolute inset-0 hidden flex-col justify-end gap-2 bg-gray-900/30 p-6 md:flex'
              ></motion.div>
            </div>
            <div className='p-5'>
              <h3 className='text-xl font-semibold text-gray-900 dark:text-white'>
                {group.company}
              </h3>
              <p className='mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300'>
                {group.roles.map((role) => role.title).join(' · ')}
              </p>
              <p className='mt-3 text-xs text-gray-500 dark:text-gray-400 md:hidden'>
                {group.roles.map((role) => role.period).join(' · ')}
                <span className='block'>Location not specified</span>
              </p>
              <span className='mt-1 flex items-center gap-2 text-sm text-white/70'>
                <CalendarDays size={14} aria-hidden='true' />
                {group.period}
              </span>
              <span className='mt-4 inline-flex items-center gap-2 text-sm font-semibold text-orange-700 dark:text-orange-400'>
                View responsibilities
                <span aria-hidden='true'>↗</span>
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedCompany && (
          <motion.div
            className='fixed inset-0 z-[80] flex items-center justify-center bg-gray-950/70 p-4 backdrop-blur-sm'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeModal();
            }}
          >
            <motion.div
              ref={dialogRef}
              role='dialog'
              aria-modal='true'
              aria-labelledby='experience-dialog-title'
              tabIndex={-1}
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
              className='relative max-h-[min(88vh,52rem)] w-full max-w-3xl overflow-y-auto rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-gray-900 sm:p-9'
            >
              <button
                ref={closeButtonRef}
                type='button'
                aria-label='Close experience details'
                onClick={closeModal}
                className='absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-gray-600 transition hover:bg-gray-100 hover:text-gray-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white'
              >
                <X size={20} />
              </button>
              <p className='text-xs font-bold uppercase tracking-[0.18em] text-orange-600 dark:text-orange-400'>
                Experience
              </p>
              <h3
                id='experience-dialog-title'
                className='mt-2 pr-12 text-3xl font-semibold text-gray-900 dark:text-white'
              >
                {selectedCompany.company}
              </h3>
              <div className='mt-7 space-y-7'>
                {selectedCompany.roles.map((role) => (
                  <article
                    key={`${role.title}-${role.period}`}
                    className='border-t border-gray-200 pt-6 dark:border-white/10'
                  >
                    <h4 className='text-lg font-semibold text-gray-900 dark:text-white'>
                      {role.title}
                    </h4>
                    <p className='mt-1 text-sm text-gray-500 dark:text-gray-400'>
                      {role.period} · {role.location}
                    </p>
                    <div className='mt-4 space-y-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300'>
                      {role.description}
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;
