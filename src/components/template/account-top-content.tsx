import Image from 'next/image'

import { MapPin, UserRound } from 'lucide-react'

import { Avatar } from '@/components/image'
import { AGE, GENDER, JOB } from '@/constants'
import { GetUserResult } from '@/types'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

interface Props {
  coverImage: string
  title: string
  subText?: string
}

export const AccountTopContent = ({ coverImage, title, subText }: Props) => {
  return (
    <div className="h-96 w-full relative">
      <Image
        src={coverImage}
        alt="カバー画像"
        fill
        sizes="100%"
        priority={true}
        className="absolute inset-0 object-cover"
      />
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute z-10 inset-0 m-auto h-fit w-fit m-container flex flex-col items-center gap-y-2">
        <h2 className="text-2xl sm:text-3xl text-white text-center font-bold whitespace-pre-wrap">{title}</h2>
        {subText && <p className="whitespace-pre-wrap md:text-lg text-white text-center">{subText}</p>}
        {/* {headContents} */}
      </div>
    </div>
  )
}
