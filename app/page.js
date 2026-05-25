"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "../components/Sidebar";
import Lesson from "../components/Lesson";
import lessons from "../data/lessons";

const instructionOrder = [
  "ADD", "ARG", "CMD", "COPY", "ENTRYPOINT", "ENV", "EXPOSE",
  "FROM", "HEALTHCHECK", "LABEL", "MAINTAINER", "ONBUILD",
  "RUN", "SHELL", "STOPSIGNAL", "USER", "VOLUME", "WORKDIR"
];

export default function Home() {
  const [started, setStarted] = useState(false);
  const [selected, setSelected] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [completedLessons, setCompletedLessons] = useState([]);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('dockerCompletedLessons');
    if (saved) {
      setCompletedLessons(JSON.parse(saved));
    }
  }, []);

  const currentIndex = selected ? instructionOrder.indexOf(selected) : -1;

  const goToNext = () => {
    if (currentIndex < instructionOrder.length - 1) {
      setSelected(instructionOrder[currentIndex + 1]);
    }
  };

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setSelected(instructionOrder[currentIndex - 1]);
    }
  };

  const toggleComplete = (lessonId) => {
    setCompletedLessons(prev => {
      const newCompleted = prev.includes(lessonId)
        ? prev.filter(id => id !== lessonId)
        : [...prev, lessonId];
      localStorage.setItem('dockerCompletedLessons', JSON.stringify(newCompleted));
      return newCompleted;
    });
  };

  const progress = Math.round((completedLessons.length / instructionOrder.length) * 100);

  if (!mounted) return null;

  if (!started) {
    return (
      <div className="min-h-screen bg-[#fafaf9] dark:bg-[#0c0c0c] flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #1e293b 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100/50 dark:bg-blue-900/20 rounded-full blur-[120px]" />

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }} className="relative z-10 w-full max-w-lg">
          <div className="bg-white dark:bg-[#1a1a1a] rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 p-10 sm:p-14">
            <div className="text-center mb-8">
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="inline-flex items-center justify-center w-20 h-20 bg-gray-50 dark:bg-[#252525] rounded-2xl mb-6">
                <svg className="w-10 h-10 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
              </motion.div>
              <h1 className="text-3xl sm:text-4xl font-semibold text-gray-900 dark:text-gray-100 mb-3 tracking-tight">Learn Dockerfiles</h1>
              <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed">Step-by-step lessons for absolute beginners.<br />No experience needed.</p>
            </div>

            <div className="space-y-3 mb-10">
              {["Simple, friendly explanations", "Real-world examples you'll understand", "Short quizzes to build confidence"].map((feature, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                    <svg className="w-3 h-3 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>

            <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={() => setStarted(true)} className="w-full py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-base font-medium rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 dark:focus:ring-offset-[#1a1a1a]">
              Start Learning
            </motion.button>

            <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-4">18 lessons • 5 minutes each</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#fafaf9] dark:bg-[#0c0c0c]">
      {/* Mobile toggle */}
      <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-white dark:bg-[#1a1a1a] rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
        <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sidebarOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className="fixed lg:hidden z-40 h-full">
              <Sidebar setSelected={setSelected} selected={selected} completedLessons={completedLessons} />
            </motion.div>
            <div className="lg:hidden fixed inset-0 bg-black/20 z-30" onClick={() => setSidebarOpen(false)} />
          </>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar setSelected={setSelected} selected={selected} completedLessons={completedLessons} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar with progress and navigation */}
        {selected && (
          <div className="bg-white dark:bg-[#1a1a1a] border-b border-gray-100 dark:border-gray-800 px-6 py-3">
            <div className="flex items-center justify-between max-w-3xl mx-auto">
              {/* Progress bar */}
              <div className="flex items-center gap-3 flex-1 mr-6">
                <div className="flex-1 h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <motion.div className="h-full bg-blue-500 rounded-full" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
                </div>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap">{progress}% complete</span>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center gap-2">
                <button onClick={goToPrevious} disabled={currentIndex === 0} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                  <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <span className="text-xs text-gray-400 dark:text-gray-500 font-mono">
                  {currentIndex + 1} / {instructionOrder.length}
                </span>
                <button onClick={goToNext} disabled={currentIndex === instructionOrder.length - 1} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                  <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Lesson content */}
        <div className="flex-1 overflow-y-auto">
          <div className="min-h-full max-w-3xl mx-auto p-6 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div key={selected || 'empty'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
                <Lesson 
                  lesson={selected ? lessons[selected] : null} 
                  isCompleted={selected ? completedLessons.includes(selected) : false}
                  onToggleComplete={() => selected && toggleComplete(selected)}
                  onNext={goToNext}
                  onPrevious={goToPrevious}
                  hasNext={currentIndex < instructionOrder.length - 1}
                  hasPrevious={currentIndex > 0}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}