import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsSection() {
  const containerRef = useRef<HTMLElement>(null);
  
  const testimonials = [
    {
      name: 'Sarah Jenkins',
      role: 'CEO at TechStart',
      content: 'Absolutely thrilled with the new headless WordPress site. The performance and animations are top-notch!',
      avatar: 'SJ'
    },
    {
      name: 'Michael Chen',
      role: 'Marketing Director',
      content: 'Integrating Faust.js and GSAP revolutionized our portfolio performance. Highly recommend this developer.',
      avatar: 'MC'
    },
    {
      name: 'Emily Davis',
      role: 'Design Lead',
      content: 'The attention to detail and pixel-perfect implementation of our complex designs was incredibly impressive.',
      avatar: 'ED'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testimonial-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="testimonials" ref={containerRef} className="py-24 relative bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600 mb-4">Client Testimonials</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Don't just take my word for it. Here's what others have to say.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <div key={index} className="testimonial-card bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700/50 relative">
              <div className="absolute top-6 right-6 text-6xl text-slate-200 dark:text-slate-700 font-serif leading-none">"</div>
              <p className="text-slate-600 dark:text-slate-300 mb-8 relative z-10 font-medium">"{test.content}"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  {test.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{test.name}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
