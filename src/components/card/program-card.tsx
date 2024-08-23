import Image from 'next/image'
import Link from 'next/link'

import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { FetchProgram } from '@/types'

interface ProgramCardProps {
  program: FetchProgram
}

export const ProgramCard = ({ program }: ProgramCardProps) => {
  return (
    <Link href={`/${program.id}`} className="relative overflow-hidden aspect-4/3 rounded-lg group cursor-pointer">
      <Image
        src={program.imageUrl}
        alt="cover"
        fill
        sizes="100%"
        className="object-cover rounded-lg group-hover:scale-110 transition duration-300 ease-in-out"
      />
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition duration-300 ease-in-out" />
      <div className="absolute inset-0 px-2 flex flex-col gap-y-2 h-full w-full">
        {/* コピー部分 */}
        <div className="flex flex-col justify-center items-center flex-1 gap-y-1 pt-4">
          <h3 className="text-lg sm:text-xl font-bold text-white">{program.title}</h3>
          <p className="text-sm sm:text-base text-white text-center whitespace-pre-line">{program.tagline}</p>
        </div>

        {/* プログラム提供 */}
        <div className="flex items-center gap-x-4">
          <div className="flex flex-col items-center gap-y-1 w-fit">
            <Avatar className="h-16 w-16">
              <AvatarImage src={program.user.avatarUrl || '/images/common/default-user.png'} alt="avatar" />
            </Avatar>
            <p className="text-sm sm:text-base text-white text-center font-bold">{program.user.name}</p>
          </div>
          <p className="text-sm sm:text-base text-white whitespace-pre-line line-clamp-4 flex-1">
            {program.user.profile}
          </p>
        </div>

        {/* タグ */}
        <div className="flex flex-wrap gap-1 pb-2">
          {program.tags.map((tag) => (
            <Badge key={tag.id} variant={'secondary'}>
              {tag.label}
            </Badge>
          ))}
        </div>
      </div>
    </Link>
  )
}
