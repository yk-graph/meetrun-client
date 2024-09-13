'use client'

import { useContentModal } from '@/stores'
import { LineCodeForm } from '@/components/form'

export const OpenModalLineCodeButton = () => {
  const { setContent, onOpen } = useContentModal()

  const handleClickOpen = () => {
    onOpen()
    setContent(<LineCodeForm />)
  }

  return (
    <span className="underline cursor-pointer" onClick={handleClickOpen}>
      こちら
    </span>
  )
}
