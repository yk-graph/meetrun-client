'use client'

import { Modal } from '@/components/ui/modal'
import { useUserSearchModal } from '@/stores'

const UserSearchModal = () => {
  const userSearchModal = useUserSearchModal()

  return (
    <Modal isOpen={userSearchModal.isOpen} onClose={userSearchModal.onClose}>
      {userSearchModal.content}
    </Modal>
  )
}

export default UserSearchModal
