"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const items = [
  "ADD","ARG","CMD","COPY","ENTRYPOINT","ENV","EXPOSE",
  "FROM","HEALTHCHECK","LABEL","MAINTAINER","ONBUILD",
  "RUN","SHELL","STOPSIGNAL","USER","VOLUME","WORKDIR"
];

export default function Sidebar({ setSelected, selected }) {
  const [search, setSearch] = useState("");

  const filteredItems = items.filter(item =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-64 h-full bg-white dark:bg-[#1a1a1a] border-r border-gray-100 
                    dark:border-gray-800 flex flex-col">
      
      {/* Header */}
      <div className="p-5 border-b border-gray-100 dark:border-gray-800">
        <h2 className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">
          Lessons
        </h2>
        
        {/* Search */}
        <div className="relative">
          <svg 
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 dark:bg-[#252525] 
                       border border-gray-200 dark:border-gray-700 rounded-xl
                       text-gray-700 dark:text-gray-300 placeholder-gray-400
                       focus:outline-none focus:ring-2 focus:ring-blue-500/20 
                       focus:border-blue-500/50 transition-all"
          />
        </div>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {filteredItems.map((item) => {
          const isActive = selected === item;
          
          return (
            <motion.button
              key={item}
              onClick={() => setSelected(item)}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium
                         transition-all duration-150 group relative
                         ${isActive 
                           ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900' 
                           : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#252525] hover:text-gray-900 dark:hover:text-gray-200'
                         }`}
            >
              <div className="flex items-center gap-3">
                {/* Code bracket icon */}
                <span className={`text-xs font-mono opacity-50 ${isActive ? 'opacity-70' : ''}`}>
                  &lt;/&gt;
                </span>
                <span className="font-mono tracking-wide">{item}</span>
                
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400"
                  />
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100 dark:border-gray-800">
        <p className="text-xs text-gray-400 dark:text-gray-500 text-center">
          {items.length} instructions
        </p>
      </div>
    </div>
  );
}