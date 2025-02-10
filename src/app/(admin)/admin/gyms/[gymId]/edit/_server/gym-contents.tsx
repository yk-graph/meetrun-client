import Link from 'next/link'

import { ProgramContentRow } from '@/components/row'
import { Button } from '@/components/ui/button'
import { ContentIndexResponse } from '@/types'

async function fetchContents(gymId: string): Promise<ContentIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/contents?gymId=${gymId}`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function GymContents({ gymId }: { gymId: string }) {
  const contents = await fetchContents(gymId)

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg">連携済みのプログラム</h2>
        <Button size={'xs'}>
          <Link href={`/admin/gyms/${gymId}/contents`}>プログラム連携設定</Link>
        </Button>
      </div>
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

export default GymContents
