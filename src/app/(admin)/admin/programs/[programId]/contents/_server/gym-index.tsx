import { AdminClearAllGymsButton, AdminSelectAllGymsButton } from '@/components/action'
import { AdminH2Heading } from '@/components/common'
import { Button } from '@/components/ui/button'
import { ContentIndexResponse, GymIndexResponse, GymIndexSearchParams } from '@/types'

import GymIndexContents from '../_components/gym-index-contents'
import { generateGymIndexQuery } from '@/utils'

interface Props {
  programId: string
  searchParams: GymIndexSearchParams
}

async function fetchGyms({ programId, searchParams }: Props): Promise<GymIndexResponse[]> {
  const contentRes = await fetch(`${process.env.API_URL}/contents?programId=${programId}`, {
    cache: 'no-store',
  })
  const contents: ContentIndexResponse[] = await contentRes.json()
  const gymIds = contents.map((content) => content.gymId) // 連携済みのジムIDを取得
  const query = generateGymIndexQuery(searchParams)

  const gymRes = await fetch(`${process.env.API_URL}/gyms/exclude?gymIds=${gymIds}&${query}`, {
    cache: 'no-store',
  })
  const gyms: GymIndexResponse[] = await gymRes.json()

  return gyms
}

async function GymIndex({ programId, searchParams }: Props) {
  const gyms = await fetchGyms({ programId, searchParams })
  const gymIds = gyms.map((gym) => gym.id)

  return (
    <section className="space-y-4">
      <AdminH2Heading
        title="ジム一覧"
        subContents={
          <div className="flex gap-x-4">
            <AdminSelectAllGymsButton gymIds={gymIds} />
            <AdminClearAllGymsButton />
            <Button size={'sm'}>一括連携</Button>
          </div>
        }
      />
      {!!gyms.length ? (
        <GymIndexContents gyms={gyms} programId={programId} />
      ) : (
        <p className="text-sm text-stone-500">連携済みのジムはありません</p>
      )}
    </section>
  )
}

export default GymIndex
