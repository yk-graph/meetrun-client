'use client'

import ReactConfetti from 'react-confetti'

import { useConfetti } from '@/stores'

export const ConfettiProvider = () => {
  const confetti = useConfetti()

  if (!confetti.isOpen) return null

  return (
    <div className="fixed z-50 h-full w-screen">
      <ReactConfetti
        className="pointer-events-none z-50"
        numberOfPieces={500}
        recycle={false}
        onConfettiComplete={() => {
          confetti.onClose()
        }}
      />
    </div>
  )
}
