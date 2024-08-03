'use client'

import { useLoginModal } from '@/stores'
import { ModalContainer } from '@/components/modal'

export const LoginModal = () => {
  const { isOpen, onClose } = useLoginModal()

  return (
    <ModalContainer isOpen={isOpen} onClose={onClose}>
      <div>ログインモーダル</div>
    </ModalContainer>
  )
}
