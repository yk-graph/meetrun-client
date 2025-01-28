import Link from 'next/link'

import { Link as LinkIcon } from 'lucide-react'

interface Props {
  title: string
  body: string
  href?: string
}

export const InfoRow = ({ title, body, href }: Props) => {
  return (
    <div className="flex flex-col sm:flex-row gap-y-2 sm:gap-x-4 sm:items-start pb-2 px-2 border-b border-slate-300">
      <h3 className="text-sm text-slate-500 font-bold w-full sm:w-32 leading-6">{title}</h3>
      <div className="flex-1 flex justify-between items-center">
        <p className="text-sm whitespace-pre-wrap leading-6">{body}</p>
        {href && (
          <Link href={href}>
            <LinkIcon className="h-4 w-4 stroke-slate-500" />
          </Link>
        )}
      </div>
    </div>
  )
}
