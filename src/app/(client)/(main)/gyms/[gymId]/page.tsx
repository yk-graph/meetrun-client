import type { Metadata, ResolvingMetadata } from 'next'
import { notFound } from 'next/navigation'

import { getGymById } from '@/actions/gyms/get-gyms'
import { ProgramIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { MainPageContent } from '@/components/template'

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

export default async function GymPage({ params }: Props) {
  const { gymId } = params

  const gym = await fetchGym(gymId)

  if (!gym) {
    notFound()
  }

  return (
    <PageContainer
      containersize="md"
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
        <Heading tag="h2" text="提供中のプログラム一覧" subText="MeetRun Programs" />
        <GridContainer minmax={320} gap={8}>
          <ProgramIndexCard
            imageUrl="/image/common/fitness-1.jpg"
            imageAlt="プログラム"
            tags={['定期開催', 'ランニング', '1回500円']}
            title="タイトル：平日の朝7時からランニング"
            description="説明：全てのジムで平日毎日開催しています！参加しやすいジムを探してエントリーをお待ちしています！"
            href="/programs/weekday-morning-running"
          />
          <ProgramIndexCard
            imageUrl="/image/common/fitness-2.jpg"
            imageAlt="プログラム"
            tags={['定期開催', 'ランニング', '1回500円']}
            title="タイトル：週末の朝9時からランニング"
            description="説明：全てのジムで平日毎日開催しています！参加しやすいジムを探してエントリーをお待ちしています！"
            href="/programs/weekday-morning-running"
          />
          <ProgramIndexCard
            imageUrl="/image/sample-post/1/image-2.jpg"
            imageAlt="プログラム"
            tags={['リクエスト受付中', 'ツアー', '1回1,000円']}
            title="タイトル：ランニング"
            description="説明：北千住おすすめスポット巡り"
            href="/programs/weekday-morning-running"
          />
          <ProgramIndexCard
            imageUrl="/image/common/fitness-1.jpg"
            imageAlt="プログラム"
            tags={['定期開催', 'ランニング', '1回500円']}
            title="タイトル：平日の朝7時からランニング"
            description="説明：全てのジムで平日毎日開催しています！参加しやすいジムを探してエントリーをお待ちしています！"
            href="/programs/weekday-morning-running"
          />
        </GridContainer>
      </section>
    </PageContainer>
  )
}
