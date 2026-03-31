import React, { useEffect } from 'react';
import { Toaster } from 'sonner';
import { ThemeProvider } from './contexts/ThemeContext';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';


export default function App() {
  useEffect(() => {
    // Add smooth scrolling behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Set default font
    document.body.style.fontFamily = 'Inter, sans-serif';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {/* Toast Notifications */}
        <Toaster 
          position="top-center" 
          richColors 
          closeButton
          theme="system"
        />
        
        {/* Navigation */}
        <Navigation />
        
        {/* Main Content */}
        <main>
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <Process />
          <Pricing />
          <Testimonials />
          <Contact />
        </main>
        
        {/* Footer */}
        <Footer />
        
        {/* Custom Scrollbar Styles */}
        <style>{`
          /* Custom Scrollbar */
          ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
          }
          
          ::-webkit-scrollbar-track {
            background: var(--background);
          }
          
          ::-webkit-scrollbar-thumb {
            background: var(--primary);
            border-radius: 4px;
          }
          
          ::-webkit-scrollbar-thumb:hover {
            background: var(--secondary);
          }
          
          /* Firefox Scrollbar */
          * {
            scrollbar-width: thin;
            scrollbar-color: var(--primary) var(--background);
          }
          
          /* Smooth Transitions for Theme */
          * {
            transition-property: background-color, border-color, color;
            transition-duration: 400ms;
            transition-timing-function: ease-in-out;
          }
          
          /* Preserve specific transition overrides */
          *[style*="transition"] {
            transition: inherit !important;
          }
          
          /* Grain Texture Overlay */
          body::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            opacity: 0.03;
            z-index: 9999;
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          }
        `}</style>
      </div>
    </ThemeProvider>
  );
}
