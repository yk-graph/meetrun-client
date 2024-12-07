import { getGymProgram } from '@/actions'
import type { Metadata, ResolvingMetadata } from 'next'
import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'

import { EntryProgramButton, RequestProgramButton } from '@/components/action'
import { Heading } from '@/components/common'
import { PageContainer } from '@/components/container'
import { Avatar } from '@/components/image'
import { HeadingRowWithUnderline } from '@/components/row'
import { ProgramPageContent } from '@/components/template'
import { WEEKDAY } from '@/constants'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

interface Props {
  params: { gymId: string; programId: string }
  searchParams: { type: 'regular' | 'request'; date: string; week: string; time: string }
}

async function fetchGymProgram(gymId: string, programId: string, week?: string) {
  const result = await getGymProgram(gymId, programId, week)
  if (!result.success) return undefined
  return result.data
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { gymId, programId } = params
  const gymProgram = await fetchGymProgram(gymId, programId)

  if (!gymProgram) {
    notFound()
  }

  // 親メタデータにアクセスして拡張する（置換しない）ことができます
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: ` MeetRun${gymProgram.gym.name} | ${gymProgram.program.title}`,
    description: `${gymProgram.program.description}`,
    openGraph: {
      images: [`${gymProgram.program.imageUrl}`, ...previousImages],
    },
  }
}

const InfoMap = dynamic(() => import('@/components/map/single/info-map'), {
  ssr: false,
})

export default async function GymProgramPage({ params, searchParams }: Props) {
  const { gymId, programId } = params
  const { type, date, week, time } = searchParams
  const gymProgram = await fetchGymProgram(gymId, programId, week)

  if (!gymProgram) {
    notFound()
  }

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <ProgramPageContent
          coverImage={gymProgram.program.imageUrl}
          title={gymProgram.program.title}
          headline={
            type === 'regular'
              ? `${date.replace(/-/g, '/')} (${WEEKDAY[Number(week) as keyof typeof WEEKDAY]}) ${time}~`
              : type === 'request'
              ? 'リクエスト受付中！'
              : ''
          }
          description={gymProgram.program.description}
          bottomContents={
            type === 'regular' ? <EntryProgramButton /> : type === 'request' ? <RequestProgramButton /> : null
          }
        />
      }
    >
      <section>
        <Heading tag="h2" text="メッセージ" subText="Message" />
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center">
          <div className="w-[120px] flex flex-col items-center gap-y-1">
            <Avatar
              src={gymProgram.program.creator.avatarUrl || '/image/common/default-user.png'}
              alt={gymProgram.program.creator.name!}
              size="2xl"
            />
            <p className="text-sm text-slate-500 font-bold">{gymProgram.program.creator.name}</p>
          </div>
          <div className="flex-1">
            <p className="whitespace-pre-wrap">{gymProgram.program.message}</p>
          </div>
        </div>
      </section>

      <section>
        <Heading tag="h2" text="プログラム詳細" subText="Program Detail" />
        <div className="space-y-4">
          {/* 日程 */}
          <HeadingRowWithUnderline
            title="日程"
            content={
              type === 'regular'
                ? `${date.replace(/-/g, '/')} (${
                    WEEKDAY[Number(week) as keyof typeof WEEKDAY]
                  } ${time}~ *開始時間は相談可能です`
                : type === 'request'
                ? `リクエスト受付中\n*日程はプログラム主催者とチャットで決めていただきます`
                : 'ここに日程が入ります'
            }
          />
          {/* 費用 */}
          <HeadingRowWithUnderline title="費用" content={gymProgram.program.programFee} />
          {gymProgram.program.notes &&
            gymProgram.program.notes.map((note) => (
              <HeadingRowWithUnderline key={note.id} title={note.title} content={note.content} />
            ))}
          {/* ジム情報 */}
          <HeadingRowWithUnderline
            title="ジム情報"
            content={`MeetRun${gymProgram.gym.name} | ${convertPrefectureCodeToName(
              gymProgram.gym.prefectureCode
            )} ${convertCityCodeToName(gymProgram.gym.cityCode)}`}
            href={`/gyms/${gymProgram.gymId}`}
          />
          {/* MAP */}
          <InfoMap lat={Number(gymProgram.gym.lat)} lng={Number(gymProgram.gym.lng)} />
        </div>
      </section>
    </PageContainer>
  )
}
