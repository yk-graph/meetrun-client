import { notFound } from 'next/navigation'

import { ProgramForm, UpdateProgramProvider } from '@/components/form'
import { type ProgramResponse } from '@/types'

async function fetchProgram(programId: string): Promise<ProgramResponse | null> {
  const res = await fetch(`${process.env.API_URL}/programs/${programId}`, {
    cache: 'no-store',
  })
  return res.ok ? await res.json() : null
}

export default async function AdminProgramUpdatePage({ params }: { params: { programId: string } }) {
  const program = await fetchProgram(params.programId)

  if (!program) {
    notFound()
  }

  return (
    <section className="space-y-4">
      <h1 className="text-lg font-bold text-slate-500">プログラム情報の更新</h1>
      <UpdateProgramProvider program={program}>
        <ProgramForm type="update" />
      </UpdateProgramProvider>
    </section>
  )
}
