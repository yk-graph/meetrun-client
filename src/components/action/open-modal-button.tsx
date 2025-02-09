'use client'

import { Button, ButtonProps } from '@/components/ui/button'
import { useContentSearchModal, useProgramSearchModal, useUserSearchModal } from '@/stores'

interface Props {
  label: string
  variant: ButtonProps['variant']
  modalKey: 'gyms' | 'programs' | 'contents' | 'users'
  className?: string
}

export const OpenModalButton = ({ label, variant, modalKey, className }: Props) => {
  const programSearchModal = useProgramSearchModal()
  const contentSearchModal = useContentSearchModal()
  const userSearchModal = useUserSearchModal()

  const handleOpenModal = () => {
    switch (modalKey) {
      case 'programs':
        programSearchModal.onOpen()
        break
      case 'contents':
        contentSearchModal.onOpen()
        break
      case 'users':
        userSearchModal.onOpen()
        break
    }
  }

  return (
    <Button size={'sm'} variant={variant} onClick={handleOpenModal} className={className}>
      {label}
    </Button>
  )
}
