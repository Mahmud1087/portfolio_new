import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import type { projectsData } from '../libs/data';

type ProjectProps = {
  project: (typeof projectsData)[number];
  index: number;
};

const SingleProject = ({ project, index }: ProjectProps) => {
  const prefersReducedMotion = useReducedMotion();
  const detailsId = `project-details-${index}`;

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: prefersReducedMotion ? 0 : 0.42,
            delay: prefersReducedMotion ? 0 : index * 0.035,
          },
        },
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      className='overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-xl dark:border-white/10 dark:bg-gray-800/70'
    >
      <aside
        aria-label={`Open ${project.projectName} live project in a new tab`}
        className='group/image relative block focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500'
      >
        <div className='relative aspect-[5/4] overflow-hidden bg-gray-200 dark:bg-gray-700'>
          <img
            src={project.imageUrl}
            alt={`${project.projectName} project screenshot`}
            loading='lazy'
            className='h-full w-full object-cover transition-transform duration-700 group-hover/image:scale-105 motion-reduce:transition-none motion-reduce:group-hover/image:scale-100'
          />
          <div className='absolute inset-0 bg-gray-950/10 transition-colors group-hover/image:bg-gray-950/40 group-focus-visible/image:bg-gray-950/40' />
          {project.status === 'In-Progress' && (
            <span className='absolute left-4 top-4 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white'>
              In progress
            </span>
          )}
          <div className='flex justify-center flex-wrap items-center gap-3 absolute inset-x-0 bottom-5'>
            <a href={project.url} target='_blank' rel='noreferrer' className=''>
              <span className='flex translate-y-2 justify-center opacity-0 transition duration-300 group-hover/image:translate-y-0 group-hover/image:opacity-100 group-focus-visible/image:translate-y-0 group-focus-visible/image:opacity-100'>
                <span className='inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-lg'>
                  {project.hasMoreLinks ? project.mainUrlName : 'Go to website'}
                  <ExternalLink aria-hidden='true' size={15} />
                </span>
              </span>
            </a>
            {project.hasMoreLinks &&
              project.moreLinks.map((link, index) => {
                return (
                  <a
                    href={link.url}
                    key={index}
                    target='_blank'
                    rel='noreferrer'
                    className=''
                  >
                    <span className='flex translate-y-2 justify-center opacity-0 transition duration-300 group-hover/image:translate-y-0 group-hover/image:opacity-100 group-focus-visible/image:translate-y-0 group-focus-visible/image:opacity-100'>
                      <span className='inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-lg'>
                        {link.name}
                        <ExternalLink aria-hidden='true' size={15} />
                      </span>
                    </span>
                  </a>
                );
              })}
          </div>
        </div>
      </aside>

      <div className='p-5 sm:p-6'>
        <div className='flex items-start justify-between gap-3'>
          <h3 className='text-xl font-semibold text-gray-900 dark:text-white'>
            {project.projectName}
          </h3>
          <a
            href={project.url}
            target='_blank'
            rel='noreferrer'
            aria-label={`Open ${project.projectName} live project in a new tab`}
            className='mt-1 shrink-0 rounded-sm text-gray-400 transition-colors hover:text-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:hover:text-orange-400'
          >
            <ExternalLink aria-hidden='true' size={18} />
          </a>
        </div>

        <div className='mt-3'>
          <motion.div
            id={detailsId}
            initial={false}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              ease: 'easeInOut',
            }}
            className='overflow-hidden'
          >
            <div className='pt-3'>
              <p className='text-sm leading-relaxed text-gray-600 dark:text-gray-300'>
                {project.description}
              </p>
              <div className='mt-4 flex flex-wrap gap-2'>
                {project.stackUsed.map((stack) => (
                  <span
                    key={stack}
                    className='rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-600 dark:border-white/10 dark:text-gray-300'
                  >
                    {stack}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
};

export default SingleProject;
