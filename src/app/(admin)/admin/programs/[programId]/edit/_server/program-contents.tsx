import Link from 'next/link'

import { GymContentRow } from '@/components/row'
import { Button } from '@/components/ui/button'
import { ContentIndexResponse } from '@/types'

async function fetchContents(programId: string): Promise<ContentIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/contents?programId=${programId}`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function ProgramContents({ programId }: { programId: string }) {
  const contents = await fetchContents(programId)

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg">連携済みのジム</h2>
        <Button size={'xs'}>
          <Link href={`/admin/programs/${programId}/contents`}>ジム連携設定</Link>
        </Button>
      </div>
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

export default ProgramContents
