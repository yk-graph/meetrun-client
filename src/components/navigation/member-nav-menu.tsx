'use client'

import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'

import { logout } from '@/actions/auth'
import { DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu'
import { FetchUserType } from '@/types'

interface MemberNavMenuProps {
  currentUser: FetchUserType
}

export const MemberNavMenu = ({ currentUser }: MemberNavMenuProps) => {
  const router = useRouter()

  const handleLogout = async () => {
    await logout()
      .then(() => {
        toast.success('ログアウトしました')
        router.refresh()
      })
      .catch(() => {
        toast.error('ログアウトに失敗しました。時間をおいて再度お試しください。')
      })
  }

  return (
    <>
      <DropdownMenuLabel>{currentUser.name} さん</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuCheckboxItem onClick={() => router.push('/gyms')}>ジム一覧</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem onClick={() => router.push('/users')}>メンバー一覧</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem onClick={() => router.push('/account/profile')}>マイページ</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem onClick={() => router.push('/account/entry')}>エントリー</DropdownMenuCheckboxItem>
      {/* <DropdownMenuCheckboxItem onClick={() => router.push('/account/listing')}>募集</DropdownMenuCheckboxItem> */}
      <DropdownMenuCheckboxItem onClick={() => router.push('/account/history')}>利用履歴</DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuCheckboxItem onClick={handleLogout}>ログアウト</DropdownMenuCheckboxItem>
    </>
  )
}
