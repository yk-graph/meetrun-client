import Image from 'next/image'

import { MapPin, UserRound } from 'lucide-react'

import { Avatar } from '@/components/image'
import { AGE, GENDER, JOB } from '@/constants'
import { GetUserResult } from '@/types'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

interface Props {
  user: GetUserResult
}

export const UserTopContent = ({ user }: Props) => {
  const replaceAreas = Object.values(
    user.activeAreas.reduce((acc, { prefectureCode, cityCode }) => {
      if (!acc[prefectureCode]) {
        acc[prefectureCode] = { prefectureCode, cityCodes: [] }
      }
      acc[prefectureCode].cityCodes.push(cityCode)

      return acc
    }, {} as Record<string, { prefectureCode: string; cityCodes: string[] }>)
  )

  const areaStrings: string[] = []
  replaceAreas.forEach(({ prefectureCode, cityCodes }) => {
    const prefectureName = convertPrefectureCodeToName(prefectureCode)
    const cityNames = cityCodes.map((cityCode) => convertCityCodeToName(cityCode)).join(', ')

    return areaStrings.push(`${prefectureName} | ${cityNames}`)
  })

  return (
    <div className="h-96 w-full relative">
      <Image
        src={user.coverImage ? `/image/cover/${user.coverImage}` : '/image/common/top-main.jpg'}
        alt="カバー画像"
        fill
        sizes="100%"
        priority={true}
        className="absolute inset-0 object-cover"
      />
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute z-10 inset-0 m-auto h-full w-full s-container flex flex-col justify-end">
        <div className="w-full mb-4 sm:mb-8 flex items-center gap-x-4 sm:gap-x-8">
          <div className="w-[120px]">
            <Avatar
              size="2xl"
              src={user.avatarUrl ? user.avatarUrl : '/image/common/default-user.png'}
              alt={user.name || 'アバター画像'}
            />
          </div>
          <div className="flex flex-col gap-y-1">
            <h2 className="text-white text-xl font-bold">{user.name}</h2>
            <div className="h-[1px] w-40 bg-white" />
            <div className="flex items-center gap-x-2">
              <UserRound className="h-4 w-4 stroke-white" />
              {user.age && <span className="text-sm text-white">{AGE[user.age]}</span>}
              {user.gender && <span className="text-sm text-white">{GENDER[user.gender]}</span>}
              {user.job && <span className="text-sm text-white">{JOB[user.job]}</span>}
            </div>
            <div className="flex items-center gap-x-2">
              <MapPin className="h-4 w-4 stroke-white" />
              <span className="text-sm text-white">{areaStrings}</span>
            </div>
            {(user.company || user.position) && (
              <div className="flex flex-col mt-1">
                <span className="text-sm text-white">{user.company}</span>
                <span className="text-sm text-white">{user.position}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
