'use client'

import { Modal } from '@/components/ui/modal'
import { useMeetModal } from '@/stores'

const MeetModal = () => {
  const meetModal = useMeetModal()

  return (
    <Modal isOpen={meetModal.isOpen} onClose={meetModal.onClose}>
      {meetModal.content}
    </Modal>
  )
}

export default MeetModal
