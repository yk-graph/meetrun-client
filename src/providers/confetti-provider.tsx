'use client'

import ReactConfetti from 'react-confetti'

import { useConfetti } from '@/stores'

const ConfettiProvider = () => {
  const confetti = useConfetti()

  if (!confetti.isOpen) return null

  return (
    <div className="relative z-50 w-full">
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

export default ConfettiProvider
