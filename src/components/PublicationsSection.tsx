import React, { useState, useEffect } from 'react';
import { BOOK_PUBLICATIONS, RESEARCH_ARTICLES } from '../data';
import { BookOpen, Newspaper, Award, ExternalLink, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function BookSkeleton() {
  return (
    <div className="p-6 bg-white/80 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden animate-pulse">
      <div className="absolute top-0 left-0 w-1 h-full bg-slate-200" />
      <div className="pl-3 space-y-3.5">
        <div className="h-3 bg-slate-200 rounded w-1/3" />
        <div className="space-y-2">
          <div className="h-4 bg-slate-200 rounded w-11/12" />
          <div className="h-4 bg-slate-200 rounded w-3/4" />
        </div>
        <div className="flex items-center gap-2 pt-1">
          <div className="w-4 h-4 bg-slate-200 rounded-full" />
          <div className="h-3 bg-slate-200 rounded w-1/2" />
        </div>
      </div>
    </div>
  );
}

function ArticleSkeleton() {
  return (
    <div className="p-6 bg-white/80 rounded-2xl border border-slate-100 shadow-sm animate-pulse flex flex-col justify-between h-52">
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div className="h-5 bg-slate-200/80 rounded-lg w-2/5" />
          <div className="h-3 bg-slate-200 rounded w-8" />
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-slate-200 rounded w-full" />
          <div className="h-4 bg-slate-200 rounded w-11/12" />
        </div>
        <div className="h-3 bg-slate-200 rounded w-1/2" />
      </div>
      <div className="pt-4 border-t border-slate-100/60 flex justify-between items-center mt-2">
        <div className="h-3 bg-slate-200 rounded w-1/3" />
        <div className="h-4 bg-slate-200 rounded w-1/4" />
      </div>
    </div>
  );
}

export default function PublicationsSection() {
  const [activeTab, setActiveTab] = useState<'all' | 'books' | 'articles'>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 850);
    return () => clearTimeout(timer);
  }, [activeTab]);

  return (
    <div className="w-full">
      {/* Aesthetic Segmented Tab Selectors */}
      <div className="flex justify-center mb-12">
        <div className="inline-flex bg-slate-100/90 backdrop-blur-sm p-1 rounded-2xl border border-slate-250/20 shadow-inner">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold tracking-wide cursor-pointer transition-all duration-300 ${
              activeTab === 'all'
                ? 'bg-[#0e7490] text-white shadow-md shadow-[#0e7490]/15'
                : 'text-slate-600 hover:text-[#0e7490]'
            }`}
          >
            All Academic ({BOOK_PUBLICATIONS.length + RESEARCH_ARTICLES.length})
          </button>
          <button
            onClick={() => setActiveTab('books')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold tracking-wide cursor-pointer transition-all duration-300 ${
              activeTab === 'books'
                ? 'bg-[#0e7490] text-white shadow-md shadow-[#0e7490]/15'
                : 'text-slate-600 hover:text-[#0e7490]'
            }`}
          >
            Books & Chapters ({BOOK_PUBLICATIONS.length})
          </button>
          <button
            onClick={() => setActiveTab('articles')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold tracking-wide cursor-pointer transition-all duration-300 ${
              activeTab === 'articles'
                ? 'bg-[#0e7490] text-white shadow-md shadow-[#0e7490]/15'
                : 'text-slate-600 hover:text-[#0e7490]'
            }`}
          >
            Peer-Reviewed Articles ({RESEARCH_ARTICLES.length})
          </button>
        </div>
      </div>

      {/* Grid Elements with Framer Motion transitions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Subsection A: Books and Chapters */}
        {(activeTab === 'all' || activeTab === 'books') && (
          <div className={`${activeTab === 'books' ? 'col-span-12' : 'col-span-12 lg:col-span-5'} space-y-6`}>
            {/* Header with better styling and font weight */}
            <div className="flex items-center gap-3 pb-3 mb-4 border-b border-slate-200/60">
              <div className="w-8 h-8 rounded-lg bg-[#e0533c]/10 flex items-center justify-center text-[#e0533c]">
                <BookOpen className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Published Books & Chapters
              </h3>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              <AnimatePresence mode="wait">
                {isLoading ? (
                  // Display 3 skeletons for books
                  [1, 2, 3].map((val) => (
                    <motion.div
                      key={`book-skeleton-${val}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <BookSkeleton />
                    </motion.div>
                  ))
                ) : (
                  BOOK_PUBLICATIONS.map((book) => (
                    <motion.div 
                      key={book.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="group p-6 bg-white/90 backdrop-blur-sm rounded-2xl border border-slate-200/80 shadow-[0_4px_24px_rgba(15,76,76,0.015)] relative overflow-hidden transition-all duration-300 hover:shadow-[0_12px_36px_rgba(15,76,76,0.05)] hover:border-slate-300"
                    >
                      {/* Premium vertical bar representing book spine layout */}
                      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#0e7490] to-[#2a9d8f]" />
                      <div className="pl-3">
                        <span className="text-[10px] font-mono text-[#0e7490] font-semibold uppercase tracking-wider block mb-2.5">
                          {book.edition} • {book.publisher}
                        </span>
                        
                        <h4 className="font-serif font-extrabold text-base text-slate-900 leading-snug mb-3.5 group-hover:text-[#0e7490] transition-colors">
                          {book.title}
                        </h4>
                        
                        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium font-sans">
                          <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-400">
                            <GraduationCap className="w-3.5 h-3.5" />
                          </div>
                          <span className="leading-tight">{book.authors}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Subsection B: Research Articles */}
        {(activeTab === 'all' || activeTab === 'articles') && (
          <div className={`${activeTab === 'articles' ? 'col-span-12' : 'col-span-12 lg:col-span-7'} space-y-6`}>
            {/* Styled header matching Subsection A */}
            <div className="flex items-center gap-3 pb-3 mb-4 border-b border-slate-200/60">
              <div className="w-8 h-8 rounded-lg bg-[#e0533c]/10 flex items-center justify-center text-[#e0533c]">
                <Newspaper className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Peer-Reviewed Articles
              </h3>
            </div>

            <div className="space-y-5">
              <AnimatePresence mode="wait">
                {isLoading ? (
                  // Display 4 skeletons for articles
                  [1, 2, 3, 4].map((val) => (
                    <motion.div
                      key={`article-skeleton-${val}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArticleSkeleton />
                    </motion.div>
                  ))
                ) : (
                  RESEARCH_ARTICLES.map((art) => (
                    <motion.div 
                      key={art.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="p-6 bg-white/90 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-[0_4px_24px_rgba(15,76,76,0.015)] hover:border-slate-300 transition-all duration-300 group flex flex-col justify-between h-full hover:shadow-[0_12px_36px_rgba(15,76,76,0.05)]"
                    >
                      <div>
                        {/* PubMed indicator badge */}
                        <div className="flex items-center justify-between mb-3.5">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#0e7490] bg-[#f0f7f7] border border-[#d5e9e8] px-2.5 py-1 rounded-lg font-bold uppercase tracking-wider">
                            <Award className="w-3.5 h-3.5 text-[#e0533c]" /> Indexed in PubMed / Medline
                          </span>
                          <span className="text-[10px] font-mono font-bold text-slate-400">#0{art.id}</span>
                        </div>

                        {/* Article Title Link */}
                        <a 
                          href={art.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link text-slate-900 hover:text-[#0e7490] transition-colors inline-block focus:outline-none focus:ring-2 focus:ring-[#0e7490]/10 rounded-lg"
                        >
                          <h4 className="font-serif font-extrabold text-base leading-snug pr-2 group-hover/link:underline decoration-[#0e7490]/30 decoration-2 underline-offset-4">
                            {art.title}
                          </h4>
                        </a>

                        {/* Coauthors Detail */}
                        <p className="text-xs text-slate-500 mt-3 font-sans font-medium leading-relaxed leading-snug">
                          <span className="text-slate-400 font-bold block mb-0.5 text-[10px] uppercase tracking-wider font-mono">Authors</span>
                          {art.authors}
                        </p>
                      </div>

                      {/* Journal detail section footer */}
                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-medium font-mono italic leading-tight max-w-[70%] truncate" title={art.journal}>
                          {art.journal}
                        </span>
                        <a
                          href={art.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-sans font-bold text-[#e0533c] hover:text-[#c8432c] transition-all group/btn"
                        >
                          View PubMed
                          <ExternalLink className="w-3 h-3 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </a>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
