import React from 'react';
import { HOBBIES } from '../constants';
import { Camera, Feather, Book, Sparkles } from 'lucide-react';

interface HobbiesProps {
  onEditImage?: (src: string) => void;
}

const Hobbies: React.FC<HobbiesProps> = ({ onEditImage }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 mb-12">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-serif font-bold text-ink mb-2">个人风采 & 雅趣</h2>
        <p className="text-stone-400 font-serif italic">Personal Interests</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {HOBBIES.map((hobby, index) => (
          <div key={index} className="group relative overflow-hidden h-[400px] bg-stone-900">
             <img 
               src={hobby.image} 
               alt={hobby.title} 
               className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
             />
             
             {/* Edit Button */}
             {onEditImage && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditImage(hobby.image);
                  }}
                  className="absolute top-4 right-4 bg-white/20 hover:bg-chinese-red backdrop-blur-md text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 z-30"
                  title="AI Edit"
                >
                  <Sparkles className="w-4 h-4" />
                </button>
             )}

             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>

             <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-3 mb-2 text-chinese-red">
                   {index === 0 && <Camera className="w-5 h-5" />}
                   {index === 1 && <Feather className="w-5 h-5" />}
                   {index === 2 && <Book className="w-5 h-5" />}
                   <span className="h-[1px] w-8 bg-chinese-red/50"></span>
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-2">{hobby.title}</h3>
                <p className="text-stone-300 text-sm font-serif leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {hobby.desc}
                </p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hobbies;