import Link from 'next/link'

import { Button } from '@/components/ui/button'

interface MoreInfoButtonProps {
  href: string
  label: string
}

export const MoreInfoButton = ({ href, label }: MoreInfoButtonProps) => {
  return (
    <div className="w-full mt-6 text-center">
      <Link href={href}>
        <Button variant={'outline'}>{label}</Button>
      </Link>
    </div>
  )
}
