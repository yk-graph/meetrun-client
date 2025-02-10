import { AdminH2Heading } from '@/components/common'
import { GymContentRow } from '@/components/row'
import { ContentIndexResponse, GymIndexResponse } from '@/types'

async function fetchGyms(programId: string): Promise<GymIndexResponse[]> {
  const contentRes = await fetch(`${process.env.API_URL}/contents?programId=${programId}`, {
    cache: 'no-store',
  })
  const contents: ContentIndexResponse[] = await contentRes.json()
  const gymIds = contents.map((content) => content.gymId) // 連携済みのジムIDを取得

  const gymRes = await fetch(`${process.env.API_URL}/gyms/exclude?gymIds=${gymIds}`, {
    cache: 'no-store',
  })
  const gyms: GymIndexResponse[] = await gymRes.json()

  return gyms
}

async function GymIndex({ programId }: { programId: string }) {
  const gyms = await fetchGyms(programId)

  return (
    <section className="space-y-4">
      <AdminH2Heading title="ジム一覧" />
      {!!gyms.length ? (
        gyms.map((gym) => <GymContentRow key={gym.id} gym={gym} programId={programId} actionType="connect" />)
      ) : (
        <p className="text-sm text-stone-500">連携済みのジムはありません</p>
      )}
    </section>
  )
}

export default GymIndex
