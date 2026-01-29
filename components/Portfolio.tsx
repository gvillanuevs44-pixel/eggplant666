import React from 'react';
import { BOOKS } from '../constants';
import { Sparkles, ArrowRight } from 'lucide-react';

interface PortfolioProps {
  onEditImage?: (src: string) => void;
}

const Portfolio: React.FC<PortfolioProps> = ({ onEditImage }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
         <div>
            <span className="text-chinese-red text-xs font-bold tracking-widest uppercase mb-2 block">Selected Works</span>
            <h2 className="text-4xl font-serif font-bold text-ink">书籍设计 Book Design</h2>
         </div>
         <div className="w-24 h-[1px] bg-stone-300 mb-2 hidden md:block"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-16 gap-y-24">
        {BOOKS.map((book, index) => (
          <div key={book.id} className={`group cursor-pointer flex flex-col ${index % 2 === 1 ? 'md:mt-24' : ''}`}>
            
            {/* Image Container with Edit Overlay */}
            <div className="relative overflow-hidden aspect-[3/4] mb-8 bg-stone-100 shadow-sm transition-shadow hover:shadow-xl">
              <img 
                src={book.imageUrl} 
                alt={book.title}
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
              
              {/* Edit Button Overlay */}
              {onEditImage && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditImage(book.imageUrl);
                  }}
                  className="absolute top-4 right-4 bg-white/90 hover:bg-chinese-red text-ink hover:text-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 z-30"
                  title="AI Edit"
                >
                  <Sparkles className="w-5 h-5" />
                </button>
              )}

              {/* View Overlay */}
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/5 transition-colors duration-500 pointer-events-none"></div>
            </div>
            
            {/* Minimalist Info */}
            <div className="pr-4">
               <div className="flex items-center gap-4 mb-2">
                 <span className="text-[10px] font-sans text-chinese-red font-bold uppercase tracking-widest">{book.category}</span>
                 <span className="h-[1px] flex-1 bg-stone-200"></span>
                 <span className="text-[10px] font-sans text-stone-400">{book.year}</span>
               </div>
               
               <h3 className="text-3xl font-display font-medium text-ink mb-3 group-hover:text-chinese-red transition-colors">
                 {book.title}
               </h3>
               
               <p className="text-stone-500 font-serif text-sm leading-relaxed line-clamp-3 mb-4">
                 {book.description}
               </p>
               
               <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ink group-hover:translate-x-2 transition-transform duration-300">
                 View Case <ArrowRight className="w-3 h-3 text-chinese-red" />
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;