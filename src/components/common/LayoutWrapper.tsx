'use client';

import { ProgressProvider } from '@/context/ProgressProvider';
import { ReactNode } from 'react';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

interface LayoutWrapperProps {
  children: ReactNode;
}

export const LayoutWrapper = ({ children }: LayoutWrapperProps) => {
  return (
    <ProgressProvider>
      <div className="min-h-screen flex flex-col">
        <a href="#contenido" className="skip-link">
          Saltar al contenido principal
        </a>
        <Navbar />
        <div id="contenido" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </div>
        <Footer />
      </div>
    </ProgressProvider>
  );
};
