'use client'

import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { MENU } from '@/constants'
import { cn } from '@/lib/utils'
import { usePathname } from 'next/navigation'

const MypageTab = () => {
  const pathname = usePathname()

  const isCurrentPage = (path: string) => {
    return path === pathname
  }

  return (
    <div className="flex items-center gap-0 md:gap-4 overflow-x-scroll px-4">
      {MENU.map((item, i) => (
        <div key={i} className={cn(isCurrentPage(item.path) ? 'border-b-4 border-primary' : 'mb-1')}>
          {item.isMypage && (
            <Button size="sm" variant="ghost">
              <Link href={item.path}>{item.tabLabel}</Link>
            </Button>
          )}
        </div>
      ))}
    </div>
  )
}

export default MypageTab
