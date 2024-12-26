'use client'

import { useRouter } from 'next/navigation'

import { RegisterForm } from '@/components/form'
import { useAuthModal } from '@/stores'

interface Props {
  text: string
  linkTo?: string
  isLogin: boolean
  className?: string
}

export const UserRegisterButton = ({ text, linkTo, isLogin, className }: Props) => {
  const { onOpen, setContent } = useAuthModal()
  const router = useRouter()

  const handleClick = () => {
    if (isLogin && linkTo) {
      router.push(linkTo)
    } else {
      alert(`${text}にはアカウント登録が必要です\n※ 既にアカウントをお持ちの方はログインしてください`)
      setContent(<RegisterForm />)
      onOpen()
    }
  }

  return (
    <button onClick={handleClick} className={className}>
      {text}
    </button>
  )
}
