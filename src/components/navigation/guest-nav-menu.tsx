'use client'

import { useRouter } from 'next/navigation'

import { LoginForm, RegisterForm } from '@/components/form'
import { DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu'
import { useAuthModal } from '@/stores'

export const GuestNavMenu = () => {
  const router = useRouter()
  const { onOpen, setContent } = useAuthModal()

  const handleLogin = () => {
    setContent(<LoginForm />)
    onOpen()
  }

  const handleRegister = () => {
    setContent(<RegisterForm />)
    onOpen()
  }

  return (
    <>
      <DropdownMenuLabel>ゲストユーザー</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuCheckboxItem onClick={() => router.push('/gyms')}>ジム一覧</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem onClick={() => router.push('/users')}>メンバー一覧</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem onClick={() => router.push('/programs')}>プログラム一覧</DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuCheckboxItem onClick={handleLogin}>ログイン</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem onClick={handleRegister}>メンバー登録</DropdownMenuCheckboxItem>
    </>
  )
}
