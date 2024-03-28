'use client'

import { Modal } from '@/components/ui/modal'
import { usePostModal } from '@/stores'

const PostModal = () => {
  const postModal = usePostModal()

  return (
    <Modal isOpen={postModal.isOpen} onClose={postModal.onClose}>
      {postModal.content}
    </Modal>
  )
}

export default PostModal
