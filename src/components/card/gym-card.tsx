import { Gym } from '@prisma/client'
import Image from 'next/image'
import Link from 'next/link'

import { City, Prefecture } from '@/enums'

interface GymCardProps {
  gym: Gym
}

export const GymCard = ({ gym }: GymCardProps) => {
  const { id, name, imageUrl, prefectureId, cityId } = gym

  return (
    <Link href={`/gyms/${id}`} className="relative overflow-hidden aspect-video rounded-lg group cursor-pointer">
      <Image
        src={`/images/gym/${imageUrl}`}
        alt="cover"
        fill
        sizes="100%"
        className="object-cover rounded-lg group-hover:scale-110 transition duration-300 ease-in-out"
      />
      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition duration-300 ease-in-out" />
      <div className="absolute inset-0 p-2">
        <h3 className="h-full flex justify-center items-center sm:text-lg font-bold text-white flex-1 text-center leading-4 break-keep">
          MeetRun {name}
        </h3>
        <p className="absolute inset-x-0 bottom-1 w-fit mx-auto text-xs text-white font-bold">
          {Prefecture[prefectureId]} {City[cityId]}
        </p>
      </div>
    </Link>
  )
}
