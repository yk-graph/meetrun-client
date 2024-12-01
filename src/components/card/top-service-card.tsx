import Link from 'next/link'
import Image from 'next/image'

import { Button } from '@/components/ui/button'

interface Props {
  title: string
  description: string
  imageUrl: string
  linkText: string
  href: string
}

export const TopServiceCard = ({ title, description, imageUrl, linkText, href }: Props) => {
  return (
    <div className="flex w-full bg-white shadow-sm rounded-lg">
      <div className="flex-1 flex flex-col gap-y-4 py-6 pl-6">
        <h3 className="font-bold">{title}</h3>
        <p className="text-sm text-slate-500 pr-4">{description}</p>
        <Button size={'sm'} variant={'outline'} className="w-fit">
          <Link href={href}>{linkText}</Link>
        </Button>
      </div>
      <div className="relative w-32 sm:w-60 lg:w-28">
        <div className="absolute h-full w-full bg-slate-500 [clip-path:polygon(20%_0%,100%_0,100%_100%,0_100%)] rounded-r-lg overflow-hidden">
          <Image src={imageUrl} alt="カバー画像" fill sizes="100%" priority className="absolute inset-0 object-cover" />
        </div>
      </div>
    </div>
  )
}
