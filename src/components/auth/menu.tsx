'use client'

import Image from 'next/image'
import type { UserRole } from '@prisma/client'
import type { User } from 'next-auth'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

import { logout } from '@/actions'
import { useLoginModalStore, useRegisterModalStore } from '@/stores'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import Link from 'next/link'

interface MenuProps {
  user: User & {
    role: UserRole
  }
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
            src={user.image || '/images/default-user.png'}
            className="rounded-full object-cover"
            alt={user.name || 'avatar'}
            fill
          />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="border-slate-100 shadow-lg p-2 w-60" align="end">
        <div className="p-2 text-sm">{user.name || ''}</div>

        <DropdownMenuSeparator />

        <div className="flex flex-col gap-y-1">
          <Link href="/profile">
            <DropdownMenuItem className="cursor-pointer">プロフィール</DropdownMenuItem>
          </Link>
          <Link href="/calendar">
            <DropdownMenuItem className="cursor-pointer">カレンダー</DropdownMenuItem>
          </Link>
          <Link href="/event-manage">
            <DropdownMenuItem className="cursor-pointer">イベント管理</DropdownMenuItem>
          </Link>
          <Link href="/point-manage">
            <DropdownMenuItem className="cursor-pointer">ポイント管理</DropdownMenuItem>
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
