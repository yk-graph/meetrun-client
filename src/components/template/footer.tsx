'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

export const Footer = () => {
  const pathname = usePathname()

  if (pathname === '/gyms') {
    return null
  }

  return (
    <footer className="l-container flex flex-col gap-y-2 justify-between pt-4 border-t border-slate-100 bg-white">
      <ul className="flex justify-center md:justify-end gap-x-4 text-sm">
        <li>
          <Link href={'/company'}>運営会社</Link>
        </li>
        <li>
          <Link href={'/terms'}>利用規約</Link>
        </li>
        <li>
          <Link href={'/policy'}>プライバシーポリシー</Link>
        </li>
      </ul>

      <p className="flex justify-center text-sm">© MeetRun All rights reserved.</p>
    </footer>
  )
}
