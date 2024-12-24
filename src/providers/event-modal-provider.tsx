'use client'

import { EventModal } from '@/components/modal'
import { Dialog } from '@/components/ui/dialog'
import { useEventModal } from '@/stores'

export const EventModalProvider = () => {
  const { isOpen, onOpen, onClose } = useEventModal()

  const onChange = (open: boolean) => {
    if (open) {
      onOpen()
    } else {
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onChange}>
      <EventModal />
    </Dialog>
  )
}
