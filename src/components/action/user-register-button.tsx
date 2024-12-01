'use client'

import { RegisterForm } from '@/components/form'
import { Button, type ButtonProps } from '@/components/ui/button'
import { useAuthModal } from '@/stores'

interface Props {
  variant?: ButtonProps['variant']
  size?: ButtonProps['size']
  isLogin: boolean
}

export const UserRegisterButton = ({ variant = 'default', size = 'sm', isLogin }: Props) => {
  const { onOpen, setContent } = useAuthModal()

  const handleClick = () => {
    setContent(<RegisterForm />)
    onOpen()
  }

  return (
    <Button variant={variant} size={size} onClick={handleClick} disabled={isLogin}>
      {isLogin ? 'アカウント作成済み' : 'アカウント作成'}
    </Button>
  )
}
