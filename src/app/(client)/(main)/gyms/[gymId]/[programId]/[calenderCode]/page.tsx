import type { Metadata, ResolvingMetadata } from 'next'
import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'

import { getEvent } from '@/actions'
import { Heading } from '@/components/common'
import { PageContainer } from '@/components/container'
import { Avatar } from '@/components/image'
import { HeadingRowWithUnderline } from '@/components/row'
import { MainTopContent } from '@/components/template'
import { Button } from '@/components/ui/button'
import { convertCityCodeToName, convertPrefectureCodeToName, convertUTCtoJST } from '@/utils'

interface Props {
  params: { gymId: string; programId: string; eventId: string }
}

async function fetchEvent(gymId: string, programId: string, calenderCode: string) {
  const result = await getEvent(gymId, programId, calenderCode)
  if (!result.success) return undefined
  return result.data
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { gymId, programId, eventId } = params
  const event = await fetchEvent(gymId, programId, eventId)

  if (!event) {
    notFound()
  }

  // 親メタデータにアクセスして拡張する（置換しない）ことができます
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: ` MeetRun${event.gymProgram.gym.name} | ${event.gymProgram.program.title}`,
    description: `${event.gymProgram.program.description}`,
    openGraph: {
      images: [`${event.gymProgram.program.imageUrl}`, ...previousImages],
    },
  }
}

const InfoMap = dynamic(() => import('@/components/map/single/info-map'), {
  ssr: false,
})

export default async function GymEventPage({ params }: Props) {
  const { gymId, programId, eventId } = params
  const event = await fetchEvent(gymId, programId, eventId)

  if (!event) {
    notFound()
  }

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <MainTopContent
          coverImage={event.gymProgram.program.imageUrl}
          title={event.gymProgram.program.title}
          headContents={
            <div className="flex flex-col items-center gap-y-1 text-white font-bold">
              <p className="text-sm">開催日</p>
              <div className="h-[1px] bg-white w-full" />
              <p>{convertUTCtoJST(event.startAt!)}</p>
            </div>
          }
          bottomContents={
            <Button size={'sm'} variant={'transparent'}>
              エントリー
            </Button>
          }
        />
      }
    >
      <section>
        <Heading tag="h2" text="メッセージ" subText="Message" />
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center">
          <div className="w-[120px] flex flex-col items-center gap-y-1">
            <Avatar
              src={event.gymProgram.program.creator.avatarUrl || '/image/common/default-user.png'}
              alt={event.gymProgram.program.creator.name || '開催者の画像'}
              size="2xl"
            />
            <p className="text-sm text-slate-500 font-bold">{event.gymProgram.program.creator.name}</p>
          </div>
          <div className="flex-1">
            <p className="whitespace-pre-wrap">{event.gymProgram.program.message}</p>
          </div>
        </div>
      </section>

      <section>
        <Heading tag="h2" text="プログラム詳細" subText="Program Detail" />
        <div className="space-y-4">
          {/* プログラム詳細 */}
          {event.gymProgram.program.notes &&
            event.gymProgram.program.notes.map((note) => (
              <HeadingRowWithUnderline key={note.id} title={note.title} content={note.content} />
            ))}
          {/* ジム情報 */}
          <HeadingRowWithUnderline
            title="ジム情報"
            content={`MeetRun${event.gymProgram.gym.name} | ${convertPrefectureCodeToName(
              event.gymProgram.gym.prefectureCode
            )} ${convertCityCodeToName(event.gymProgram.gym.cityCode)}`}
            href={`/gyms/${event.gymId}`}
          />
          {/* MAP */}
          <InfoMap lat={Number(event.gymProgram.gym.lat)} lng={Number(event.gymProgram.gym.lng)} />
        </div>
      </section>
    </PageContainer>
  )
}
