import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { projectsData } from '../libs/data';
import { useScrollView } from '../libs/hooks';
import SectionHeading from './SectionHeading';
import SingleProject from './SingleProject';

const PROJECTS_TO_SHOW = 6;

const Projects = () => {
  const { ref } = useScrollView('Projects', 0.1);
  const [showAll, setShowAll] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const visibleProjects =
    projectsData.length > PROJECTS_TO_SHOW && !showAll
      ? projectsData.slice(0, PROJECTS_TO_SHOW)
      : projectsData;

  return (
    <section
      ref={ref}
      id='projects'
      className='scroll-mt-28 w-[90%] max-w-6xl py-16'
    >
      <SectionHeading
        number='02'
        title='Projects'
        subtitle='Selected work and live applications.'
      />
      <motion.div
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true, amount: 0.1 }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08 },
          },
        }}
        className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
      >
        {visibleProjects.map((project, index) => (
          <SingleProject
            key={project.projectName}
            project={project}
            index={index}
          />
        ))}
      </motion.div>
      {projectsData.length > PROJECTS_TO_SHOW && (
        <div className='mt-10 flex justify-center'>
          <button
            type='button'
            aria-expanded={showAll}
            onClick={() => setShowAll((current) => !current)}
            className='rounded-md border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-800 transition hover:border-orange-500 hover:text-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:border-white/20 dark:text-white dark:hover:text-orange-400'
          >
            {showAll ? 'Show Fewer Projects' : 'View All Projects'}
          </button>
        </div>
      )}
    </section>
  );
};

export default Projects;
