import { AdminH2Heading } from '@/components/common'
import { ProgramContentRow } from '@/components/row'
import { ContentIndexResponse, ProgramIndexResponse } from '@/types'

async function fetchPrograms(gymId: string): Promise<ProgramIndexResponse[]> {
  const contentRes = await fetch(`${process.env.API_URL}/contents?gymId=${gymId}`, {
    cache: 'no-store',
  })
  const contents: ContentIndexResponse[] = await contentRes.json()
  const programIds = contents.map((content) => content.programId) // 連携済みのプログラムIDを取得

  const programRes = await fetch(`${process.env.API_URL}/programs/exclude?programIds=${programIds}`, {
    cache: 'no-store',
  })
  const programs: ProgramIndexResponse[] = await programRes.json()

  return programs
}

async function ProgramIndex({ gymId }: { gymId: string }) {
  const programs = await fetchPrograms(gymId)

  return (
    <section className="space-y-4">
      <AdminH2Heading title="プログラム一覧" />
      {!!programs.length ? (
        programs.map((program) => (
          <ProgramContentRow key={program.id} program={program} gymId={gymId} actionType="connect" />
        ))
      ) : (
        <p className="text-sm text-stone-500">連携済みのプログラムはありません</p>
      )}
    </section>
  )
}

export default ProgramIndex
