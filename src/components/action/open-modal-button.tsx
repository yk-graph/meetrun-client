'use client'

import { Button, ButtonProps } from '@/components/ui/button'
import { useContentSearchModal, useProgramSearchModal } from '@/stores'

interface Props {
  label: string
  variant: ButtonProps['variant']
  modalKey: 'gyms' | 'programs' | 'contents' | 'users'
  className?: string
}

export const OpenModalButton = ({ label, variant, modalKey, className }: Props) => {
  const programSearchModal = useProgramSearchModal()
  const contentSearchModal = useContentSearchModal()

  const handleOpenModal = () => {
    switch (modalKey) {
      case 'programs':
        programSearchModal.onOpen()
        break
      case 'contents':
        contentSearchModal.onOpen()
        break
    }
  }

  return (
    <Button size={'sm'} variant={variant} onClick={handleOpenModal} className={className}>
      {label}
    </Button>
  )
}
