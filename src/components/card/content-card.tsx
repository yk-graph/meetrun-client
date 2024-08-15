import Image from 'next/image'
import Link from 'next/link'

import { Avatar, AvatarImage } from '@/components/ui/avatar'

interface ContentCardProps {
  imageUrl: string
  href: string
  title: string
  campaign: string | null
  creatorUrl?: string | null
}

export const ContentCard = ({ imageUrl, href, title, campaign, creatorUrl }: ContentCardProps) => {
  return (
    <Link href={href} className="relative overflow-hidden aspect-video rounded-lg group cursor-pointer">
      <Image
        src={imageUrl}
        alt="cover"
        fill
        sizes="100%"
        className="object-cover rounded-lg group-hover:scale-110 transition duration-300 ease-in-out"
      />
      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition duration-300 ease-in-out" />
      <div className="absolute inset-0 p-2">
        <div className="flex flex-col h-full">
          <h3 className="flex justify-center items-center text-xl sm:text-lg font-bold text-white whitespace-pre-line flex-1">
            {title}
          </h3>
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={creatorUrl || '/images/common/default-user.png'} alt="avatar" />
            </Avatar>
            {campaign && (
              <div className="h-8 sm:h-6 w-[calc(100%-40px)] px-4 flex justify-center items-center rounded-full bg-white/80">
                <p className="text-yellow-700 font-bold sm:text-xs truncate">{campaign}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
