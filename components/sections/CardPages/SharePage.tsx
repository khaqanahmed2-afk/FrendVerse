'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { ExperienceShell } from '../../ui/ExperienceShell'
import { ExperienceButton } from '../../ui/ExperienceButton'
import { PaperCard } from '../../ui/PaperCard'
import { Confetti } from '../../ui/Confetti'

export default function SharePage({ card }: { card: any }) {
  const router = useRouter()

  return (
    <ExperienceShell tone="night" className="flex flex-col items-center justify-center p-6 text-center">
      <Confetti count={16} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="w-full max-w-sm">
        <p className="font-hand text-lg text-[#D9A441]">loved this?</p>
        <h2 className="mt-2 font-heading text-3xl text-[#FFFCF5]">Create your own memory</h2>

        <PaperCard className="mt-8 text-left" tape={false}>
          <h3 className="font-heading text-xl text-[#C68A46]">FriendVerse</h3>
          <p className="mt-3 text-sm leading-relaxed text-[#3A2E28]/80">
            Make someone smile today. Craft a personalized, scrapbook-style greeting card in minutes. Completely free.
          </p>
          <div className="mt-6">
            <ExperienceButton onClick={() => router.push('/')}>Create a card now</ExperienceButton>
          </div>
        </PaperCard>

        <button onClick={() => router.push('/')} className="mt-6 text-sm text-[#FFFCF5]/45 underline-offset-4 hover:underline">
          Return to Home
        </button>
      </motion.div>
    </ExperienceShell>
  )
}
