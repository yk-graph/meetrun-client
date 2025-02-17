import { AdminH2Heading } from '@/components/common'
import { GymContentRow } from '@/components/row'
import { ContentIndexResponse } from '@/types'

async function fetchContents(programId: string): Promise<ContentIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/contents?programId=${programId}`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function CurrentProgramContents({ programId }: { programId: string }) {
  const contents = await fetchContents(programId)

  return (
    <section className="space-y-4">
      <AdminH2Heading title="連携済みのジム" />
      {!!contents.length ? (
        <div className="max-h-80 overflow-y-auto space-y-4">
          {contents.map((content) => (
            <GymContentRow key={content.id} gym={content.gym} programId={programId} actionType="disconnect" />
          ))}
        </div>
      ) : (
        <p className="text-sm text-stone-500">連携済みのジムはありません</p>
      )}
    </section>
  )
}

export default CurrentProgramContents
