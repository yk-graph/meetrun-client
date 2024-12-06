import type { Metadata, ResolvingMetadata } from 'next'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getEventsByGymId, getGymById, getNearbyGyms } from '@/actions'
import { getPublishGymPrograms } from '@/actions/gym-programs/get-gym-programs'
import { GymIndexCard, ProgramIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { Avatar } from '@/components/image'
import { HeadingRowWithUnderline } from '@/components/row'
import { MainPageContent } from '@/components/template'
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

  const programs = await getPublishGymPrograms(gymId)
  const events = await getEventsByGymId(gymId)
  const nearGyms = await getNearbyGyms(Number(gym.lat), Number(gym.lng), gymId)

  const entryUsers =
    events.success && !events.data.length
      ? events.data.flatMap(({ entries }) =>
          entries.filter((entry) => entry.entryStatus === 'ENTRY').map((entry) => entry.user)
        )
      : null

  console.log('entryUsers', entryUsers)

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
        <GridContainer minmax={360} gap={8}>
          {programs.success && programs.data.map((program) => <ProgramIndexCard key={program.id} program={program} />)}
        </GridContainer>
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
