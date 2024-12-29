'use client'

import { User } from '@prisma/client'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'

import { UserNav } from '@/components/navigation'
import { SWITCH_OFFSET_HEIGHT } from '@/constants'
import { useOffsetTop } from '@/hooks'
import { cn } from '@/lib/utils'

interface Props {
  currentUser?: User | null
  noticeCount: number | null
}

export const Header = ({ currentUser, noticeCount }: Props) => {
  const headerRef = useRef(null)
  const pathname = usePathname()
  const { pageOffsetTop } = useOffsetTop(headerRef)

  return (
    <header
      className={cn(
        'l-container h-14 w-full fixed flex justify-between items-center z-20',
        SWITCH_OFFSET_HEIGHT < pageOffsetTop && 'bg-white shadow-md',
      )}
      ref={headerRef}
    >
      {/* Logo */}
      <Link href="/" className="relative w-28 md:w-32 h-5 md:h-6">
        {pathname === '/' ? (
          SWITCH_OFFSET_HEIGHT < pageOffsetTop && (
            <Image src="/logo/main-logo.svg" fill alt="MeetRun" priority className="cursor-pointer object-contain" />
          )
        ) : SWITCH_OFFSET_HEIGHT < pageOffsetTop ? (
          <Image src="/logo/main-logo.svg" fill alt="MeetRun" priority className="cursor-pointer object-contain" />
        ) : (
          <Image
            src="/logo/main-logo-white.svg"
            fill
            alt="MeetRun"
            priority
            className="cursor-pointer object-contain"
          />
        )}
      </Link>

      {/* Navigation */}
      <UserNav currentUser={currentUser} noticeCount={noticeCount} />
    </header>
  )
}
