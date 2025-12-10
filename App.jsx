import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

import pawGif from './assets/paw.gif';
import bubbleImg from './assets/image_e06c54.png';

const QUIZ_DATA = [
  {
    id: 1,
    question: "What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
    correctAnswer: "Meow-Meow"
  },
  {
    id: 2,
    question: "Which is a JavaScript Library?",
    options: ["Laravel", "React", "Django"],
    correctAnswer: "React"
  },
  {
    id: 3,
    question: "What color are bananas?",
    options: ["Blue", "Yellow", "Red"],
    correctAnswer: "Yellow"
  },
  {
    id: 4,
    question: "What is 2 + 2?",
    options: ["3", "4", "5"],
    correctAnswer: "4"
  }
];


const ProgressBar = ({ current, total }) => {
  return (
    <div className="flex gap-3 mb-12 w-full max-w-lg mx-auto" aria-label="Quiz Progress">
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          className="h-2.5 flex-1 rounded-full bg-slate-100/80 overflow-hidden shadow-inner"
        >
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: index <= current ? "100%" : "0%" }}
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }} // Springy fill
            className="h-full bg-[#1e5576]"
          />
        </div>
      ))}
    </div>
  );
};

const ResultScreen = ({ score, total, onRetry }) => {
  const finalPercentage = Math.round((score / total) * 100);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest) + "%");

  useEffect(() => {
    const controls = animate(count, finalPercentage, { duration: 2, ease: "circOut" });
    return controls.stop;
  }, [finalPercentage]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center py-10 w-full"
    >
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white px-8 py-2.5 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.05)] text-slate-800 font-medium mb-12 border border-slate-100 flex items-center gap-2"
      >
        <span role="img" aria-label="party">🎉</span> Keep Learning!
      </motion.div>
      
      <h2 className="font-serif text-5xl italic mb-6 bg-gradient-to-r from-[#1e5576] to-[#0ea5e9] bg-clip-text text-transparent pb-2 text-center">
        Your Final score is
      </h2>
      
      <motion.div className="font-serif text-[11rem] leading-none text-[#1e5576] font-bold mb-10 drop-shadow-sm">
        {rounded}
      </motion.div>
      
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onRetry}
        className="px-12 py-4 bg-[#dff3fc] text-[#1e5576] font-bold text-lg rounded-2xl hover:bg-[#ccecfa] transition-colors shadow-sm"
      >
        Try Again
      </motion.button>
    </motion.div>
  );
};

export default function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUIZ_DATA[currentQuestionIndex];
  const totalQuestions = QUIZ_DATA.length;

  const handleOptionSelect = (option) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: option
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const calculateScore = () => {
    let score = 0;
    QUIZ_DATA.forEach(q => {
      if (answers[q.id] === q.correctAnswer) score++;
    });
    return score;
  };

  const handleRetry = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setIsFinished(false);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#cceeff] via-[#eef9ff] to-[#e0f2fe] font-sans p-6 selection:bg-[#dff3fc] selection:text-[#1e5576]">
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full max-w-[1100px] bg-white/60 backdrop-blur-2xl rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-white/80 p-16 min-h-[700px] flex flex-col items-center overflow-hidden"
      >
        
        {!isFinished && (
          <div className="text-center mb-10 w-full z-20 relative">
            <h1 className="font-serif text-[3.5rem] italic mb-3 font-bold leading-tight bg-gradient-to-r from-[#1e5576] via-[#1e6b96] to-[#0ea5e9] bg-clip-text text-transparent pb-2 tracking-tight">
              Test Your Knowledge
            </h1>
            <p className="text-slate-500 font-medium text-lg tracking-wide">
              Answer all questions to see your results
            </p>
          </div>
        )}

        <div className="w-full max-w-3xl z-20 flex-1 flex flex-col relative">
          <AnimatePresence mode='wait'>
            {!isFinished ? (
              <motion.div
                key="quiz-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full"
              >
                <ProgressBar current={currentQuestionIndex} total={totalQuestions} />

                <div className="mt-2 space-y-6">
                  {/* Question Box */}
                  <motion.div
                    key={`q-${currentQuestion.id}`}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="bg-gradient-to-b from-[#e6f4fd] to-[#dff3fc] py-10 px-8 rounded-2xl text-center mb-8 shadow-[0_4px_20px_-5px_rgba(219,234,254,0.8)] border border-[#cceeff]"
                  >
                    <h2 className="text-2xl font-bold text-[#1e4b66]">
                      {currentQuestionIndex + 1}. {currentQuestion.question}
                    </h2>
                  </motion.div>

                  {/* Options */}
                  <div className="flex flex-col gap-4">
                    <AnimatePresence mode='popLayout'>
                      {currentQuestion.options.map((option, idx) => (
                        <motion.button
                          key={`${currentQuestion.id}-${idx}`}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          whileHover={{ scale: 1.01, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleOptionSelect(option)}
                          className={cn(
                            "group relative w-full py-6 px-6 rounded-2xl text-center font-semibold text-lg transition-all duration-300 border text-[#1e5576] flex items-center justify-center gap-3",
                            answers[currentQuestion.id] === option
                              ? "bg-gradient-to-b from-[#d9f0fc] to-[#baddf9] border-[#baddf9] shadow-md"
                              : "bg-gradient-to-b from-white to-[#f8fdff] border-[#f0f9ff] hover:from-[#e6f4fd] hover:to-[#cceeff] hover:border-[#cceeff] shadow-sm"
                          )}
                        >
                          {option}
                          {answers[currentQuestion.id] === option && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute right-6 text-[#1e5576]"
                            >
                              <CheckCircle2 size={20} />
                            </motion.span>
                          )}
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="flex justify-end gap-4 mt-12">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handlePrev}
                    disabled={currentQuestionIndex === 0}
                    className="p-4 rounded-2xl bg-[#f0f9ff] text-[#1e5576] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#e0f2fe] transition-colors border border-transparent hover:border-[#dff3fc]"
                    aria-label="Previous Question"
                  >
                    <ArrowLeft size={24} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNext}
                    disabled={!answers[currentQuestion.id]}
                    className="p-4 rounded-2xl bg-gradient-to-b from-[#d9f0fc] to-[#baddf9] text-[#1e5576] disabled:opacity-50 disabled:cursor-not-allowed disabled:saturate-0 hover:from-[#cceeff] hover:to-[#bae6fd] transition-all shadow-md hover:shadow-lg border border-[#baddf9]"
                    aria-label="Next Question"
                  >
                    <ArrowRight size={24} />
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <ResultScreen 
                key="result" 
                score={calculateScore()} 
                total={totalQuestions} 
                onRetry={handleRetry} 
              />
            )}
          </AnimatePresence>
        </div>

        <div className="absolute bottom-0 left-0 p-0 pointer-events-none z-10">
           <div className="relative w-64 h-48">
             <motion.img 
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: -5 }}
              transition={{ delay: 0.4, type: "spring" }}
              src={bubbleImg} 
              alt="Best of luck" 
              className="absolute bottom-28 left-6 w-36 drop-shadow-md"
             />
             
             <motion.img 
              initial={{ y: 200 }}
              animate={{ y: 0 }}
              transition={{ type: "spring", damping: 12, stiffness: 100, delay: 0.2 }}
              src={pawGif} 
              alt="Cat Paw" 
              className="absolute bottom-0 left-16 w-28 translate-y-2 drop-shadow-xl"
             />
           </div>
        </div>

      </motion.div>
    </div>
  );
}