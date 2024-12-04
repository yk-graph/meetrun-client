import { User } from '@prisma/client'
import type { Metadata, ResolvingMetadata } from 'next'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import {
  getEventsByGymId,
  getGymById,
  getNearbyGyms,
  getRegularGymProgramsByGymId,
  getRequestGymProgramsByGymId,
} from '@/actions'
import { GymIndexCard, ProgramIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { Avatar } from '@/components/image'
import { HeadingRowWithUnderline } from '@/components/row'
import { MainPageContent } from '@/components/template'
import { PROGRAM_CATEGORY, WEEKDAY } from '@/constants'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

interface Props {
  params: { gymId: string }
}

async function fetchGym(gymId: string) {
  const result = await getGymById(gymId)

  if (!result.success) return undefined

  return result.data
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { gymId } = params
  const gym = await fetchGym(gymId)

  if (!gym) {
    notFound()
  }

  // 親メタデータにアクセスして拡張する（置換しない）ことができます
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: gym.name,
    openGraph: {
      images: [`/image/gym/${gym.coverImage}`, ...previousImages],
    },
  }
}

const InfoMap = dynamic(() => import('@/components/map/single/info-map'), {
  ssr: false,
})

export default async function GymPage({ params }: Props) {
  let entryUsers: User[] = [] // 過去にこのジムのプログラムに参加したユーザー

  const { gymId } = params
  const gym = await fetchGym(gymId)

  if (!gym) {
    notFound()
  }

  const regularGymPrograms = await getRegularGymProgramsByGymId(gymId)
  const requestGymPrograms = await getRequestGymProgramsByGymId(gymId)
  const events = await getEventsByGymId(gymId)
  const nearGyms = await getNearbyGyms(Number(gym.lat), Number(gym.lng), gymId)

  // イベントにエントリーしたユーザーを取得
  if (events.success) {
    entryUsers = events.data.flatMap(({ entries }) =>
      entries.filter((entry) => entry.entryStatus === 'ENTRY').map((entry) => entry.user)
    )
  }

  return (
    <PageContainer
      containerSize="md"
      topContent={
        <MainPageContent
          coverImage={`/image/gym/${gym.coverImage}`}
          title={`MeetRun${gym.name}`}
          tagline={gym.tagline}
          addProgram
          gymId={gymId}
        />
      }
    >
      <section>
        <Heading tag="h2" text="プログラム一覧" subText="MeetRun Programs" />
        <div className="flex flex-col gap-y-4 sm:gap-y-12">
          {/* スポットプログラム | レコードが存在すれば表示する */}
          {events.success && (
            <div>
              <Heading
                tag="h3"
                text="開催されるプログラム"
                description={
                  <p className="text-sm text-slate-500">
                    日程が確定しているプログラムです。エントリーをお待ちしています！
                  </p>
                }
              />
              <GridContainer minmax={320} gap={8}>
                {events.success &&
                  events.data.map((event) => (
                    <ProgramIndexCard
                      key={event.id}
                      imageUrl={event.gymProgram.program.imageUrl}
                      imageAlt={event.gymProgram.program.title}
                      tags={[PROGRAM_CATEGORY[event.gymProgram.program.category], event.gymProgram.program.programFee]}
                      title={event.gymProgram.program.title}
                      description={event.gymProgram.program.description}
                      href={`/gyms/${event.gymId}/${event.programId}`}
                      date={event.startAt}
                    />
                  ))}
              </GridContainer>
            </div>
          )}

          {/* リクエストプログラム | レコードが存在すれば表示する */}
          {requestGymPrograms.success && (
            <div>
              <Heading
                tag="h3"
                text="日程のリクエストを受付中"
                description={
                  <p className="text-sm text-slate-500">
                    参加できる日程をリクエストすることができます。
                    <br />
                    プログラム提供者とチャットで日程を調整してスケジュールを確定させます。
                  </p>
                }
              />
            </div>
          )}

          {/* 定期開催プログラム */}
          <div>
            <Heading
              tag="h3"
              text="定期開催中のプログラム"
              description={
                <p className="text-sm text-slate-500">
                  表示されている曜日で開催します。詳細ページから希望の曜日を選択してエントリーしてください！
                </p>
              }
            />
            <GridContainer minmax={320} gap={8}>
              {regularGymPrograms.success &&
                regularGymPrograms.data.map((gymProgram) => (
                  <ProgramIndexCard
                    key={gymProgram.programId}
                    imageUrl={gymProgram.program.imageUrl}
                    imageAlt={gymProgram.program.title}
                    tags={[
                      `開催:${gymProgram.program.schedules.map(
                        (schedule) => WEEKDAY[schedule.weekday as keyof typeof WEEKDAY] as string
                      )}`,
                      PROGRAM_CATEGORY[gymProgram.program.category],
                      gymProgram.program.programFee,
                    ]}
                    title={gymProgram.program.title}
                    description={gymProgram.program.description}
                    href={`/gyms/${gymProgram.gymId}/${gymProgram.programId}`}
                  />
                ))}
            </GridContainer>
          </div>
        </div>
      </section>

      <section>
        <Heading tag="h2" text={`MeetRun${gym.name}について`} subText="About Gym" />
        <div className="space-y-4">
          {/* ジム所在地 */}
          <HeadingRowWithUnderline
            title="ジム所在地"
            content={`${convertPrefectureCodeToName(gym.prefectureCode)} ${convertCityCodeToName(gym.cityCode)}`}
          />
          {/* アクセス */}
          <HeadingRowWithUnderline title="アクセス" content={gym.access} />
          {/* MAP */}
          <InfoMap lat={Number(gym.lat)} lng={Number(gym.lng)} />
        </div>
      </section>

      <section>
        <Heading
          tag="h2"
          text={`MeetRun${gym.name}の運営スタッフ`}
          subText="Gym Staffs"
          description="ジムの運営を手伝ってくれるスタッフを募集中！詳しくは公式アカウントLINEからお問合せください！"
        />
        {!!gym.gymStaffs ? (
          <GridContainer minmax={120} gap={8}>
            {gym.gymStaffs.map(({ user }) => (
              <Link key={user.id} href={`/users/${user.id}`} className="flex flex-col gap-y-2 items-center">
                <Avatar src={user.avatarUrl || '/image/common/default-user.png'} alt={user.name!} size="2xl" />
                <p className="text-sm text-slate-500 font-bold">{user.name}</p>
              </Link>
            ))}
          </GridContainer>
        ) : (
          'スタッフがいません'
        )}
      </section>

      {events.success && !!entryUsers.length && (
        <section>
          <Heading tag="h2" text="プログラムに参加したユーザー" subText="Membership" />
          <GridContainer minmax={120} gap={8}>
            {entryUsers.map((user) => (
              <Link key={user.id} href={`/users/${user.id}`} className="flex flex-col gap-y-2 items-center">
                <Avatar src={user.avatarUrl || '/image/common/default-user.png'} alt={user.name!} size="2xl" />
                <p className="text-sm text-slate-500 font-bold">{user.name}</p>
              </Link>
            ))}
          </GridContainer>
        </section>
      )}

      <section>
        <Heading tag="h2" text="近くのジム" subText="Another Gyms" />
        <GridContainer minmax={160} gap={8}>
          {nearGyms.success &&
            nearGyms.data.map((nearGym) => (
              <GymIndexCard
                key={nearGym.id}
                href={`/gyms/${nearGym.id}`}
                src={`/image/gym/${nearGym.coverImage}`}
                heading={nearGym.name}
              />
            ))}
        </GridContainer>
      </section>
    </PageContainer>
  )
}
