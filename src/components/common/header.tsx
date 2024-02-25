'use client'

import { logout } from '@/actions'
import { useRouter } from 'next/navigation'

import { toast } from 'react-hot-toast'

const Header = () => {
  const router = useRouter()

  return (
    <header className="flex h-20 justify-between items-center px-16 fixed z-10 w-full bg-white">
      <h1 className="text-xl font-semibold cursor-pointer" onClick={() => router.push('/')}>
        Client
      </h1>
      <nav className="flex gap-x-8">
        <div className="cursor-pointer" onClick={() => router.push('/gyms')}>
          Gyms
        </div>
        <div className="cursor-pointer" onClick={() => router.push('/programs')}>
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
        <div className="cursor-pointer" onClick={() => logout()}>
          Logout
        </div>
      </nav>
    </header>
  )
}

export default Header
