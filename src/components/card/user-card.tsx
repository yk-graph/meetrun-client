import { Age, Job, Prefecture } from '@/enums'
import Image from 'next/image'
import Link from 'next/link'

interface UserCardProps {
  name: string
  age: number | null
  jobs: number[] | null
  activeAreas: number[] | null
  avatarUrl: string | null
  href: string
}

export const UserCard = ({ name, age, jobs, activeAreas, avatarUrl, href }: UserCardProps) => {
  return (
    <div className="flex flex-col items-center gap-y-2">
      <Link href={href} className="relative overflow-hidden h-[120px] w-[120px] rounded-full">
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
        <div className="flex flex-wrap justify-center gap-x-2">
          {age && <p className="text-xs">{Age[age]}</p>}
          {/* [Tips] Array.from(new Set)を使って配列の要素の重複を削除する処理 */}
          {activeAreas && (
            <p className="text-xs break-keep">
              {Array.from(new Set(activeAreas.map((prefId) => Prefecture[prefId]))).join(', ')}
            </p>
          )}
        </div>
        {jobs && (
          <p className="text-xs break-keep">{Array.from(new Set(jobs.map((jobId) => Job[jobId]))).join(', ')}</p>
        )}
      </div>
    </div>
  )
}
