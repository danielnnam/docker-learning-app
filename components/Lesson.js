"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Lesson({ lesson, isCompleted, onToggleComplete, onNext, onPrevious, hasNext, hasPrevious }) {
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  if (!lesson) {
    return (
      <div className="flex items-center justify-center h-full min-h-[60vh]">
        <div className="text-center">
          <div className="text-6xl mb-4">📖</div>
          <p className="text-gray-400 dark:text-gray-500 text-lg">
            Select a lesson from the sidebar to begin
          </p>
        </div>
      </div>
    );
  }

  if (!lesson.stepByStep) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-400">Loading lesson data...</p>
      </div>
    );
  }

  const handleAnswer = (qIndex, answerIndex) => {
    if (!quizSubmitted) {
      setSelectedAnswers(prev => ({ ...prev, [qIndex]: answerIndex }));
    }
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
  };

  const correctCount = lesson.quiz ? lesson.quiz.filter((q, qi) => selectedAnswers[qi] === q.correct).length : 0;
  const totalQuestions = lesson.quiz ? lesson.quiz.length : 0;
  const allCorrect = correctCount === totalQuestions;

  return (
    <div className="max-w-2xl pb-16">
      
      {/* Completion badge */}
      {isCompleted && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-full">
          <span className="text-green-500">✓</span>
          <span className="text-sm font-medium text-green-700 dark:text-green-400">Completed</span>
        </motion.div>
      )}

      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-sm font-mono text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-lg">
            {lesson.title}
          </span>
          <span className="text-2xl">{lesson.emoji}</span>
        </div>
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-gray-100 tracking-tight">
          {lesson.whatItMeans || lesson.meaning}
        </h1>
      </div>

      <div className="space-y-8">
        
        {/* What it means */}
        <Section title="What it means" icon="💡">
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
            {lesson.simpleExplanation || lesson.meaning}
          </p>
        </Section>

        {/* Why people use it */}
        <Section title="Why people use it" icon="🎯">
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            {lesson.whyPeopleUseIt || lesson.why}
          </p>
        </Section>

        {/* Real life example */}
        <Section title="Real life example" icon="🌟">
          <div className="bg-gray-50 dark:bg-[#252525] rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              {lesson.realLifeExample?.title || "Example"}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              {lesson.realLifeExample?.description || lesson.real}
            </p>
          </div>
        </Section>

        {/* Code example */}
        <Section title="Code example" icon="<>">
          <div className="bg-gray-900 dark:bg-[#0a0a0a] rounded-2xl p-6 overflow-x-auto border border-gray-800">
            <pre className="text-sm text-gray-300 font-mono leading-relaxed whitespace-pre-wrap">
              {lesson.codeExample || lesson.code}
            </pre>
          </div>
        </Section>

        {/* Step by step */}
        <Section title="Step by step" icon="🪜">
          <div className="space-y-4">
            {lesson.stepByStep.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 dark:bg-[#252525] flex items-center justify-center text-sm font-medium text-gray-500 dark:text-gray-400">
                  {step.step || i + 1}
                </span>
                <div>
                  <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-1">{step.title}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Common mistake */}
        <Section title="Common mistake" icon="⚠️">
          <div className="bg-amber-50 dark:bg-amber-900/10 rounded-2xl p-6 border border-amber-100 dark:border-amber-900/30">
            <h3 className="text-sm font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-wider mb-2">
              {lesson.commonMistake?.mistake || lesson.mistake}
            </h3>
            <p className="text-amber-600 dark:text-amber-500 leading-relaxed text-sm">
              {lesson.commonMistake?.explanation || lesson.mistake}
            </p>
          </div>
        </Section>

        {/* Summary */}
        <Section title="Quick summary" icon="📝">
          <div className="bg-blue-50 dark:bg-blue-900/10 rounded-2xl p-6 border border-blue-100 dark:border-blue-900/30">
            <p className="text-blue-700 dark:text-blue-400 font-medium leading-relaxed">{lesson.summary}</p>
          </div>
        </Section>

        {/* Quiz */}
        {lesson.quiz && lesson.quiz.length > 0 && (
          <Section title="Quick quiz" icon="🧩">
            <AnimatePresence mode="wait">
              {!showQuiz ? (
                <motion.button key="start-quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowQuiz(true)} className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
                  Take the quiz
                </motion.button>
              ) : (
                <motion.div key="quiz" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                  {lesson.quiz.map((q, qi) => {
                    const isAnswered = selectedAnswers[qi] !== undefined;
                    const isCorrect = selectedAnswers[qi] === q.correct;
                    
                    return (
                      <div key={qi}>
                        <p className="font-medium text-gray-800 dark:text-gray-200 mb-3">
                          {qi + 1}. {q.question}
                        </p>
                        <div className="space-y-2">
                          {q.options.map((option, oi) => {
                            const isSelected = selectedAnswers[qi] === oi;
                            const showCorrect = quizSubmitted && oi === q.correct;
                            const showWrong = quizSubmitted && isSelected && !isCorrect;
                            
                            return (
                              <button key={oi} onClick={() => handleAnswer(qi, oi)} disabled={quizSubmitted} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 border
                                ${isSelected && !quizSubmitted ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400' : ''}
                                ${showCorrect ? 'border-green-400 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400' : ''}
                                ${showWrong ? 'border-red-400 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400' : ''}
                                ${!isSelected && !showCorrect && !showWrong ? 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 text-gray-600 dark:text-gray-400' : ''}
                              `}>
                                <div className="flex items-center gap-3">
                                  <span className="flex-shrink-0 w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-xs font-mono">
                                    {String.fromCharCode(65 + oi)}
                                  </span>
                                  {option}
                                  {showCorrect && <span className="ml-auto text-green-500 text-lg">✓</span>}
                                  {showWrong && <span className="ml-auto text-red-500 text-lg">✗</span>}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                        
                        {quizSubmitted && (
                          <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className={`mt-3 p-4 rounded-xl text-sm font-medium
                            ${isCorrect ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-900/30' : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-900/30'}`}>
                            {isCorrect ? `✨ ${q.explanation}` : `❌ ${q.explanation}`}
                          </motion.div>
                        )}
                      </div>
                    );
                  })}

                  {/* Quiz actions */}
                  <div className="flex gap-3">
                    {!quizSubmitted ? (
                      <button onClick={handleSubmitQuiz} disabled={Object.keys(selectedAnswers).length !== totalQuestions} className="px-6 py-3 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                        Check answers
                      </button>
                    ) : (
                      <div className="space-y-3 w-full">
                        <div className={`p-4 rounded-xl text-sm font-medium ${allCorrect ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200' : 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border border-amber-200'}`}>
                          {allCorrect ? '🎉 Perfect! You got all answers right!' : `You got ${correctCount} out of ${totalQuestions} correct.`}
                        </div>
                        <button onClick={handleRetry} className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
                          Try again
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Section>
        )}

        {/* Complete lesson button */}
        <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
          <button onClick={onToggleComplete} className={`w-full py-4 rounded-2xl text-base font-medium transition-all duration-200 border-2
            ${isCompleted 
              ? 'bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700 text-green-700 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/30' 
              : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600 hover:text-gray-700 dark:hover:text-gray-300'
            }`}>
            {isCompleted ? '✓ Marked as complete' : 'Mark as complete'}
          </button>
        </div>

        {/* Bottom navigation */}
        <div className="flex items-center justify-between pt-4">
          <button onClick={onPrevious} disabled={!hasPrevious} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous lesson
          </button>
          <button onClick={onNext} disabled={!hasNext} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
            Next lesson
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Encouragement */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-4">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gray-50 dark:bg-[#252525] rounded-full">
            <span className="text-lg">🌟</span>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Good job. You are learning step by step.
            </span>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

function Section({ title, icon, children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-sm">{icon}</span>
        <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}