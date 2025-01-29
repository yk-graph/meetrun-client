import { GymIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer } from '@/components/container'
import { GymIndexResponse } from '@/types'
import { generateGymIndexQuery } from '@/utils'

async function fetchGyms(searchParams: { lat: string; lng: string }): Promise<GymIndexResponse[]> {
  const query = generateGymIndexQuery(searchParams)

  const res = await fetch(`${process.env.API_URL}/gyms?${query}`, {
    cache: 'no-store',
  })

  return await res.json()
}

interface Props {
  lat: string
  lng: string
  gymId: string
}

async function NearAreaGymsSection({ lat, lng, gymId }: Props) {
  const fetchData = await fetchGyms({ lat, lng })
  const gyms = fetchData.filter((gym) => gym.id !== gymId)

  return (
    <section>
      <Heading tag="h2" text="近隣のジム" subText="Near Area Gyms" />
      {!!gyms.length ? (
        <GridContainer minmax={160} gap={4}>
          {gyms.map((gym) => (
            <GymIndexCard key={gym.id} href={`/gyms/${gym.id}`} src={gym.imageUrl} title={gym.name} />
          ))}
        </GridContainer>
      ) : (
        <p className="text-sm text-slate-500">近隣のジムが見つかりませんでした。</p>
      )}
    </section>
  )
}

export default NearAreaGymsSection
