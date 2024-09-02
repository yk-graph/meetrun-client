import { Age, City, Job } from '@/enums'
import { CurrentUserType } from '@/types'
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
            className="object-cover rounded-lg group-hover:scale-110 transition duration-300 ease-in-out"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition duration-300 ease-in-out" />

          {/* <div className="absolute top-8 w-full px-4 text-center">
            <h3 className="text-lg sm:text-xl font-bold text-white text-center whitespace-pre-line pb-2">{name}</h3>
          </div>

          <div className="absolute bottom-2 w-full px-4 text-white text-center space-y-0.5">
            {age && <p className="text-xs">{Age[age]}</p>}
            {activeAreas && (
              <p className="text-xs break-keep">{activeAreas.map(({ cityId }) => City[cityId]).join(', ')}</p>
            )}
            {jobs && <p className="text-xs break-keep">{jobs.map(({ jobId }) => Job[jobId]).join(', ')}</p>}
          </div> */}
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
