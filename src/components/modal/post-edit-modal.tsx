'use client'

import { Modal } from '@/components/ui/modal'
import { usePostEditModal } from '@/stores'

const PostEditModal = () => {
  const postEditModal = usePostEditModal()

  return (
    <Modal isOpen={postEditModal.isOpen} onClose={postEditModal.onClose}>
      {postEditModal.content}
    </Modal>
  )
}

export default PostEditModal
