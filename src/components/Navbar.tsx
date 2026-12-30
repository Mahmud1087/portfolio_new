import { Logo, NavLinks, ThemeSwitcher } from '../components/main';

type NavbarProps = {
  onContactClick: (trigger: HTMLElement) => void;
};

const Navbar = ({ onContactClick }: NavbarProps) => {
  return (
    <nav
      aria-label='Main navigation'
      className='fixed left-0 top-0 z-40 flex w-full items-center justify-between sm:left-1/2 sm:right-1/2 sm:top-6 sm:w-[95%] sm:-translate-x-1/2 lg:w-[90%]'
    >
      <Logo />
      <NavLinks />
      <div className='hidden items-center gap-3 sm:flex'>
        <button
          type='button'
          onClick={(event) => onContactClick(event.currentTarget)}
          className='hidden rounded-md bg-orange-500 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 lg:inline-flex'
        >
          Let&apos;s Talk
        </button>
        <ThemeSwitcher />
      </div>
    </nav>
  );
};
export default Navbar;
