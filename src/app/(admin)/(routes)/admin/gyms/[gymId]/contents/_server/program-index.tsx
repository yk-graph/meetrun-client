import { AdminH2Heading } from '@/components/common'
import { ProgramContentRow } from '@/components/row'
import { ProgramIndexResponse } from '@/types'

async function fetchPrograms(): Promise<ProgramIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/programs`, {
    cache: 'no-store',
  })

  return await res.json()
}

interface Props {
  gymId: string
}

async function ProgramIndex({ gymId }: Props) {
  const programs = await fetchPrograms()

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
