import React, { useState, useEffect, useMemo } from 'react';
import { PATIENT_RESOURCES, PatientResource } from '../data';
import { Search, FileDown, BookOpen, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function ResourceSkeleton() {
  return (
    <div className="p-6 bg-white rounded-2xl border border-slate-200/60 shadow-[0_4px_24px_rgba(15,76,76,0.015)] animate-pulse flex flex-col justify-between h-64">
      <div>
        {/* Category badge & file type skeleton */}
        <div className="flex justify-between items-center mb-5">
          <div className="h-5 bg-slate-200/80 rounded px-2 w-[72px]" />
          <div className="h-3 bg-slate-200/80 rounded w-[60px]" />
        </div>
        
        {/* Title skeleton */}
        <div className="space-y-2 mb-4">
          <div className="h-5 bg-slate-200 rounded w-11/12" />
          <div className="h-5 bg-slate-200 rounded w-2/3" />
        </div>

        {/* Description skeleton */}
        <div className="space-y-2">
          <div className="h-3.5 bg-slate-200/70 rounded w-full" />
          <div className="h-3.5 bg-slate-200/70 rounded w-11/12" />
          <div className="h-3.5 bg-slate-200/70 rounded w-4/5" />
        </div>
      </div>

      {/* Footer row skeleton */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <div className="h-3.5 bg-slate-200 rounded w-[110px]" />
        <div className="w-8 h-8 rounded-lg bg-slate-200/80" />
      </div>
    </div>
  );
}

export default function PatientResourcesGrid() {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'skin' | 'hair' | 'other'>('all');
  const [isLoading, setIsLoading] = useState(true);

  // Debouncing the search to trigger loading state elegantly
  useEffect(() => {
    setIsLoading(true);
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 450); // 450ms typing debounce before execution
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Handle loading timing on query/category variation
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 850); // 850ms loading presentation duration
    return () => clearTimeout(timer);
  }, [selectedCategory, debouncedQuery]);

  const filteredResources = useMemo(() => {
    return PATIENT_RESOURCES.filter((resource) => {
      const matchSearch = resource.name.toLowerCase().includes(debouncedQuery.toLowerCase()) || 
                          resource.description.toLowerCase().includes(debouncedQuery.toLowerCase());
      const matchCategory = selectedCategory === 'all' || resource.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [debouncedQuery, selectedCategory]);

  return (
    <div className="w-full">
      {/* Category Tabs & Search Bar Container with elevated medical aesthetics */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10 bg-white/90 backdrop-blur-md p-5 rounded-3xl border border-slate-200/60 shadow-[0_8px_30px_rgba(15,76,76,0.02)]">
        
        {/* Styled search input */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
            <Search className="w-4 h-4 text-[#0e7490]" />
          </span>
          <input
            id="resource-search"
            type="text"
            placeholder="Search skin condition, e.g., Acne, Warts, Alopecia..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-12 py-3 text-sm bg-slate-50/70 hover:bg-slate-50 border border-slate-200/80 focus:border-[#0e7490] focus:bg-white rounded-xl outline-none transition-all duration-300 placeholder:text-slate-400/95 text-slate-800 focus:ring-4 focus:ring-[#0e7490]/10"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 flex items-center pr-4 text-xs font-semibold text-slate-400 hover:text-[#e0533c] transition-colors focus:outline-none"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Category Tabs with customized look */}
        <div className="flex flex-wrap items-center gap-2">
          {(['all', 'skin', 'hair', 'other'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide capitalize transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0e7490] text-white shadow-md shadow-[#0e7490]/15'
                  : 'bg-slate-50 border border-slate-100 text-slate-600 hover:bg-slate-150 hover:text-slate-900 hover:border-slate-300/40'
              }`}
            >
              {cat === 'all' ? 'All Guides' : cat === 'skin' ? 'Skin Care' : cat === 'hair' ? 'Hair & Scalp' : 'General Health'}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Layout or Skeleton list */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="grid-loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {/* Display 6 skeletons in grid to occupy container proportionally during loading */}
            {Array.from({ length: Math.max(3, filteredResources.length || 6) }).map((_, idx) => (
              <ResourceSkeleton key={`resource-skeleton-${idx}`} />
            ))}
          </motion.div>
        ) : filteredResources.length > 0 ? (
          <motion.div 
            key="grid-content"
            layout
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredResources.map((resource) => (
              <motion.div
                key={resource.name}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col justify-between p-6 bg-white hover:bg-gradient-to-br hover:from-white hover:to-[#f0f7f7]/30 rounded-2xl border border-slate-200/80 shadow-[0_4px_24px_rgba(15,76,76,0.012)] hover:shadow-[0_16px_40px_rgba(15,76,76,0.06)] hover:border-[#0e7490]/25 transition-all duration-300"
              >
                <div>
                  {/* Category badges with specialized styling and colors */}
                  <div className="flex items-center justify-between mb-4.5">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-widest ${
                      resource.category === 'skin'
                        ? 'bg-[#f0f7f7] text-[#0e7490] border border-[#d5e9e8]'
                        : resource.category === 'hair'
                          ? 'bg-amber-50/80 text-amber-800 border border-amber-200/30'
                          : 'bg-emerald-50/80 text-emerald-800 border border-emerald-200/30'
                    }`}>
                      {resource.category === 'skin' ? 'Skin Diseases' : resource.category === 'hair' ? 'Hair & Scalp' : 'General Care'}
                    </span>
                    
                    <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                      {resource.url.endsWith('.doc') || resource.url.includes('.doc') ? 'Word DOC' : 'PDF Study'}
                    </span>
                  </div>

                  {/* Condition Title */}
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-slate-900 group-hover:text-[#0e7490] transition-colors focus:ring-2 focus:ring-[#0e7490]/10 rounded-lg outline-none"
                  >
                    <h4 className="font-serif text-lg font-extrabold leading-snug tracking-tight group-hover:underline decoration-[#0e7490]/35 decoration-2 underline-offset-4">
                      {resource.name}
                    </h4>
                  </a>

                  {/* Medical Description */}
                  <p className="mt-3.5 text-sm text-slate-500 leading-relaxed font-sans font-medium">
                    {resource.description}
                  </p>
                </div>

                {/* Card footer details & trigger points */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-400 group-hover:text-[#0e7490] transition-colors flex items-center gap-1.5 font-sans">
                    <BookOpen className="w-4 h-4 text-slate-400 group-hover:text-[#0e7490] transition-colors" />
                    Read Clinical Protocol
                  </span>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-8.5 h-8.5 rounded-xl bg-slate-50 text-slate-500 group-hover:bg-[#e0533c]/10 group-hover:text-[#e0533c] transition-all hover:scale-110 active:scale-95 duration-200 border border-transparent group-hover:border-[#e0533c]/15"
                    title={`Download protocol for ${resource.name}`}
                  >
                    <FileDown className="w-4.5 h-4.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="grid-empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center p-14 text-center bg-white rounded-3xl border border-dashed border-slate-200 shadow-sm"
          >
            <BookOpen className="w-12 h-12 text-slate-350 stroke-1.5 mb-4 animate-pulse" />
            <span className="text-slate-800 font-serif text-xl font-bold tracking-tight">No medical resource matches your search</span>
            <p className="text-sm text-slate-500 max-w-sm mt-2 leading-relaxed">
              Try looking up broader terms like &quot;hair&quot;, &quot;acne&quot;, &quot;eczema&quot;, or &quot;psoriasis&quot;, or select any category above.
            </p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="mt-6 px-5 py-2.5 text-xs font-bold text-teal-800 bg-teal-50 hover:bg-teal-100/80 rounded-xl transition-all duration-300 border border-teal-100"
            >
              Reset Filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clinician Advice disclaimer board with custom colors and alignment */}
      <div className="mt-10 flex items-start gap-4 p-5 bg-[#f0f7f7] border border-[#d5e9e8] rounded-2xl text-xs text-[#0f4c4c] shadow-sm leading-relaxed">
        <Sparkles className="w-5 h-5 text-[#e0533c] flex-shrink-0 mt-0.5" />
        <div className="space-y-1 font-medium">
          <p className="font-bold text-[#0f4c4c] text-[13px] uppercase tracking-wide font-mono">Clinician Advisory Note</p>
          <p className="text-slate-600 font-sans font-medium text-xs">
            These diagnostic and educational sheets are designed by senior clinical researchers to provide authentic guidance and improve illness understanding. They do not substitute professional primary custom diagnoses; please consult with Dr. Gopalani for personalized clinical care plans.
          </p>
        </div>
      </div>
    </div>
  );
}
