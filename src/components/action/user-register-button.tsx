'use client'

import { RegisterForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useAuthModal } from '@/stores'

interface Props {
  text: string
}

export const UserRegisterButton = ({ text }: Props) => {
  const { onOpen, setContent } = useAuthModal()

  const handleClick = () => {
    setContent(<RegisterForm />)
    onOpen()
  }

  return (
    <Button variant={'outline'} onClick={handleClick}>
      {text}
    </Button>
  )
}
