'use client'

import { useRouter } from 'next/navigation'

import { DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu'
import { useLoginModal } from '@/stores'

export const GuestNavMenu = () => {
  const router = useRouter()
  const { onOpen } = useLoginModal()

  return (
    <>
      <DropdownMenuLabel>ゲストユーザー</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuCheckboxItem onClick={() => router.push('/gyms')}>ジムMAP</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem onClick={() => router.push('/programs')}>プログラム一覧</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem onClick={() => router.push('/users')}>メンバー一覧</DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuCheckboxItem onClick={() => onOpen()}>ログイン</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem onClick={() => router.push('/register')}>メンバー登録</DropdownMenuCheckboxItem>
    </>
  )
}
