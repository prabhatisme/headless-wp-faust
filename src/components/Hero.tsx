import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Image from 'next/image';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      // Parallax effect on mouse move
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        const xPercent = (e.clientX / width - 0.5) * 2; // -1 to 1
        const yPercent = (e.clientY / height - 0.5) * 2; // -1 to 1

        gsap.to('.parallax-item', {
          x: (i) => xPercent * (i + 1) * 15,
          y: (i) => yPercent * (i + 1) * 10,
          duration: 1,
          ease: 'power2.out',
        });

        // Glow follow
        gsap.to(glowRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.8,
          ease: 'power2.out'
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      // Entrance animations
      tl.from('.reveal-text', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.1,
      })
      .from(subtitleRef.current, {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      }, '-=0.8')
      .from(buttonsRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.7)'
      }, '-=0.6')
      .from(imageRef.current, {
        scale: 0.8,
        opacity: 0,
        rotate: 5,
        duration: 1.5,
        ease: 'expo.out'
      }, '-=1.2');

      // Floating animation for the image
      gsap.to(imageRef.current, {
        y: 20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[100vh] flex items-center pt-20 overflow-hidden bg-slate-50 dark:bg-[#020617]">
      {/* Background Interactive Glow */}
      <div 
        ref={glowRef}
        className="absolute w-[500px] h-[500px] bg-blue-500/10 dark:bg-purple-500/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2 z-0 hidden md:block"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1 text-center md:text-left">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-semibold tracking-wide uppercase transition-all hover:bg-blue-500/20">
            Available for new projects
          </div>
          
          <h1 ref={titleRef} className="text-6xl lg:text-8xl font-black text-slate-900 dark:text-white leading-[1.1] mb-8">
            <span className="block overflow-hidden">
              <span className="reveal-text block">Designing</span>
            </span>
            <span className="block overflow-hidden">
              <span className="reveal-text block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
                Future
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="reveal-text block">Solutions.</span>
            </span>
          </h1>
          
          <p ref={subtitleRef} className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-xl mb-12 leading-relaxed">
            I craft immersive, high-performance web experiences using 
            <span className="text-slate-900 dark:text-white font-semibold"> Faust.js </span> 
            and <span className="text-slate-900 dark:text-white font-semibold"> Headless WordPress</span>.
          </p>
          
          <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
            <a href="#projects" className="group relative px-10 py-5 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98]">
              <span className="relative z-10">Explore My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
            <a href="#contact" className="px-10 py-5 rounded-2xl border-2 border-slate-200 dark:border-slate-800 font-bold text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all hover:border-slate-300 dark:hover:border-slate-700">
              Get in Touch
            </a>
          </div>
        </div>

        <div className="flex-1 relative w-full max-w-[500px] lg:max-w-none">
          {/* Main 3D Asset */}
          <div ref={imageRef} className="relative z-10 w-full aspect-square md:aspect-[4/5] lg:aspect-square overflow-hidden rounded-[2.5rem] shadow-2xl shadow-purple-500/20 border border-white/10">
            <Image 
              src="/hero-asset.png"
              alt="Hero Illustration"
              layout="fill"
              objectFit="cover"
              className="hover:scale-110 transition-transform duration-1000"
              priority
            />
          </div>

          {/* Parallax floating elements */}
          <div className="parallax-item absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-3xl blur-[2px] opacity-40 z-0 animate-pulse" />
          <div className="parallax-item absolute -bottom-12 -left-12 w-48 h-48 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full blur-[2px] opacity-30 z-0" />
          <div className="parallax-item absolute top-1/2 -right-20 w-16 h-16 bg-white/20 dark:bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl rotate-12 z-20" />
          
          {/* Glassmorphism Card */}
          <div className="parallax-item absolute bottom-10 -right-5 md:-right-10 bg-white/70 dark:bg-[#1e293b]/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/50 p-6 rounded-[2rem] shadow-2xl z-30 max-w-[240px]">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl">
                ⚡
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">Performance Focused</div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Optimized architectures using Gatsby and Faust.js for lightning fast speed.
            </p>
          </div>
        </div>
      </div>
      
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.07] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
    </section>
  );
}

