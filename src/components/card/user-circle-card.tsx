import { Age, City, Job } from '@/enums'
import { CurrentUserType } from '@/types'
import Image from 'next/image'
import Link from 'next/link'

interface UserCardProps {
  user: CurrentUserType
}

export const UserCircleCard = ({ user }: UserCardProps) => {
  const { name, age, jobs, activeAreas, avatarUrl } = user

  return (
    <div className="flex flex-col items-center gap-y-2">
      <Link href={`/users/${user.id}`} className="relative overflow-hidden h-[120px] w-[120px] rounded-full">
        <Image
          src={avatarUrl || '/images/common/default-user.png'}
          alt="user画像"
          fill
          sizes="100%"
          className="object-cover rounded-lg group-hover:scale-105 transition duration-300 ease-in-out"
        />
      </Link>
      <div className="text-center space-y-1">
        <p className="font-bold">{name}</p>
        <hr className="h-[1px] w-10 m-auto bg-slate-300" />
        {age && <p className="text-xs">{Age[age]}</p>}
        {activeAreas && (
          <p className="text-xs break-keep">{activeAreas.map(({ cityId }) => City[cityId]).join(', ')}</p>
        )}
        {jobs && <p className="text-xs break-keep">{jobs.map(({ jobId }) => Job[jobId]).join(', ')}</p>}
      </div>
    </div>
  )
}
