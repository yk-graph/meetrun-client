import { ProgramForm, UpdateProgramProvider } from '@/components/form'
import { type ProgramResponse } from '@/types'

async function fetchProgram(programId: string): Promise<ProgramResponse | null> {
  const res = await fetch(`${process.env.API_URL}/programs/${programId}`, {
    cache: 'no-store',
  })
  return res.ok ? await res.json() : null
}

async function UpdateProgramSection({ programId }: { programId: string }) {
  const program = await fetchProgram(programId)

  if (!program) {
    return null
  }

  return (
    <section className="space-y-4">
      <h1 className="text-lg">プログラム情報の更新</h1>
      <UpdateProgramProvider program={program}>
        <ProgramForm type="update" />
      </UpdateProgramProvider>
    </section>
  )
}

export default UpdateProgramSection
