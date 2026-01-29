import React from 'react';
import { ViewState } from '../types';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  setView: (view: ViewState) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Vertical Text & Intro */}
        <div className="md:col-span-5 flex flex-col items-center md:items-start space-y-12">
           <div className="space-y-6 text-center md:text-left">
              <span className="inline-block px-3 py-1 border border-chinese-red/30 text-chinese-red text-xs font-serif tracking-[0.2em] rounded-full">
                张鹤麟 · 个人作品集
              </span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-ink leading-tight">
                以文 <br/> <span className="text-chinese-red">载道</span>
              </h1>
              <p className="font-serif text-stone-600 text-lg leading-loose max-w-md">
                专注书籍排版与学术编辑。<br/>
                Exploring the harmony between <br/>
                typography and meaning.
              </p>
           </div>

           <button 
             onClick={() => setView(ViewState.PORTFOLIO)}
             className="group flex items-center gap-3 text-sm font-serif tracking-widest uppercase text-ink hover:text-chinese-red transition-colors"
           >
             <span className="w-12 h-[1px] bg-ink group-hover:bg-chinese-red transition-colors"></span>
             View Works
           </button>
        </div>

        {/* Center/Right: Imagery */}
        <div className="md:col-span-7 relative h-[500px] md:h-[700px] flex items-center justify-center">
           {/* The Red Circle (Sun) behind image */}
           <div className="absolute w-64 h-64 md:w-96 md:h-96 bg-chinese-red rounded-full mix-blend-multiply opacity-90 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 blur-sm"></div>
           
           {/* Main Hero Image */}
           <div className="relative w-full max-w-md aspect-[3/4] overflow-hidden shadow-2xl border-4 border-paper">
              <img 
                src="https://images.unsplash.com/photo-1517457210348-703079e57d4b?q=80&w=800&auto=format&fit=crop" 
                alt="Chinese Calligraphy Brush" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
              {/* Vertical Text Overlay */}
              <div className="absolute top-6 right-6 text-white mix-blend-difference vertical-text font-serif text-2xl tracking-[0.5em] opacity-80 hidden md:block">
                  LADY SLAY
              </div>
           </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button onClick={() => setView(ViewState.ABOUT)} className="text-stone-400 hover:text-chinese-red transition-colors">
          <ArrowDown className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default Hero;