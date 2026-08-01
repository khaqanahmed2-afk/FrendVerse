'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { cardContent } from '@/lib/card-content'
import { friendshipMessages } from '@/lib/friendship-messages'
import GoldenShell from '../ui/GoldenShell'
import GoldenButton from '../ui/GoldenButton'
import NotebookPage from '../ui/NotebookPage'
import PolaroidFrame from '../ui/PolaroidFrame'
import MusicCard from '../ui/MusicCard'
import TypingEffect from '../ui/TypingEffect'

/**
 * Page 3 — Welcome Letter
 * Premium Redesign: Perfect spacing, responsive typography, no overflow.
 */
export default function WelcomeLetterPage({ card, onNext }: { card: any; onNext: () => void }) {
  const content = cardContent(card)
  const [typingDone, setTypingDone] = useState(false)
  const [randomMessage, setRandomMessage] = useState('')
  const [buttonText, setButtonText] = useState('Continue Our Story')

  useEffect(() => {
    // Pick a random message if no custom message was provided
    if (!card?.custom_message) {
      setRandomMessage(friendshipMessages[Math.floor(Math.random() * friendshipMessages.length)])
    } else {
      setRandomMessage(card.custom_message)
    }

    // Pick a random button text
    const buttons = [
      "Continue Our Story",
      "Turn the Next Page",
      "Keep Reading",
      "One More Memory",
      "Let's Continue"
    ]
    setButtonText(buttons[Math.floor(Math.random() * buttons.length)])
  }, [card])

  return (
    <GoldenShell className="flex flex-col items-center justify-center px-4 sm:px-6 py-16 md:py-24 min-h-screen relative overflow-hidden">
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center relative z-10">
        
        <NotebookPage className="mb-10 w-full transition-all duration-500 ease-out shadow-lg">
          {/* Typing effect greeting */}
          <div className="mb-6 sm:mb-8 px-2">
            <TypingEffect
              text={`Dear ${content.greeting},`}
              className="font-hand-luxury text-[#4A4A4A] drop-shadow-sm leading-tight break-words"
              style={{ fontSize: 'clamp(32px, 8vw, 48px)' }}
              speed={70}
              onComplete={() => setTypingDone(true)}
            />
          </div>

          {/* Photo */}
          {card?.image_url_1 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={typingDone ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="mb-8 sm:mb-10 flex justify-center w-full px-2"
            >
              <PolaroidFrame
                src={card.image_url_1}
                caption="us ♡"
                rotate={1.5}
                className="max-w-[85%] sm:max-w-[70%] drop-shadow-md"
              />
            </motion.div>
          )}

          {/* Letter body */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={typingDone ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
            className="px-2"
          >
            <p className="whitespace-pre-wrap leading-[1.8] sm:leading-[2.2] text-[#4A4A4A]/90 font-hand tracking-wide break-words" style={{ fontSize: 'clamp(18px, 4.5vw, 24px)' }}>
              {randomMessage}
            </p>

            {/* Signature */}
            <div className="mt-10 sm:mt-12 border-t border-dashed border-[#C99A2E]/20 pt-6 sm:pt-8 flex flex-col items-end mr-2 sm:mr-4">
              <p className="text-[13px] font-serif-elegant text-[#4A4A4A]/60 mb-2 italic">With all my love,</p>
              <p className="font-signature text-[#C99A2E] drop-shadow-sm truncate max-w-full" style={{ fontSize: 'clamp(32px, 7vw, 48px)' }}>
                {content.sender}
              </p>
            </div>
          </motion.div>
        </NotebookPage>

        {/* Music card */}
        {card?.music_track_url && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={typingDone ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
            className="mb-10 w-full px-2 sm:px-0"
          >
            <MusicCard trackUrl={card.music_track_url} />
          </motion.div>
        )}

        {/* Continue button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={typingDone ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8, ease: 'easeOut' }}
          className="text-center w-full mt-2 pb-16 sm:pb-20 px-2 sm:px-0"
        >
          <GoldenButton onClick={onNext}>{buttonText}</GoldenButton>
        </motion.div>
      </div>
    </GoldenShell>
  )
}
