'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import { UserNav } from '@/components/navigation'
import { SWITCH_OFFSET_HEIGHT } from '@/constants'
import { useOffsetTop } from '@/hooks'
import { cn } from '@/lib/utils'
import { SafeUser } from '@/types'

interface HeaderProps {
  user: SafeUser | null
}

const Header = ({ user }: HeaderProps) => {
  const headerRef = useRef(null)
  const { pageOffsetTop } = useOffsetTop(headerRef)

  return (
    <header
      className={cn(
        'flex h-16 justify-between items-center px-4 md:px-16 fixed z-50 w-full',
        pageOffsetTop > SWITCH_OFFSET_HEIGHT && 'bg-white shadow-md'
      )}
      ref={headerRef}
    >
      <Link href="/" className="relative w-32 md:w-40 h-5 md:h-7">
        <Image
          src={pageOffsetTop > SWITCH_OFFSET_HEIGHT ? '/logos/main-logo.svg' : '/logos/main-logo-white.svg'}
          fill
          alt="MeetRun"
          className="cursor-pointer object-contain"
        />
      </Link>

      <UserNav user={user} isOffset={pageOffsetTop > SWITCH_OFFSET_HEIGHT} />
    </header>
  )
}

export default Header
