import React, { useState, useEffect, useRef } from 'react';
import { X, Wand2, Download, Loader2, Sparkles, RefreshCcw, Upload } from 'lucide-react';
import { editImage } from '../services/geminiService';

interface ImageEditorProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ isOpen, onClose, imageSrc }) => {
  const [prompt, setPrompt] = useState('');
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [originalBase64, setOriginalBase64] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Convert URL to Base64 when modal opens or imageSrc changes
  useEffect(() => {
    if (isOpen && imageSrc) {
      loadFromUrl(imageSrc);
    }
  }, [isOpen, imageSrc]);

  const loadFromUrl = (url: string) => {
    setCurrentImage(url);
    setPrompt('');
    setError(null);
    
    const toDataURL = async (url: string) => {
      try {
        const res = await fetch(url);
        const blob = await res.blob();
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64 = (reader.result as string).split(',')[1];
          setOriginalBase64(base64);
        };
        reader.readAsDataURL(blob);
      } catch (e) {
        console.error("Failed to load image for editing", e);
        setError("Could not load image. CORS restriction might apply to this external image.");
      }
    };

    toDataURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setCurrentImage(result);
          setOriginalBase64(result.split(',')[1]);
          setPrompt('');
          setError(null);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleGenerate = async () => {
    if (!originalBase64 || !prompt) return;

    setLoading(true);
    setError(null);
    try {
      const resultBase64 = await editImage(originalBase64, prompt);
      if (resultBase64) {
        setCurrentImage(`data:image/png;base64,${resultBase64}`);
      } else {
        setError("AI generated a text response instead of an image. Please try a different prompt.");
      }
    } catch (e) {
      setError("Failed to generate image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (currentImage) {
      const link = document.createElement('a');
      link.href = currentImage;
      link.download = `lady-slay-work-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink/80 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative bg-paper w-full max-w-5xl h-[80vh] rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-fade-in-up">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white md:text-ink transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Image Preview Area */}
        <div className="flex-1 bg-stone-900 flex items-center justify-center relative p-8">
           <div className="relative max-w-full max-h-full shadow-2xl">
              {currentImage ? (
                <img 
                  src={currentImage} 
                  alt="Preview" 
                  className="max-w-full max-h-[60vh] object-contain border-4 border-white/5"
                />
              ) : (
                <div className="text-white/50 flex flex-col items-center">
                  <Loader2 className="w-10 h-10 animate-spin mb-2" />
                  <span>Loading Image...</span>
                </div>
              )}
              
              {loading && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white">
                  <Sparkles className="w-12 h-12 text-chinese-red animate-pulse mb-4" />
                  <span className="font-display text-xl tracking-widest animate-pulse">CREATING...</span>
                </div>
              )}
           </div>
        </div>

        {/* Controls Area */}
        <div className="w-full md:w-96 bg-white border-l border-stone-200 p-8 flex flex-col">
          <div className="mb-6 border-b border-stone-100 pb-6">
            <h3 className="font-display text-2xl font-bold text-ink mb-1">AI Studio</h3>
            <p className="text-stone-500 font-serif text-sm">Modify your works with Generative AI.</p>
          </div>

          <div className="flex-1 space-y-6 overflow-y-auto">
             {/* Upload Control */}
            <div>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileUpload} 
              />
              <button 
                onClick={handleUploadClick}
                className="w-full py-3 border border-dashed border-stone-300 rounded-lg text-stone-500 text-sm font-serif hover:border-chinese-red hover:text-chinese-red hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4" /> Upload Local Image
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">
                Instruction
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="E.g., Make it look like a sketch, Add snow, Change background to red..."
                className="w-full h-24 p-4 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-chinese-red focus:border-transparent outline-none font-serif text-ink resize-none placeholder:text-stone-300"
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                {error}
              </div>
            )}
            
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt || !originalBase64}
              className="w-full py-4 bg-ink text-white font-sans font-bold tracking-widest uppercase hover:bg-chinese-red disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />}
              Generate
            </button>
          </div>

          <div className="mt-auto pt-6 border-t border-stone-100 flex gap-4">
             <button 
               onClick={() => imageSrc && loadFromUrl(imageSrc)}
               className="flex-1 py-3 border border-stone-200 text-stone-600 font-sans text-xs font-bold uppercase tracking-wider hover:bg-stone-50 transition-colors flex items-center justify-center gap-2"
             >
               <RefreshCcw className="w-4 h-4" /> Reset
             </button>
             <button 
               onClick={handleDownload}
               disabled={!currentImage}
               className="flex-1 py-3 bg-stone-100 text-ink font-sans text-xs font-bold uppercase tracking-wider hover:bg-stone-200 transition-colors flex items-center justify-center gap-2"
             >
               <Download className="w-4 h-4" /> Save
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;