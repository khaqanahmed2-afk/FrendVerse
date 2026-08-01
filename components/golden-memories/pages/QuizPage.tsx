'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GoldenShell from '../ui/GoldenShell'
import GoldenButton from '../ui/GoldenButton'
import ScrapbookCard from '../ui/ScrapbookCard'
import { playQuizCorrect, playQuizWrong } from '@/components/ui/SoundEngine'

interface Question {
  q: string
  options: string[]
  correct: number
}

const DEFAULT_QUESTIONS: Question[] = [
  {
    q: "What's the most important thing in a friendship?",
    options: ['Trust & honesty', 'Money', 'Same taste in music', 'Living nearby'],
    correct: 0,
  },
  {
    q: 'The best way to cheer up a friend is...',
    options: ['Ignore them', 'Send a meme', 'Just be there for them', 'Buy them stuff'],
    correct: 2,
  },
  {
    q: "True friends are people who...",
    options: ['Never disagree', 'Accept you as you are', 'Only hang out on weekends', 'Always agree with you'],
    correct: 1,
  },
  {
    q: 'A perfect day with your best friend is...',
    options: ['Doing nothing together', 'Going to a fancy restaurant', 'Studying all day', 'Working out'],
    correct: 0,
  },
]

/**
 * Page 9 — Quiz
 * Premium Redesign: Responsive buttons, beautiful success states, mobile optimized spacing.
 */
export default function QuizPage({ card, onNext }: { card: any; onNext: () => void }) {
  const questions = card?.quiz_questions
    ? JSON.parse(card.quiz_questions)
    : DEFAULT_QUESTIONS

  const [currentQ, setCurrentQ] = useState(0)
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const q = questions[currentQ]
  const progress = ((currentQ + (finished ? 1 : 0)) / questions.length) * 100

  const handleAnswer = useCallback((idx: number) => {
    if (selectedIdx !== null) return
    setSelectedIdx(idx)
    const correct = idx === q.correct
    setIsCorrect(correct)

    if (correct) {
      playQuizCorrect()
      setScore((s) => s + 1)
    } else {
      playQuizWrong()
      if ('vibrate' in navigator) navigator.vibrate(50)
    }

    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ((c) => c + 1)
        setSelectedIdx(null)
        setIsCorrect(null)
      } else {
        setFinished(true)
      }
    }, 1200)
  }, [selectedIdx, q, currentQ, questions.length])

  return (
    <GoldenShell className="flex flex-col items-center justify-center px-4 sm:px-6 py-16 md:py-24 min-h-screen relative overflow-hidden bg-[#FFF9F2]">
      {/* Premium Background Enhancements */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div className="absolute w-[100vw] h-[100vw] max-w-[800px] max-h-[800px] bg-[#E6C76D]/10 rounded-full blur-[90px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/[0.03]" />
      </div>

      <div className="w-full max-w-lg mx-auto flex flex-col items-center relative z-10">
        
        {/* Heading */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] sm:text-xs font-serif-elegant font-bold tracking-[0.3em] uppercase text-[#C99A2E] mb-4 text-center"
        >
          memory check
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-serif-elegant font-bold text-[#2F2A27] mb-8 sm:mb-10 text-center"
          style={{ fontSize: 'clamp(28px, 6vw, 44px)' }}
        >
          How Well Do You Know Me?
        </motion.h2>

        {/* Progress bar */}
        <div className="w-[85vw] max-w-[360px] h-2 rounded-full bg-[#4A4A4A]/5 mb-10 overflow-hidden shadow-inner">
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #C99A2E, #E6C76D)' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>

        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div
              key={currentQ}
              initial={{ opacity: 0, rotateY: -10, scale: 0.95 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: 10, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-[380px] px-2"
              style={{ perspective: '1000px' }}
            >
              <ScrapbookCard tape={true} tapeColor="gold" className="!p-6 sm:!p-8 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.1)]">
                <p className="font-serif-elegant text-[19px] sm:text-xl font-bold text-[#2F2A27] text-center mb-6 leading-relaxed">
                  {q.q}
                </p>

                <div className="space-y-3">
                  {q.options.map((opt: string, idx: number) => {
                    let bgClass = 'bg-[#FFFDF8] hover:bg-[#C99A2E]/5 border-[#4A4A4A]/10 text-[#4A4A4A]'
                    if (selectedIdx !== null) {
                      if (idx === q.correct) bgClass = 'bg-[#E8F5E9] border-[#A5D6A7] text-[#2E7D32] shadow-sm'
                      else if (idx === selectedIdx && !isCorrect) bgClass = 'bg-[#FFEBEE] border-[#EF9A9A] text-[#C62828] shadow-sm'
                      else bgClass = 'bg-[#FFFDF8] border-[#4A4A4A]/10 text-[#4A4A4A]/40' // dim unselected
                    }
                    return (
                      <motion.button
                        key={idx}
                        onClick={() => handleAnswer(idx)}
                        disabled={selectedIdx !== null}
                        animate={selectedIdx === idx && !isCorrect ? { x: [0, -6, 6, -4, 4, 0] } : {}}
                        transition={{ duration: 0.4 }}
                        className={`w-full text-left px-5 py-4 rounded-[14px] border font-serif-elegant text-[15px] sm:text-base transition-all duration-300 disabled:cursor-default h-auto min-h-[56px] leading-snug flex items-center ${bgClass}`}
                        style={{ WebkitTapHighlightColor: 'transparent' }}
                      >
                        {opt}
                      </motion.button>
                    )
                  })}
                </div>

                <p className="mt-6 text-center text-[13px] text-[#4A4A4A]/50 font-medium tracking-wide uppercase">
                  Question {currentQ + 1} of {questions.length}
                </p>
              </ScrapbookCard>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="w-full max-w-[380px] text-center px-2"
            >
              <ScrapbookCard tape={true} className="!p-8 sm:!p-10 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.1)]">
                <p className="text-6xl mb-6">🎉</p>
                <p className="font-serif-elegant text-3xl font-bold text-[#2F2A27] mb-3">
                  {score}/{questions.length} Correct!
                </p>
                <p className="font-hand text-[22px] leading-relaxed text-[#C99A2E] mb-2">
                  {score === questions.length
                    ? 'Perfect! You truly know me! 💛'
                    : score >= questions.length / 2
                    ? 'Not bad! We have a beautiful bond! 🌸'
                    : "It's okay — we'll make more memories! ✨"}
                </p>
              </ScrapbookCard>

              <div className="mt-12 pb-10 w-full">
                <GoldenButton onClick={onNext}>Continue the story</GoldenButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </GoldenShell>
  )
}
