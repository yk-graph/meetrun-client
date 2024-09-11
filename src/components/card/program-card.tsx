import Image from 'next/image'
import Link from 'next/link'

import { CreditCard, MapPin } from 'lucide-react'

import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { FetchIndexProgram } from '@/types'
import { formatJstDate } from '@/utils'

interface ProgramCardProps {
  program: FetchIndexProgram
}

export const ProgramCard = ({ program }: ProgramCardProps) => {
  return (
    <div className="w-full rounded-lg shadow-lg">
      <div className="relative overflow-hidden h-40 w-full rounded-t-lg group cursor-pointer">
        <Link href={`/programs/${program.id}`}>
          <Image
            src={program.imageUrl}
            alt="cover"
            fill
            sizes="100%"
            priority={true}
            className="object-cover rounded-t-lg group-hover:scale-110 transition duration-300 ease-in-out"
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition duration-300 ease-in-out" />
          <div className="absolute top-8 w-full px-4 text-center">
            <h3 className="text-lg sm:text-xl font-bold text-white text-center whitespace-pre-line pb-2">
              {program.title}
            </h3>
          </div>
          <div className="absolute bottom-2 w-full px-4 text-center space-y-0.5">
            {program.startDate && program.endDate && (
              <p className="text-white text-sm font-bold">
                {formatJstDate({ date: program.startDate })} ~{' '}
                {formatJstDate({ date: program.endDate, month: false, day: false, weekday: false })}
              </p>
            )}
            <div className="flex justify-center gap-x-4">
              <div className="flex items-center gap-x-1">
                <MapPin className="h-4 w-4 text-white" />
                <p className="text-white text-sm font-bold">{program.location}</p>
              </div>
              <div className="flex items-center gap-x-1">
                <CreditCard className="h-4 w-4 text-white" />
                <p className="text-white text-sm font-bold"> {program.fee}</p>
              </div>
            </div>
          </div>
        </Link>
      </div>

      <div className="h-40 w-full p-4">
        <div className="space-y-2">
          {/* プログラム提供 */}
          <div className="flex items-center gap-x-2">
            <Link href={`/users/${program.user.id}`}>
              <Avatar className="h-16 w-16">
                <AvatarImage src={program.user.avatarUrl || '/images/common/default-user.png'} alt="avatar" />
              </Avatar>
            </Link>
            <div className="space-y-0.5">
              <h3 className="text-sm font-bold">{program.user.name}</h3>
              <div className="h-[1px] w-10 bg-slate-300" />
              <p className="text-xs text-slate-500">{program.user.company}</p>
              <p className="text-xs text-slate-500">{program.user.position}</p>
            </div>
          </div>

          {/* プロフィール */}
          <p className="text-sm whitespace-pre-line line-clamp-3 leading-5">{program.user.profile}</p>
        </div>
      </div>
    </div>
  )
}
