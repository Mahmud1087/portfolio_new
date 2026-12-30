import {
  AboutMe,
  ContactMe,
  Experience,
  Footer,
  Hero,
  Navbar,
  Projects,
  Services,
  Skills,
  Testimonials,
} from './components/main';
import ActiveSectionProvider from './context/avtive-section-context';
import DarkModeContextProvider from './context/dark-mode-context';
import { useRef, useState } from 'react';

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const contactTriggerRef = useRef<HTMLElement | null>(null);

  const openContact = (trigger: HTMLElement) => {
    contactTriggerRef.current = trigger;
    setIsContactOpen(true);
  };

  const closeContact = () => {
    setIsContactOpen(false);
    window.requestAnimationFrame(() => contactTriggerRef.current?.focus());
  };

  return (
    <div className='min-h-screen w-full bg-gray-200 dark:bg-gray-900'>
      <ActiveSectionProvider>
        <DarkModeContextProvider>
          <Navbar onContactClick={openContact} />
          <main className='flex w-full flex-col items-center'>
            <Hero />
            <AboutMe />
            <Services />
            <Projects />
            <Skills />
            <Experience />
            <Testimonials />
            <ContactMe
              isOpen={isContactOpen}
              onOpen={openContact}
              onClose={closeContact}
            />
          </main>
          <Footer />
        </DarkModeContextProvider>
      </ActiveSectionProvider>
    </div>
  );
}

export default App;
