'use client'

import { Modal } from '@/components/ui/modal'
import { useProfileEditModal } from '@/stores'

const ProfileEditModal = () => {
  const profileEditModal = useProfileEditModal()

  return (
    <Modal isOpen={profileEditModal.isOpen} onClose={profileEditModal.onClose}>
      {profileEditModal.content}
    </Modal>
  )
}

export default ProfileEditModal
