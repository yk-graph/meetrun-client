'use client'

import { useRouter } from 'next/navigation'

import { DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu'
import { useLoginModal, useRegisterModal } from '@/stores'

export const GuestNavMenu = () => {
  const router = useRouter()
  const loginModal = useLoginModal()
  const registerModal = useRegisterModal()

  const handleLogin = () => {
    loginModal.onOpen()
  }

  const handleRegister = () => {
    registerModal.onOpen()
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
