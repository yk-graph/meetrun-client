import Link from 'next/link'

import { Link as LinkIcon } from 'lucide-react'

interface Props {
  title: string
  content: string
  href?: string
}

export const HeadingRowWithUnderline = ({ title, content, href }: Props) => {
  return (
    <div className="flex flex-col sm:flex-row gap-y-2 sm:gap-x-4 sm:items-start pb-2 px-2 border-b border-slate-300">
      <h3 className="text-sm text-slate-500 font-bold w-full sm:w-32">{title}</h3>
      <div className="flex-1 flex justify-between items-center">
        <p className="text-sm whitespace-pre-wrap">{content}</p>
        {href && (
          <Link href={href}>
            <LinkIcon className="h-4 w-4 stroke-slate-500" />
          </Link>
        )}
      </div>
    </div>
  )
}
