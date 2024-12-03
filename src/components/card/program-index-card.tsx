import Image from 'next/image'
import Link from 'next/link'
import { format } from 'date-fns'
import { ja } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface Props {
  imageUrl: string
  imageAlt: string
  tags: string[]
  title: string
  description: string
  href: string
  date?: Date
}

export const ProgramIndexCard = ({ imageUrl, imageAlt, tags, title, description, href, date }: Props) => {
  return (
    <div className="relative min-h-60 rounded-lg shadow-lg overflow-hidden hover:-translate-y-1 transform duration-300">
      <Image src={imageUrl} alt={imageAlt} fill sizes="100%" priority className="absolute inset-0 object-cover" />
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute z-10 right-2 top-2 flex justify-end flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge variant={'white'} key={tag}>
            {tag}
          </Badge>
        ))}
      </div>
      <div className="absolute z-10 inset-0 h-fit w-fit m-auto px-4 flex flex-col items-center gap-y-2">
        {date && (
          <>
            <p className="text-white font-bold">{format(date, 'MM/dd HH:mm (E)', { locale: ja })}</p>
            <div className="w-20 border" />
          </>
        )}
        <h3 className="text-white font-bold">{title}</h3>
        <p className="text-sm text-white whitespace-pre-wrap text-center">{description}</p>
      </div>
      <div className="absolute z-10 inset-x-0 bottom-4 w-fit m-auto">
        <Link href={href}>
          <Button variant={'transparent'} size={'sm'}>
            さらに詳しく・エントリー
          </Button>
        </Link>
      </div>
    </div>
  )
}
