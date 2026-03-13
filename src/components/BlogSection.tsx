import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Skeleton } from './Skeleton';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type Post = {
  title: string;
  excerpt: string;
  uri: string;
  date: string;
  author: {
    node: {
      name: string;
    }
  }
  featuredImage?: {
    node: {
      sourceUrl: string;
      altText: string;
    }
  }
};

interface BlogSectionProps {
  posts: Post[];
  loading?: boolean;
}

export default function BlogSection({ posts, loading }: BlogSectionProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (loading) return;
    const ctx = gsap.context(() => {
      gsap.from('.blog-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, [posts, loading]);

  return (
    <section id="blog" ref={containerRef} className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600 mb-4">Latest Writings</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl">Thoughts, tutorials, and insights about web development.</p>
          </div>
          <a href="#" className="hidden sm:inline-block text-purple-600 dark:text-purple-400 font-medium hover:underline">View all articles &rarr;</a>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col">
                <Skeleton className="aspect-[16/10] rounded-2xl mb-6 opacity-50" />
                <Skeleton className="h-4 w-1/3 mb-3 rounded-md" />
                <Skeleton className="h-7 w-full mb-3 rounded-lg" />
                <Skeleton className="h-4 w-full mb-1 rounded-md" />
                <Skeleton className="h-4 w-2/3 mb-4 rounded-md" />
                <Skeleton className="h-4 w-20 rounded-md" />
              </div>
            ))}
          </div>
        ) : (!posts || posts.length === 0) ? (
          <div className="text-center py-12 bg-slate-50 dark:bg-slate-900/30 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <p className="text-slate-500 dark:text-slate-400">No blog posts found. Please add posts in WordPress.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <div key={index} className="blog-card flex flex-col group cursor-pointer">
                <div className="aspect-[16/10] bg-slate-200 dark:bg-slate-800 rounded-2xl mb-6 overflow-hidden relative">
                   {post.featuredImage?.node?.sourceUrl ? (
                     <img 
                       src={post.featuredImage.node.sourceUrl} 
                       alt={post.featuredImage.node.altText || post.title}
                       className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                     />
                   ) : (
                     <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-600/20 group-hover:scale-105 transition-transform duration-500"></div>
                   )}
                </div>
                <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-3 space-x-3">
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{post.author?.node?.name || 'Admin'}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <div 
                  className="text-slate-600 dark:text-slate-300 line-clamp-3 mb-4"
                  dangerouslySetInnerHTML={{ __html: post.excerpt }}
                />
                <div className="mt-auto text-blue-600 dark:text-blue-400 font-medium group-hover:underline">
                  Read article
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

