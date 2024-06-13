'use client'

import { Modal } from '@/components/ui/modal'
import { usePostSearchModal } from '@/stores'

const PostSearchModal = () => {
  const postSearchModal = usePostSearchModal()

  return (
    <Modal isOpen={postSearchModal.isOpen} onClose={postSearchModal.onClose}>
      {postSearchModal.content}
    </Modal>
  )
}

export default PostSearchModal
