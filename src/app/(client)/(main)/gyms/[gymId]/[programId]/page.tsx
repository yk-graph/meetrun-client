import type { Metadata, ResolvingMetadata } from 'next'
import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'

import { format } from 'date-fns'
import { ja } from 'date-fns/locale'

import { getEvents, getGymProgram } from '@/actions'
import { Heading } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { Avatar } from '@/components/image'
import { HeadingRowWithUnderline } from '@/components/row'
import { ProgramPageTopContent } from '@/components/template'
import { WEEKDAY } from '@/constants'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'
import { Button } from '@/components/ui/button'

interface Props {
  params: { gymId: string; programId: string }
}

async function fetchGymProgram(gymId: string, programId: string) {
  const result = await getGymProgram(gymId, programId)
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

export default async function GymProgramPage({ params }: Props) {
  const { gymId, programId } = params
  const gymProgram = await fetchGymProgram(gymId, programId)
  const events = await getEvents(gymId, programId).then((res) => (res.success && res.data) || null)

  const now = new Date()

  if (!gymProgram) {
    notFound()
  }

  // 定期開催のプログラムのイベントは受付医開始日時が現在時刻より後のもの、かつ2週間以内のものを表示
  const displayRegularEvent =
    gymProgram.program.type === 'REGULAR' &&
    events &&
    events.filter(
      (event) => event.limitAt! > now && event.limitAt! < new Date(now.getTime() + 1000 * 60 * 60 * 24 * 14)
    )

  const scheduleText =
    gymProgram.program.type === 'REGULAR' && gymProgram.program.schedule
      ? `毎週 ${gymProgram.program.schedule.weekdays
          .map((week) => WEEKDAY[week as keyof typeof WEEKDAY])
          .join(',')} 曜日開催`
      : 'リクエスト受付中'

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <ProgramPageTopContent
          coverImage={gymProgram.program.imageUrl}
          title={gymProgram.program.title}
          headline={scheduleText}
          description={gymProgram.program.description}
        />
      }
    >
      {/* <GymProgramSectionContent
        type={type}
        date={date}
        week={week}
        time={time}
        creator={gymProgram.program.creator}
        gym={gymProgram.gym}
        program={gymProgram.program}
        notes={gymProgram.program.notes}
      /> */}
      <section>
        <Heading
          tag="h2"
          text="スケジュール"
          subText="Schedule"
          description={<p className="text-sm text-slate-500">参加したい日程を選択してください</p>}
        />

        {displayRegularEvent && (
          <GridContainer minmax={120} gap={4}>
            {displayRegularEvent.map((event) => (
              <Button key={event.id} className="h-fit p-2">
                {format(event.startAt!, 'MM/dd (E)', { locale: ja })}
                <br />
                {format(event.startAt!, 'HH:mm', { locale: ja })}
                <br />
                {event.eventFee}
              </Button>
            ))}
          </GridContainer>
        )}
      </section>

      <section>
        <Heading tag="h2" text="メッセージ" subText="Message" />
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center">
          <div className="w-[120px] flex flex-col items-center gap-y-1">
            <Avatar
              src={gymProgram.program.creator.avatarUrl || '/image/common/default-user.png'}
              alt={gymProgram.program.creator.name || '開催者の画像'}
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
          <HeadingRowWithUnderline title="日程" content={scheduleText} />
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
            href={`/gyms/${gymProgram.gym.id}`}
          />
          {/* MAP */}
          <InfoMap lat={Number(gymProgram.gym.lat)} lng={Number(gymProgram.gym.lng)} />
        </div>
      </section>
    </PageContainer>
  )
}
