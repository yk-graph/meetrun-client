import Image from 'next/image'
import Link from 'next/link'

import { Bell } from 'lucide-react'

import { Button } from '@/components/ui/button'

export const Header = () => {
  return (
    <header className="l-container h-14 w-full fixed flex justify-between items-center">
      {/* Logo */}
      <Link href="/" className="relative w-28 md:w-32 h-5 md:h-6">
        <Image src={'logo/main-logo.svg'} fill alt="MeetRun" className="cursor-pointer object-contain" />
      </Link>
      {/* menu */}
      <div className="flex items-center gap-4">
        <Bell className="h-6 w-6 stroke-slate-500" />
        <Button size={'sm'}>auth</Button>
      </div>
    </header>
  )
}
