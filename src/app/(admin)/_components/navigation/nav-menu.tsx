import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

const navItems = [
  { title: 'ダッシュボード', path: '/admin/dashboard' },
  {
    title: 'ジム',
    path: '',
    items: [
      { label: 'ジム一覧', path: '/admin/gyms' },
      { label: 'ジム新規作成', path: '/admin/gyms/new' },
    ],
  },
  {
    title: 'プログラム',
    path: '',
    items: [
      { label: 'プログラム一覧', path: '/admin/programs' },
      { label: 'プログラム新規作成', path: '/admin/programs/new' },
    ],
  },
  {
    title: 'エントリー',
    path: '',
    items: [
      { label: 'ジムのプログラム', path: '/admin/entries/gym' },
      { label: 'プログラム', path: '/admin/entries/programs' },
    ],
  },
  {
    title: 'ユーザー',
    path: '',
    items: [
      { label: 'ユーザー一覧', path: '/admin/users' },
      { label: 'ユーザー新規作成', path: '/admin/users/new' },
    ],
  },
]

export const NavMenu = () => {
  return (
    <div className="h-full flex flex-col justify-between gap-y-10">
      <div className="space-y-4">
        {navItems.map((item, index) => (
          <div key={index} className="space-y-4">
            {item.path ? (
              <Link href={item.path} className="font-bold">
                {item.title}
              </Link>
            ) : (
              <p className="font-bold">{item.title}</p>
            )}
            <ul className="pl-2 space-y-4">
              {item.items?.map((subItem) => (
                <li key={subItem.label}>
                  <Link href={subItem.path}>{subItem.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <Button variant={'ghost'} size={'sm'} className="w-full">
          ユーザーページへ
        </Button>
        <Button variant={'ghost'} size={'sm'} className="w-full">
          ログアウト
        </Button>
      </div>
    </div>
  )
}
