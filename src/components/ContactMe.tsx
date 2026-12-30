import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, LoaderCircle, Send, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { sendCustomEmail } from '../libs/send-custom-email';
// import { useScrollView } from '../libs/hooks';
import type { UserDetailsType } from '../libs/types';
import SectionHeading from './SectionHeading';
import cta_image from '../assets/cta_img.png';

type ContactMeProps = {
  isOpen: boolean;
  onOpen: (trigger: HTMLElement) => void;
  onClose: () => void;
};

const emptyDetails: UserDetailsType = {
  name: '',
  email: '',
  message: '',
};

const ContactMe = ({ isOpen, onOpen, onClose }: ContactMeProps) => {
  const [details, setDetails] = useState<UserDetailsType>(emptyDetails);
  const [loading, setLoading] = useState(false);
  // const { ref } = useScrollView('Contact', 0.5);
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusFrame = window.requestAnimationFrame(() =>
      firstInputRef.current?.focus(),
    );
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape' && !loading) {
        onClose();
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusableElements =
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not(:disabled), a[href], input:not(:disabled), textarea:not(:disabled), select, [tabindex]:not([tabindex="-1"])',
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
    };
  }, [isOpen, loading, onClose]);

  const msgSent = () =>
    toast.success('Message sent, will get back to you soon', {
      position: 'top-center',
      closeOnClick: true,
    });

  const errorMsg = (message: string) =>
    toast.error(message, {
      position: 'top-center',
      closeOnClick: true,
    });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await sendCustomEmail(details);
      if (response.status !== 200) {
        errorMsg(response.text);
        return;
      }

      setDetails(emptyDetails);
      msgSent();
      onClose();
    } catch (error) {
      if (error instanceof Error) {
        errorMsg(error.message);
      } else {
        errorMsg('Unable to send your message. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setDetails((previous) => ({ ...previous, [name]: value }));
  };

  return (
    <>
      <section
        // ref={ref}
        id='contact'
        className='scroll-mt-28 w-[90%] max-w-6xl py-16'
      >
        <div className='relative overflow-x-hidden grid rounded-2xl bg-gray-900 px-6 py-10 text-white shadow-xl dark:bg-gray-800 sm:px-10 lg:px-16 md:grid-cols-2 md:gap-16'>
          <aside>
            <div
              aria-hidden='true'
              className='pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-orange-400/15'
            />
            <div
              aria-hidden='true'
              className='pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-orange-400/15'
            />
            <div className='relative z-10 max-w-3xl'>
              <SectionHeading
                number='06'
                title="Let's talk"
                subtitle="Have a project in mind? Tell me what you're building and let's explore how I can help."
                inverted
              />
              <p className='max-w-xl text-sm text-gray-300 sm:text-base'>
                You can also reach me directly at{' '}
                <a
                  href='mailto:abdulazeezm578@gmail.com'
                  className='font-semibold text-white underline decoration-orange-500 underline-offset-4'
                >
                  abdulazeezm578@gmail.com
                </a>
                .
              </p>
              <button
                type='button'
                onClick={(event) => onOpen(event.currentTarget)}
                className='mt-7 inline-flex items-center gap-3 rounded-md bg-orange-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300'
              >
                Send a Message
                <ArrowRight size={18} aria-hidden='true' />
              </button>
            </div>
          </aside>

          <aside className='hidden sm:flex w-[420px] right-0 h-full absolute z-10 rounded-xl'>
            <img
              src={cta_image}
              alt='Mahmud Abdulazeez'
              className='h-full w-full object-cover'
            />
          </aside>
        </div>
      </section>

      <ToastContainer />
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className='fixed inset-0 z-[90] flex items-center justify-center bg-gray-950/70 p-4 backdrop-blur-sm'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget && !loading) onClose();
            }}
          >
            <motion.div
              ref={dialogRef}
              role='dialog'
              aria-modal='true'
              aria-labelledby='contact-dialog-title'
              tabIndex={-1}
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
              className='relative max-h-[min(90vh,54rem)] w-full max-w-xl overflow-y-auto rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-2xl dark:border-white/10 dark:bg-gray-900 sm:p-9'
            >
              <button
                type='button'
                aria-label='Close contact form'
                disabled={loading}
                onClick={onClose}
                className='absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-gray-600 transition hover:bg-gray-200 hover:text-gray-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 disabled:opacity-50 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white'
              >
                <X size={20} />
              </button>

              <h2
                id='contact-dialog-title'
                className='mt-2 pr-12 text-3xl font-semibold text-gray-900 dark:text-white'
              >
                Start a conversation
              </h2>
              <p className='mt-2 text-base text-gray-600 dark:text-gray-400'>
                I&apos;ll get back to you as soon as I can.
              </p>

              <form onSubmit={handleSubmit} className='mt-7 space-y-5'>
                <label className='block'>
                  <span className='mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200'>
                    Name
                  </span>
                  <input
                    ref={firstInputRef}
                    id='contact-name'
                    name='name'
                    type='text'
                    value={details.name}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    autoComplete='name'
                    className='w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:opacity-60 dark:border-white/15 dark:bg-gray-800 dark:text-white'
                  />
                </label>
                <label className='block'>
                  <span className='mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200'>
                    Email
                  </span>
                  <input
                    id='contact-email'
                    name='email'
                    type='email'
                    value={details.email}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    autoComplete='email'
                    className='w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:opacity-60 dark:border-white/15 dark:bg-gray-800 dark:text-white'
                  />
                </label>
                <label className='block'>
                  <span className='mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200'>
                    Message
                  </span>
                  <textarea
                    id='contact-message'
                    name='message'
                    value={details.message}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    rows={5}
                    className='w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 disabled:opacity-60 dark:border-white/15 dark:bg-gray-800 dark:text-white'
                  />
                </label>
                <button
                  type='submit'
                  disabled={loading}
                  className='inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-orange-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500 disabled:cursor-not-allowed disabled:opacity-70'
                >
                  {loading ? (
                    <>
                      {prefersReducedMotion ? (
                        <LoaderCircle size={18} aria-hidden='true' />
                      ) : (
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{
                            repeat: Infinity,
                            duration: 0.9,
                            ease: 'linear',
                          }}
                        >
                          <LoaderCircle size={18} aria-hidden='true' />
                        </motion.span>
                      )}
                      Sending…
                    </>
                  ) : (
                    <span className='flex items-center gap-3'>
                      Send Message <Send size={18} aria-hidden='true' />
                    </span>
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ContactMe;
