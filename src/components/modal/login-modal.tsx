'use client'

import { LoginForm } from '@/components/auth'
import { Modal } from '@/components/ui/modal'
import { useLoginModalStore } from '@/stores'

const LoginModal = () => {
  const loginModal = useLoginModalStore()

  return (
    <Modal isOpen={loginModal.isOpen} onClose={loginModal.onClose}>
      <LoginForm />
    </Modal>
  )
}

export default LoginModal
