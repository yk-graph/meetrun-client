'use client'

import { FC } from 'react'
import { useRouter } from 'next/navigation'

export const Header: FC = () => {
  const router = useRouter()

  return (
    <header className="flex justify-between items-center py-8 px-16 fixed z-10 w-full">
      <h1
        className="text-xl font-semibold cursor-pointer"
        onClick={() => router.push('/')}
      >
        Client
      </h1>
      <nav className="flex gap-x-8">
        <div className="cursor-pointer" onClick={() => router.push('/gyms')}>
          Gyms
        </div>
        <div
          className="cursor-pointer"
          onClick={() => router.push('/programs')}
        >
          Programs
        </div>
        <div className="cursor-pointer" onClick={() => router.push('/events')}>
          Events
        </div>
        <div className="cursor-pointer" onClick={() => router.push('/users')}>
          Users
        </div>
        <div className="cursor-pointer" onClick={() => router.push('/mypage')}>
          MyPage
        </div>
        <div className="cursor-pointer" onClick={() => {}}>
          Logout
        </div>
      </nav>
    </header>
  )
}
