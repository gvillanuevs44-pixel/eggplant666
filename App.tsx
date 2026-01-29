import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Writing from './components/Writing';
import Hobbies from './components/Hobbies';
import ImageEditor from './components/ImageEditor';
import { ViewState } from './types';

export default function App() {
  const [currentView, setCurrentView] = React.useState<ViewState>(ViewState.HOME);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingImageSrc, setEditingImageSrc] = useState<string>('');

  // Function to handle scrolling
  const scrollToSection = (view: ViewState) => {
    setCurrentView(view);
    const element = document.getElementById(view);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenEditor = (src: string) => {
    setEditingImageSrc(src);
    setEditorOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-paper font-serif selection:bg-chinese-red selection:text-white">
      
      <ImageEditor 
        isOpen={editorOpen} 
        onClose={() => setEditorOpen(false)} 
        imageSrc={editingImageSrc} 
      />

      {/* Background Layer: Crane & Qilin Vibe (Abstract/Watermark) */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Paper Texture Overlay */}
        <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]"></div>
        
        {/* The Red Sun */}
        <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-chinese-red rounded-full opacity-5 blur-3xl"></div>
        
        {/* Crane Abstract (Top Left) */}
        <div className="absolute top-10 left-10 opacity-10 transform -rotate-12">
            <img src="https://images.unsplash.com/photo-1535083252457-6080fe29be45?q=80&w=600&auto=format&fit=crop" alt="Crane Vibes" className="w-64 h-auto mix-blend-multiply mask-image-fade" />
        </div>

        {/* Qilin/Stone Abstract (Bottom Right) */}
        <div className="absolute bottom-0 right-0 opacity-10">
           <img src="https://images.unsplash.com/photo-1603816694508-4b712c9e7a88?q=80&w=800&auto=format&fit=crop" alt="Traditional Texture" className="w-96 h-auto mix-blend-multiply" />
        </div>
      </div>

      <div className="relative z-10">
        <Navbar currentView={currentView} setView={scrollToSection} />
        
        <main className="space-y-0">
          <section id={ViewState.HOME}>
            <Hero setView={scrollToSection} />
          </section>
          
          <section id={ViewState.ABOUT} className="pt-20">
            <About />
          </section>

          <section id={ViewState.PORTFOLIO} className="pt-20">
            <Portfolio onEditImage={handleOpenEditor} />
          </section>
          
          <section id={ViewState.WRITING} className="pt-20">
            <Writing />
          </section>
          
          <section id={ViewState.HOBBIES} className="pt-20 pb-32">
            <Hobbies onEditImage={handleOpenEditor} />
          </section>
        </main>

        <footer className="py-8 text-center text-stone-400 text-xs tracking-widest uppercase border-t border-stone-200/50">
          <p>© 2024 Alex.Edit | Editing & Publishing Portfolio</p>
        </footer>
      </div>
    </div>
  );
}