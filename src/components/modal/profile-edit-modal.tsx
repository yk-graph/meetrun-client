'use client'

import { LoginForm } from '@/components/auth'
import { Modal } from '@/components/ui/modal'
import { useProfileEditModal } from '@/stores'

const ProfileEditModal = () => {
  const profileEditModal = useProfileEditModal()

  return (
    <Modal isOpen={profileEditModal.isOpen} onClose={profileEditModal.onClose}>
      <LoginForm />
    </Modal>
  )
}

export default ProfileEditModal
