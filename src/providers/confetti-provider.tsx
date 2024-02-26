'use client'

import ReactConfetti from 'react-confetti'

import { useConfettiStore } from '@/stores'

const ConfettiProvider = () => {
  const confetti = useConfettiStore()

  if (!confetti.isOpen) return null

  return (
    <ReactConfetti
      className="pointer-events-none z-50"
      numberOfPieces={500}
      recycle={false}
      onConfettiComplete={() => {
        confetti.onClose()
      }}
    />
  )
}

export default ConfettiProvider
