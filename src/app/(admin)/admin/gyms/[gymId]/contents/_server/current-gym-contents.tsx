import { AdminH2Heading } from '@/components/common'
import { ProgramContentRow } from '@/components/row'
import { ContentIndexResponse } from '@/types'

async function fetchContents(gymId: string): Promise<ContentIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/contents?gymId=${gymId}`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function CurrentGymContents({ gymId }: { gymId: string }) {
  const contents = await fetchContents(gymId)

  return (
    <section className="space-y-4">
      <AdminH2Heading title="連携済みのプログラム" />
      {!!contents.length ? (
        contents.map((content) => (
          <ProgramContentRow key={content.id} program={content.program} gymId={gymId} actionType="disconnect" />
        ))
      ) : (
        <p className="text-sm text-stone-500">連携済みのプログラムはありません</p>
      )}
    </section>
  )
}

export default CurrentGymContents
