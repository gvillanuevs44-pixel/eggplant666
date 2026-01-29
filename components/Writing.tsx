import React from 'react';
import { PAPERS } from '../constants';
import { FileText, ArrowUpRight } from 'lucide-react';
import { summarizePaper } from '../services/geminiService';

const Writing: React.FC = () => {
  const [summary, setSummary] = React.useState<{[key: string]: string}>({});
  const [loading, setLoading] = React.useState<string | null>(null);

  const handleSummarize = async (id: string, abstract: string) => {
    if (summary[id]) return;
    setLoading(id);
    const result = await summarizePaper(abstract);
    setSummary(prev => ({...prev, [id]: result}));
    setLoading(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 lg:px-8 py-20">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-stone-200 pb-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-ink mb-2">论文写作 Academic Writing</h2>
          <p className="text-stone-500 font-serif">Research & Publications</p>
        </div>
        <div className="hidden md:block">
           <span className="text-chinese-red font-display text-4xl opacity-20">文</span>
        </div>
      </div>

      <div className="space-y-12">
        {PAPERS.map((paper) => (
          <div key={paper.id} className="group relative bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-300 border-t-2 border-transparent hover:border-chinese-red">
            <div className="flex justify-between items-start mb-4">
               <div className="bg-stone-100 text-stone-600 px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-sm group-hover:bg-chinese-red group-hover:text-white transition-colors">
                 {paper.year} · {paper.journal}
               </div>
               <ArrowUpRight className="w-5 h-5 text-stone-300 group-hover:text-chinese-red transition-colors" />
            </div>
            
            <h3 className="text-xl md:text-2xl font-serif font-bold text-ink mb-4 group-hover:text-chinese-red transition-colors">
              {paper.title}
            </h3>
            
            <p className="text-stone-600 font-serif leading-relaxed mb-6">
              {paper.abstract}
            </p>

            {/* AI Summary Section */}
            {summary[paper.id] && (
               <div className="mt-4 p-4 bg-stone-50 border-l-2 border-chinese-red text-sm text-stone-700 animate-fade-in">
                  <strong className="block mb-2 text-chinese-red">AI Summary:</strong>
                  <div className="whitespace-pre-line leading-relaxed">{summary[paper.id]}</div>
               </div>
            )}

            <div className="flex flex-wrap gap-2 mt-6 border-t border-stone-100 pt-4">
              {paper.tags.map(tag => (
                <span key={tag} className="text-xs text-stone-400 font-sans">#{tag}</span>
              ))}
              <button 
                onClick={() => handleSummarize(paper.id, paper.abstract)}
                disabled={loading === paper.id}
                className="ml-auto text-xs font-bold text-chinese-red hover:text-ink transition-colors flex items-center gap-1"
              >
                <FileText className="w-3 h-3" />
                {loading === paper.id ? 'Analyzing...' : 'Generate AI Summary'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Writing;