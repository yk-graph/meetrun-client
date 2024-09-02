import { Age, City, Job } from '@/enums'
import { CurrentUserType } from '@/types'
import { MapPinned } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface UserCardProps {
  user: CurrentUserType
}

export const UserSquareCard = ({ user }: UserCardProps) => {
  const { name, age, jobs, activeAreas, avatarUrl, profile, company, position } = user

  return (
    <div className="w-full rounded-lg shadow-lg">
      <div className="relative overflow-hidden h-24 w-full rounded-t-lg group cursor-pointer">
        <Link href={`/users/${user.id}`}>
          <Image
            src={avatarUrl || '/images/common/default-user.png'}
            alt="user画像"
            fill
            sizes="100%"
            className="object-cover rounded-t-lg group-hover:scale-110 transition duration-300 ease-in-out"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition duration-300 ease-in-out" />

          {!!activeAreas.length && (
            <div className="absolute bottom-1 flex items-center gap-x-2 w-full px-4 text-white">
              <MapPinned className="h-4 w-4" />
              <p className="flex-1 text-xs font-bold break-keep truncate">
                {activeAreas.map(({ cityId }) => City[cityId]).join(', ')}
              </p>
            </div>
          )}
        </Link>
      </div>

      <div className="h-40 w-full p-4">
        <div className="space-y-2">
          {/* ユーザー情報 */}
          <div className="space-y-0.5">
            <h3 className="text-sm font-bold">{name}</h3>
            <div className="h-[1px] w-10 bg-slate-300" />
            <p className="text-xs text-slate-500 truncate">{company}</p>
            <p className="text-xs text-slate-500 truncate">{position}</p>
          </div>
          <div className="text-sm whitespace-pre-line line-clamp-3 leading-5">{profile}</div>
        </div>
      </div>
    </div>
  )
}
