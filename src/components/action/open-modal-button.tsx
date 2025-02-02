'use client'

import { Button, ButtonProps } from '@/components/ui/button'
import { useProgramModal } from '@/stores'

interface Props {
  label: string
  variant: ButtonProps['variant']
  modalKey: 'gyms' | 'programs'
}

export const OpenModalButton = ({ label, variant, modalKey }: Props) => {
  const programModal = useProgramModal()

  const handleOpenModal = () => {
    switch (modalKey) {
      case 'programs':
        programModal.onOpen()
        break
    }
  }

  return (
    <Button size={'sm'} variant={variant} onClick={handleOpenModal}>
      {label}
    </Button>
  )
}
