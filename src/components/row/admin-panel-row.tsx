import Link from 'next/link'

import { Button } from '@/components/ui/button'

interface Props {
  title: string
  result: string
  href?: string
}

export const AdminPanelRow = ({ title, result, href }: Props) => {
  return (
    <div className="flex items-center justify-between p-2 border-b border-stone-200 text-sm">
      <h3 className="text-stone-500">{title}</h3>
      <div className="flex items-center gap-x-4">
        <p>{result}</p>
        {href && (
          <Button size={'xs'}>
            <Link href={href}>詳細</Link>
          </Button>
        )}
      </div>
    </div>
  )
}
