import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import { Skeleton } from './Skeleton';

type Project = {
  title: string;
  uri: string;
  featuredImage?: {
    node: {
      sourceUrl: string;
      altText: string;
    }
  }
};

interface ProjectsSectionProps {
  projects: Project[];
  loading?: boolean;
}

export default function ProjectsSection({ projects, loading }: ProjectsSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (loading) return;
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power3.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, [projects, loading]);

  return (
    <section id="projects" ref={containerRef} className="py-24 relative overflow-hidden bg-slate-50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600 mb-4">Featured Work</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Latest projects fetched directly from WordPress CPTs.</p>
        </div>
        
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto pb-12 gap-6 snap-x snap-mandatory no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {loading ? (
            [1, 2, 3].map((i) => (
              <div key={i} className="flex-none w-[85%] md:w-[31%] snap-center">
                <div className="bg-slate-100 dark:bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700/50">
                  <Skeleton className="aspect-[4/3] w-full rounded-none opacity-50" />
                  <div className="p-6">
                    <Skeleton className="h-6 w-3/4 mb-3 rounded-lg" />
                    <Skeleton className="h-4 w-full mb-4 rounded-md" />
                    <Skeleton className="h-10 w-28 rounded-xl" />
                  </div>
                </div>
              </div>
            ))
          ) : (!projects || projects.length === 0) ? (
            <div className="w-full text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700">
              <p className="text-slate-500 dark:text-slate-400">No projects found in WordPress.</p>
            </div>
          ) : (
            projects.map((project, index) => (
              <div key={index} className="project-card flex-none w-[85%] md:w-[31%] snap-center group">
                <div className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-lg transition-all duration-300 flex flex-col h-full">
                  <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-slate-700 relative overflow-hidden">
                    {project.featuredImage?.node?.sourceUrl ? (
                      <img 
                        src={project.featuredImage.node.sourceUrl} 
                        alt={project.featuredImage.node.altText || project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 flex flex-col items-center justify-center text-slate-300 group-hover:scale-105 transition-transform duration-700">
                        <span className="text-4xl">✦</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 line-clamp-2">
                      Modern visual experience built with precision and modern tools.
                    </p>
                    <a href={project.uri} className="mt-auto inline-flex items-center text-sm font-bold text-blue-600 dark:text-blue-400 group/link">
                      View Project 
                      <span className="ml-2 group-hover/link:translate-x-1 transition-transform">&rarr;</span>
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Custom Progress/Scroll indicator can be added here */}
      </div>
      
      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}


