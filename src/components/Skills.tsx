import { SectionHeading } from '../components/main';
import { skillsData } from '../libs/data';
// import { useScrollView } from '../libs/hooks';
import { motion } from 'framer-motion';

const Skills = () => {
  // const { ref } = useScrollView('Skills', 0.5);
  const fadeInAnimationVariants = {
    initial: {
      opacity: 0,
      y: 100,
    },
    animate: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.05 * index,
      },
    }),
  };

  return (
    <section
      id='skills'
      // ref={ref}
      className='w-[90%] max-w-6xl flex flex-col gap-8 scroll-mt-28 mb-16 mt-10'
    >
      <SectionHeading number='03' title='Skills' />
      <section
        id='skills'
        // ref={ref}
        className='flex flex-col gap-8 text-center'
      >
        <div className='flex justify-center gap-3 flex-wrap'>
          {skillsData.map((skill, i) => {
            return (
              <motion.div
                key={i}
                className='bg-white px-4 py-1 border border-black/[0.1] shadow-lg shadow-black/15 rounded-md dark:bg-white/10 dark:font-[300] dark:text-white'
                variants={fadeInAnimationVariants}
                initial='initial'
                whileInView='animate'
                custom={i}
              >
                {skill}
              </motion.div>
            );
          })}
        </div>
      </section>
    </section>
  );
};
export default Skills;
