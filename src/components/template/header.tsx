'use client'

import Image from 'next/image'
import Link from 'next/link'

import { Bell } from 'lucide-react'

import { LoginForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useAuthModal } from '@/stores'

export const Header = () => {
  const { onOpen, setContent } = useAuthModal()

  const handleClickAuthModal = () => {
    onOpen()
    setContent(<LoginForm />)
  }

  return (
    <header className="l-container h-14 w-full fixed flex justify-between items-center">
      {/* Logo */}
      <Link href="/" className="relative w-28 md:w-32 h-5 md:h-6">
        <Image src={'logo/main-logo.svg'} fill alt="MeetRun" className="cursor-pointer object-contain" />
      </Link>

      {/* menu */}
      <div className="flex items-center gap-4">
        <Bell size={20} className="stroke-slate-500" />
        <Button size={'sm'} onClick={handleClickAuthModal}>
          auth
        </Button>
      </div>
    </header>
  )
}
