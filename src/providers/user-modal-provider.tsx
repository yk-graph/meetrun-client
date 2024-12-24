'use client'

import { UserModal } from '@/components/modal'
import { Dialog } from '@/components/ui/dialog'
import { useUserModal } from '@/stores'

export const UserModalProvider = () => {
  const { isOpen, onOpen, onClose } = useUserModal()

  const onChange = (open: boolean) => {
    if (open) {
      onOpen()
    } else {
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onChange}>
      <UserModal />
    </Dialog>
  )
}
