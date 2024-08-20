'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'

import { UserNav } from '@/components/navigation'
import { CurrentUserType } from '@/types'
import { useOffsetTop } from '@/hooks'
import { cn } from '@/lib/utils'
import { SWITCH_OFFSET_HEIGHT } from '@/constants'

interface HeaderProps {
  currentUser: CurrentUserType | null
}

export const Header = ({ currentUser }: HeaderProps) => {
  const headerRef = useRef(null)
  const { pageOffsetTop } = useOffsetTop(headerRef)

  return (
    <header
      className={cn(
        'fixed z-50 h-16 w-full flex justify-between items-center px-4 md:px-10',
        SWITCH_OFFSET_HEIGHT < pageOffsetTop && 'bg-white shadow-md'
      )}
      ref={headerRef}
    >
      {/* Logo */}
      <Link href="/" className="relative w-28 md:w-32 h-5 md:h-6">
        <Image
          src={SWITCH_OFFSET_HEIGHT < pageOffsetTop ? '/logos/main-logo.svg' : '/logos/main-logo-white.svg'}
          fill
          alt="MeetRun"
          className="cursor-pointer object-contain"
        />
      </Link>

      {/* Navigation */}
      <UserNav currentUser={currentUser} />
    </header>
  )
}
