import { GymIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer } from '@/components/container'
import { GymIndexResponse } from '@/types'
import { generateGymIndexQuery } from '@/utils'

async function fetchGyms(searchParams: { lat: string; lng: string; take: string }): Promise<GymIndexResponse[]> {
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
  const fetchData = await fetchGyms({ lat, lng, take: '6' }) // 取得するときにtakeを指定して取得したいジムの件数を指定する
  const gyms = fetchData.filter((gym) => gym.id !== gymId)

  return (
    <section className="relative h-fit w-full z-10 bg-stone-50 m-container pt-4 pb-8">
      <Heading tag="h2" text="近隣のジム" subText="Near Area Gyms" />
      {!!gyms.length ? (
        <GridContainer minmax={160} gap={4}>
          {gyms.map((gym) => (
            <GymIndexCard key={gym.id} href={`/gyms/${gym.id}`} src={gym.imageUrl} title={gym.name} />
          ))}
        </GridContainer>
      ) : (
        <p className="text-sm">Coming Soon ... !</p>
      )}
    </section>
  )
}

export default NearAreaGymsSection
