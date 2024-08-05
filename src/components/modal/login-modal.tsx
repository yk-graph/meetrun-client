'use client'

import { ModalContainer } from '@/components/container'
import { useLoginModal } from '@/stores'

export const LoginModal = () => {
  const { isOpen, onClose } = useLoginModal()

  return (
    <ModalContainer isOpen={isOpen} onClose={onClose}>
      <div>ログインモーダル</div>
    </ModalContainer>
  )
}
