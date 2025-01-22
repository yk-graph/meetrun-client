import { getGyms } from '@/actions'
import { Avatar } from '@/components/image'
import { Button } from '@/components/ui/button'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'
import Link from 'next/link'

export const GymResult = async () => {
  const gyms = await getGyms({
    take: 1000,
    skip: 0,
  }).then((res) => res.data)

  if (!gyms || !gyms.length) {
    return <p className="text-lg text-slate-500">Sorry... No gyms!!</p>
  }

  return (
    <ul className="space-y-2">
      {gyms.map((gym) => (
        <li
          key={gym.id}
          className="flex items-center justify-between gap-x-4 border-b border-gray-300 p-2 overflow-auto"
        >
          <div className="flex items-center gap-x-2">
            <div className="w-40 space-y-1 text-slate-500">
              <p className="text-xs">ジム名</p>
              <h2 className="text-sm font-bold truncate">{gym.name}</h2>
            </div>
            <div className="w-80 space-y-1 text-slate-500">
              <p className="text-xs">所在地</p>
              <div className="flex gap-x-1 text-sm truncate">
                <p>{convertPrefectureCodeToName(gym.prefectureCode)}</p>
                <p>{convertCityCodeToName(gym.cityCode)}</p>
              </div>
            </div>
            <div className="w-40 space-y-1 text-slate-500">
              <p className="text-xs">運営者</p>
              <div className="flex gap-x-1 text-sm truncate">
                {gym.staffs.map(({ user }) => (
                  <Link key={user.id} href={`/admin/users/${user.id}`}>
                    {user.name} さん
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-x-2">
            <Button size={'sm'} variant={'outline'}>
              詳細
            </Button>
            <Button size={'sm'}>編集</Button>
          </div>
        </li>
      ))}
    </ul>
  )
}
