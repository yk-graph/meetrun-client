import type { Metadata, ResolvingMetadata } from 'next'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getCurrentUser, getEventsByGymProgramId, getGymProgram } from '@/actions'
import { EntryEventCardButton } from '@/components/action'
import { Heading, LoadingDot } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { Avatar } from '@/components/image'
import { HeadingRowWithUnderline } from '@/components/row'
import { MainTopContent } from '@/components/template'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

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
    title: `MeetRun${gymProgram.gym.name} | ${gymProgram.program.title}`,
    description: `${gymProgram.gym.location}のアウトドアフィットネスジムです。${gymProgram.program.title} | 運動したい方、ダイエットしたい方、身体を動かしたい方、お待ちしています！`,
    openGraph: {
      images: [`${gymProgram.program.imageUrl}`, ...previousImages],
    },
  }
}

const InfoMap = dynamic(() => import('@/components/map/single/info-map').then((mod) => mod), {
  loading: () => <LoadingDot />,
  ssr: false,
})

export default async function GymProgramPage({ params }: Props) {
  const { gymId, programId } = params
  const gymProgram = await fetchGymProgram(gymId, programId)
  const events = await getEventsByGymProgramId(gymId, programId).then((res) => (res.success && res.data) || null)
  const currentUser = await getCurrentUser()

  const now = new Date()

  if (!gymProgram) {
    notFound()
  }

  // 受付医開始日時が現在時刻より後のもの、かつ30日以内のものを表示
  const schedules =
    events &&
    events.filter(
      (event) => event.limitAt! > now && event.limitAt! < new Date(now.getTime() + 1000 * 60 * 60 * 24 * 30),
    )

  return (
    <PageContainer
      containerSize="sm"
      topContent={
        <MainTopContent
          coverImage={gymProgram.program.imageUrl}
          title={gymProgram.program.title}
          tagline={gymProgram.program.description}
        />
      }
    >
      <section>
        <Heading
          tag="h2"
          text="スケジュール"
          subText="Schedule"
          description={<p className="text-sm text-slate-500">参加したい日程を選択してください</p>}
        />

        {schedules && (
          <GridContainer minmax={120} gap={4}>
            {schedules.map((event) => (
              <EntryEventCardButton
                key={event.id}
                userId={currentUser.data?.id}
                isLogin={currentUser.success}
                isEntry={event.entries.some((entry) => entry.userId === currentUser.data?.id)}
                event={event}
              />
            ))}
          </GridContainer>
        )}
      </section>

      <section>
        <Heading tag="h2" text="メッセージ" subText="Message" />
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center">
          <Link href={`/users/${gymProgram.program.creator.id}`}>
            <div className="w-[120px] flex flex-col items-center gap-y-1">
              <Avatar
                src={gymProgram.program.creator.avatarUrl || '/image/common/default-user.png'}
                alt={gymProgram.program.creator.name || '開催者の画像'}
                size="2xl"
              />
              <p className="text-sm text-slate-500 font-bold">{gymProgram.program.creator.name}</p>
            </div>
          </Link>
          <div className="flex-1">
            <p className="whitespace-pre-wrap">{gymProgram.program.message}</p>
          </div>
        </div>
      </section>

      <section>
        <Heading tag="h2" text="プログラム詳細" subText="Program Detail" />
        <div className="space-y-4">
          {/* プログラム詳細 */}
          {gymProgram.program.notes &&
            gymProgram.program.notes.map((note) => (
              <HeadingRowWithUnderline key={note.id} title={note.title} content={note.content} />
            ))}
          {/* ジム情報 */}
          <HeadingRowWithUnderline
            title="ジム情報"
            content={`MeetRun${gymProgram.gym.name} | ${convertPrefectureCodeToName(
              gymProgram.gym.prefectureCode,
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
