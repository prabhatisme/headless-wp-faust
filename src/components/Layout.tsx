import Navbar from './Navbar';
import React from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {children}
      </main>
      <footer className="py-8 text-center text-slate-500 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50">
        <p>© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
      </footer>
    </>
  );
}
