import { User } from '@prisma/client'
import type { Metadata, ResolvingMetadata } from 'next'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getEventsByGymId, getGymById, getNearbyGyms, getGymProgramsByGymId } from '@/actions'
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
    title: `MeetRun${gym.name}`,
    description: `${gym.tagline} | ${gym.access}`,
    openGraph: {
      images: [`/image/gym/${gym.coverImage}`, ...previousImages],
    },
  }
}

const InfoMap = dynamic(() => import('@/components/map/single/info-map'), {
  ssr: false,
})

export default async function GymPage({ params }: Props) {
  const { gymId } = params
  const gym = await fetchGym(gymId)

  if (!gym) {
    notFound()
  }

  const gymPrograms = await getGymProgramsByGymId(gymId)
  const events = await getEventsByGymId(gymId)
  const nearGyms = await getNearbyGyms(Number(gym.lat), Number(gym.lng), gymId)

  const regularGymPrograms = gymPrograms.success
    ? gymPrograms.data.filter(({ program }) => program.type === 'REGULAR' && program.isPublished)
    : null

  const requestGymPrograms = gymPrograms.success
    ? gymPrograms.data.filter(({ program }) => program.type === 'REQUEST' && program.isPublished)
    : null

  const spotGymPrograms = events.success
    ? events.data.filter(({ gymProgram: { program } }) => program.type === 'SPOT' && program.isPublished)
    : null

  const entryUsers = events.success
    ? events.data.flatMap(({ entries }) =>
        entries.filter((entry) => entry.entryStatus === 'ENTRY').map((entry) => entry.user)
      )
    : null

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
          {/* スポットプログラム | event.isFixed: true, program.type: SPOT, program.isPublished: true */}
          {spotGymPrograms && (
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
                {spotGymPrograms.map((event) => (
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

          {/* リクエストプログラム | program.type: REQUEST, program.isPublished: true  */}
          {requestGymPrograms && (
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

          {/* 定期開催プログラム | program.type: REGULAR, program.isPublished: true  */}
          {regularGymPrograms && (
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
                {regularGymPrograms.map((gymProgram) => (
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
          )}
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

      {entryUsers && (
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
