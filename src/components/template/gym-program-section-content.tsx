import { useMemo } from 'react'
import { Gym, Program, ProgramNote, User } from '@prisma/client'
import dynamic from 'next/dynamic'

import { Heading } from '@/components/common'
import { Avatar } from '@/components/image'
import { HeadingRowWithUnderline } from '@/components/row'
import { WEEKDAY } from '@/constants'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

interface Props {
  type: 'regular' | 'request' | 'spot'
  date?: string
  week?: string
  time?: string
  creator: User
  gym: Gym
  program: Program
  notes?: ProgramNote[]
}

const InfoMap = dynamic(() => import('@/components/map/single/info-map'), {
  ssr: false,
})

export const GymProgramSectionContent = ({ type, date, week, time, creator, gym, program, notes }: Props) => {
  const displayScheduleContent = useMemo(() => {
    if (type === 'request') {
      return 'リクエスト受付中\n*日程はプログラム主催者とチャットで決めていただきます'
    } else if (type === 'regular' && date && week && time) {
      return `${date!.replace(/-/g, '/')} (${
        WEEKDAY[Number(week) as keyof typeof WEEKDAY]
      } ${time}~ *開始時間は相談可能です`
    } else {
      return 'ここに日程が入ります'
    }
  }, [type, date, week, time])

  return (
    <>
      <section>
        <Heading tag="h2" text="メッセージ" subText="Message" />
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center">
          <div className="w-[120px] flex flex-col items-center gap-y-1">
            <Avatar
              src={creator.avatarUrl || '/image/common/default-user.png'}
              alt={creator.name || '開催者の画像'}
              size="2xl"
            />
            <p className="text-sm text-slate-500 font-bold">{creator.name}</p>
          </div>
          <div className="flex-1">
            <p className="whitespace-pre-wrap">{program.message}</p>
          </div>
        </div>
      </section>

      <section>
        <Heading tag="h2" text="プログラム詳細" subText="Program Detail" />
        <div className="space-y-4">
          {/* 日程 */}
          <HeadingRowWithUnderline title="日程" content={displayScheduleContent} />
          {/* 費用 */}
          <HeadingRowWithUnderline title="費用" content={program.programFee} />
          {notes &&
            notes.map((note) => <HeadingRowWithUnderline key={note.id} title={note.title} content={note.content} />)}
          {/* ジム情報 */}
          <HeadingRowWithUnderline
            title="ジム情報"
            content={`MeetRun${gym.name} | ${convertPrefectureCodeToName(gym.prefectureCode)} ${convertCityCodeToName(
              gym.cityCode
            )}`}
            href={`/gyms/${gym.id}`}
          />
          {/* MAP */}
          <InfoMap lat={Number(gym.lat)} lng={Number(gym.lng)} />
        </div>
      </section>
    </>
  )
}
