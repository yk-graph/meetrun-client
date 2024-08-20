import Image from 'next/image'
import Link from 'next/link'

import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

interface ProgramCardProps {
  imageUrl: string
  href: string
  label?: string
  title: string
  message?: string | null
  supervisorUrl?: string | null
}

export const ProgramCard = ({ imageUrl, href, label, title, message, supervisorUrl }: ProgramCardProps) => {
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
          {label && (
            <Badge variant={'secondary'} className="ml-auto w-fit">
              {label}
            </Badge>
          )}
          <h3 className="flex justify-center items-center text-xl sm:text-lg font-bold text-white flex-1">{title}</h3>
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={supervisorUrl || '/images/common/default-user.png'} alt="avatar" />
            </Avatar>
            {message && (
              <div className="h-8 sm:h-6 w-[calc(100%-40px)] px-4 flex justify-center items-center rounded-full bg-white/80">
                <p className="text-yellow-700 font-bold sm:text-xs truncate">{message}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
