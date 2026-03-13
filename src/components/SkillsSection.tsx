import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SkillsSection() {
  const containerRef = useRef<HTMLElement>(null);
  
  const skills = [
    { name: 'Next.js', level: 90 },
    { name: 'React', level: 95 },
    { name: 'TypeScript', level: 85 },
    { name: 'TailwindCSS', level: 95 },
    { name: 'WordPress', level: 80 },
    { name: 'GraphQL', level: 75 },
    { name: 'GSAP', level: 70 },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skill-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out'
      });
      
      gsap.from('.progress-bar', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
        scaleX: 0,
        transformOrigin: "left center",
        stagger: 0.1,
        duration: 1,
        ease: 'power2.out',
        delay: 0.2
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={containerRef} className="py-24 relative bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600 mb-4">My Skills</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Technologies and tools I use to build modern digital experiences.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50 hover:shadow-md transition-shadow">
              <div className="flex justify-between mb-2">
                <span className="font-medium text-slate-800 dark:text-slate-200">{skill.name}</span>
                <span className="text-slate-500 dark:text-slate-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="progress-bar bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full" 
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
