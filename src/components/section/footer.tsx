'use client'

import Link from 'next/link'
import Image from 'next/image'

const Footer = () => {
  return (
    <footer className="hidden md:flex flex-col gap-4 mt-20 items-center w-full bg-white px-4 md:px-16 pt-8 border-t border-slate-200">
      <div className="flex justify-between items-center w-full">
        <Link href="/">
          <Image src="/logos/main-logo.svg" alt="MeetRun" width={160} height={160} />
        </Link>
        <nav className="flex gap-x-8">
          <Link href="/gyms">運営会社</Link>
          <Link href="/programs">利用規約</Link>
          <Link href="/events">プライバシーポリシー</Link>
        </nav>
      </div>
      <p className="text-sm tracking-wide">&copy; MeetRun All rights reserved</p>
    </footer>
  )
}

export default Footer
