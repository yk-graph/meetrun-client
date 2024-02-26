'use client'

import { RegisterForm } from '@/components/auth'
import { Modal } from '@/components/ui/modal'
import { useRegisterModalStore } from '@/stores'

const RegisterModal = () => {
  const registerModal = useRegisterModalStore()

  return (
    <Modal isOpen={registerModal.isOpen} onClose={registerModal.onClose}>
      <RegisterForm />
    </Modal>
  )
}

export default RegisterModal
