import dynamic from 'next/dynamic'

import { GymIndexCard } from '@/components/card'
import { Heading, LoadingDot } from '@/components/common'
import { GridContainer } from '@/components/container'
import { ContentIndexResponse } from '@/types'

async function fetchContents(programId: string): Promise<ContentIndexResponse[] | null> {
  const res = await fetch(`${process.env.API_URL}/contents?programId=${programId}`, {
    cache: 'no-store',
  })
  return res.ok ? await res.json() : null
}

const InfoMap = dynamic(() => import('@/components/map/single/info-map').then((mod) => mod), {
  loading: () => <LoadingDot />,
  ssr: false,
})

async function ProgramGymSection({ programId }: { programId: string }) {
  const contents = await fetchContents(programId)
  const gyms = contents?.map((content) => content.gym)

  return (
    <section className="relative h-fit w-full z-10 bg-stone-50 m-container py-8">
      <Heading tag="h2" text="提供ジム" subText="Check our Gym" />
      {gyms && gyms.length > 0 ? (
        <GridContainer minmax={240} gap={4}>
          {gyms.map((gym) => (
            <GymIndexCard
              key={gym.id}
              href={`/contents/${gym.id}${programId}`}
              src={gym.imageUrl}
              name={gym.name}
              location={gym.location}
              prefectureCode={gym.prefectureCode}
              stationCode={gym.stations[0].stationCode}
            />
          ))}
        </GridContainer>
      ) : (
        <p className="text-center">ジム情報がありません</p>
      )}
    </section>
  )
}

export default ProgramGymSection
