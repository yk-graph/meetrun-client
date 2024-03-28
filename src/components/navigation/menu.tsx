'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'

import { logout } from '@/actions/auth'
import { SafeUser } from '@/types/safe-user'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import Link from 'next/link'

interface MenuProps {
  user: SafeUser
}

const Menu = ({ user }: MenuProps) => {
  const router = useRouter()

  const handleLogout = async (event: Event) => {
    event.preventDefault()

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
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="relative w-10 h-10 flex-shrink-0">
          <Image
            src={user.avatar || '/images/common/default-user.png'}
            className="rounded-full object-cover cursor-pointer border border-white/25"
            alt={user.name || 'avatar'}
            fill
            sizes="100%"
          />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="border-slate-100 shadow-lg p-2 w-60" align="end">
        <div className="p-2 text-sm">{user.name || ''}</div>

        <DropdownMenuSeparator />

        <div className="flex flex-col gap-y-1">
          <Link href="/mypage/profile">
            <DropdownMenuItem className="cursor-pointer">マイページ</DropdownMenuItem>
          </Link>
          <Link href="/mypage/post">
            <DropdownMenuItem className="cursor-pointer">投稿した運動</DropdownMenuItem>
          </Link>
          <Link href="/mypage/meet">
            <DropdownMenuItem className="cursor-pointer">エントリーした運動</DropdownMenuItem>
          </Link>
          <Link href="/mypage/calendar">
            <DropdownMenuItem className="cursor-pointer">カレンダー</DropdownMenuItem>
          </Link>
          <Link href="/mypage/settings">
            <DropdownMenuItem className="cursor-pointer">設定</DropdownMenuItem>
          </Link>

          <DropdownMenuItem onSelect={(event) => handleLogout(event)} className="cursor-pointer">
            ログアウト
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default Menu
