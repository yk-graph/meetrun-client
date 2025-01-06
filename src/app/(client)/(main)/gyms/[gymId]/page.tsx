import type { Metadata, ResolvingMetadata } from 'next'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getAllGymIds, getEventsByGymId, getGymById, getGymProgramsByGymId, getNearbyGyms } from '@/actions'
import { GymIndexCard, ProgramIndexCard } from '@/components/card'
import { Heading, LoadingDot } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { Avatar } from '@/components/image'
import { HeadingRowWithUnderline } from '@/components/row'
import { MainTopContent } from '@/components/template'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

interface Props {
  params: { gymId: string }
}

async function fetchGym(gymId: string) {
  const result = await getGymById(gymId)
  if (!result.success) return undefined
  return result.data
}

const InfoMap = dynamic(() => import('@/components/map/single/info-map').then((mod) => mod), {
  loading: () => <LoadingDot />,
  ssr: false,
})

// SSGとして生成するパラメータを返す関数
export async function generateStaticParams(): Promise<{ gymId: string }[]> {
  const gymIds = await getAllGymIds()

  if (!gymIds) return []
  return gymIds.map(({ id }) => ({ gymId: id }))
}

// metadataを生成する関数
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { gymId } = params
  const gym = await fetchGym(gymId)

  if (!gym) notFound()

  // 親メタデータにアクセスして拡張する（置換しない）ことができます
  const previousImages = (await parent).openGraph?.images || []

  return {
    title: `MeetRun${gym.name} | ${gym.location}のアウトドアフィットネスジム`,
    description: `${gym.location}のアウトドアフィットネスジムです。運動したい方、ダイエットしたい方、身体を動かしたい方、お待ちしています！`,
    openGraph: {
      images: [`/image/gym/${gym.coverImage}`, ...previousImages],
    },
  }
}

export default async function GymPage({ params }: Props) {
  const { gymId } = params
  const gym = await fetchGym(gymId)

  if (!gym) notFound()

  const gymPrograms = await getGymProgramsByGymId(gymId).then((res) => (res.success && res.data) || null)
  const events = await getEventsByGymId(gymId).then((res) => (res.success && res.data) || null)
  const nearGyms = await getNearbyGyms(Number(gym.lat), Number(gym.lng), gymId).then(
    (res) => (res.success && res.data) || null,
  )

  const entryUsers =
    events &&
    events.flatMap(({ entries }) => entries.filter((entry) => entry.entryStatus === 'ENTRY').map((entry) => entry.user))

  return (
    <PageContainer
      containerSize="md"
      topContent={
        <MainTopContent
          coverImage={gym.coverImage}
          title={`MeetRun${gym.name}`}
          tagline={gym.tagline}
          addProgram
          gymId={gymId}
        />
      }
    >
      <section>
        <Heading tag="h2" text="プログラム一覧" subText="MeetRun Programs" />
        <div className="flex flex-col gap-y-8">
          {gymPrograms && (
            <GridContainer minmax={360} gap={4}>
              {gymPrograms.map((gymProgram) => (
                <ProgramIndexCard
                  key={gymProgram.programId}
                  program={gymProgram.program}
                  href={`/gyms/${gymProgram.gymId}/${gymProgram.programId}`}
                />
              ))}
            </GridContainer>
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
          <HeadingRowWithUnderline title="アクセス" content={`${gym.location}\n${gym.access}`} />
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
        {!!gym.staffs ? (
          <GridContainer minmax={120} gap={8}>
            {gym.staffs.map(({ user }) => (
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
        <GridContainer minmax={160} gap={4}>
          {nearGyms &&
            nearGyms.map((nearGym) => (
              <GymIndexCard
                key={nearGym.id}
                href={`/gyms/${nearGym.id}`}
                src={nearGym.coverImage}
                heading={nearGym.name}
              />
            ))}
        </GridContainer>
      </section>
    </PageContainer>
  )
}
