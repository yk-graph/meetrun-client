'use client'

import { useRouter } from 'next/navigation'
import { User } from '@prisma/client'
import { toast } from 'react-hot-toast'

import { logout } from '@/actions'
import { DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu'

interface Props {
  currentUser: User
}

export const MemberNavMenu = ({ currentUser }: Props) => {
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
      {/* {currentUser.role === 'ADMIN' && (
        <DropdownMenuCheckboxItem onClick={() => router.push('/admin/dashboard')}>
          管理者ページ
        </DropdownMenuCheckboxItem>
      )} */}
      <DropdownMenuSeparator />
      <DropdownMenuCheckboxItem onClick={() => router.push('/account/notice')}>
        <div className="flex justify-between items-center w-full">
          <span>お知らせ</span>
          <span className="bg-red-500 py-0.5 px-1 rounded-sm text-xs text-white mr-2">new</span>
        </div>
      </DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuCheckboxItem onClick={() => router.push('/users')}>メンバー一覧</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem onClick={() => router.push('/events')}>プログラム一覧</DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuCheckboxItem onClick={() => router.push('/account/mypage')}>マイページ</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem onClick={() => router.push('/account/program')}>
        プログラム管理
      </DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem onClick={() => router.push('/account/entry')}>エントリー管理</DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuCheckboxItem onClick={() => router.push('/programs/new')}>プログラム作成</DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuCheckboxItem onClick={handleLogout}>ログアウト</DropdownMenuCheckboxItem>
    </>
  )
}
