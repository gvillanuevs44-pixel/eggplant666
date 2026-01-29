import React from 'react';
import { PenTool, Coffee, BookOpen } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        
        {/* Text Content */}
        <div className="space-y-8">
          <div>
             <h2 className="text-3xl font-serif font-bold text-ink mb-2 flex items-center gap-3">
               <span className="w-2 h-8 bg-chinese-red block"></span>
               关于我 About
             </h2>
             <p className="text-stone-500 font-serif italic">Editing & Publishing Major</p>
          </div>

          <div className="prose prose-stone prose-lg font-serif text-stone-600 leading-loose">
            <p>
              我是张鹤麟 (Lady Slay)，就读于编辑出版专业，致力于探索文字在纸张与屏幕上的最佳呈现方式。
              我的工作不仅仅是校对，更是对内容结构的重塑与视觉的升华。
            </p>
            <p>
              I believe that <span className="text-chinese-red">good design is invisible</span>. 
              Whether it is a complex academic thesis or a collection of modern poetry, 
              the layout should serve the content, creating a seamless bridge between the author's mind and the reader's eye.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            <div className="p-4 border border-stone-200 bg-white/50 hover:border-chinese-red transition-colors group">
              <PenTool className="w-6 h-6 text-stone-400 group-hover:text-chinese-red mb-3 transition-colors" />
              <h3 className="font-bold text-ink mb-1">Book Design</h3>
              <p className="text-sm text-stone-500">InDesign, Typography</p>
            </div>
            <div className="p-4 border border-stone-200 bg-white/50 hover:border-chinese-red transition-colors group">
              <BookOpen className="w-6 h-6 text-stone-400 group-hover:text-chinese-red mb-3 transition-colors" />
              <h3 className="font-bold text-ink mb-1">Editing</h3>
              <p className="text-sm text-stone-500">Proofreading, Structure</p>
            </div>
          </div>
        </div>

        {/* Image/Stats */}
        <div className="relative">
           <div className="aspect-[4/5] bg-stone-200 overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop" 
                alt="Zhang Helin Reading" 
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/60 to-transparent text-white">
                <div className="font-serif text-2xl font-bold">Zhang Helin</div>
                <div className="text-sm opacity-80">Based in Beijing</div>
              </div>
           </div>
           {/* Decorative Qilin-esque border element */}
           <div className="absolute -top-4 -right-4 w-24 h-24 border-t-4 border-r-4 border-chinese-red opacity-50"></div>
           <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-4 border-l-4 border-chinese-red opacity-50"></div>
        </div>

      </div>
    </div>
  );
};

export default About;