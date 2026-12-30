type SectionHeadingProps = {
  number: string;
  title: string;
  subtitle?: string;
  jolly?: boolean;
  inverted?: boolean;
};

const SectionHeading = ({
  number,
  title,
  subtitle,
  jolly = false,
  inverted = false,
}: SectionHeadingProps) => {
  return (
    <div className='relative mb-10 font-jolly'>
      <p className='mb-2 text-lg font-spartan font-bold tracking-wide text-orange-600 dark:text-orange-500'>
        {number}.
      </p>
      <div className='relative isolate w-fit'>
        <span
          aria-hidden='true'
          className={`pointer-events-none absolute -left-1 -top-5 -z-10 select-none whitespace-nowrap text-4xl font-bold uppercase leading-none text-transparent sm:text-7xl md:text-8xl ${
            inverted
              ? '[-webkit-text-stroke:1px_rgba(255,255,255,0.14)]'
              : '[-webkit-text-stroke:1px_rgba(17,24,39,0.12)] dark:[-webkit-text-stroke:1px_rgba(255,255,255,0.12)]'
          }`}
        >
          {title}
        </span>
        <h2
          className={`relative text-4xl leading-tight sm:text-5xl ${
            inverted ? 'text-white' : 'text-gray-900 dark:text-white'
          } ${jolly ? 'font-jolly font-normal' : 'font-semibold'}`}
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p
          className={`mt-6 max-w-2xl text-base md:text-lg leading-relaxed font-spartan ${
            inverted ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
