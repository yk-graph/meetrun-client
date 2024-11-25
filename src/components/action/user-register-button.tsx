'use client'

import { RegisterForm } from '@/components/form'
import { Button, type ButtonProps } from '@/components/ui/button'
import { useAuthModal } from '@/stores'

interface Props {
  text: string
  variant?: ButtonProps['variant']
  size?: ButtonProps['size']
}

export const UserRegisterButton = ({ text, variant = 'default', size = 'sm' }: Props) => {
  const { onOpen, setContent } = useAuthModal()

  const handleClick = () => {
    setContent(<RegisterForm />)
    onOpen()
  }

  return (
    <Button variant={variant} size={size} onClick={handleClick}>
      {text}
    </Button>
  )
}
