import { Avatar, Heading } from '@/components/common'
import { type ProgramResponse } from '@/types'

async function fetchProgram(programId: string): Promise<ProgramResponse | null> {
  const res = await fetch(`${process.env.API_URL}/programs/${programId}`, {
    cache: 'no-store',
  })
  return res.ok ? await res.json() : null
}

async function CreatorDetailSection({ programId }: { programId: string }) {
  const program = await fetchProgram(programId)

  if (!program) {
    return null
  }

  return (
    <section className="relative h-fit w-full z-10 bg-stone-50 m-container pt-4 pb-8">
      <Heading tag="h2" text="プログラム提供者" subText="Program Creator" />
      <div className="flex flex-col items-center sm:flex-row gap-y-2 sm:gap-x-8">
        <Avatar src={program.creator.avatarUrl} alt={program.creator.name} size="3xl" />
        <div className="flex-1 space-y-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3>{program.creator.name}</h3>
            <p className="text-sm whitespace-pre-wrap">
              {program.creator.company} {program.creator.position}
            </p>
          </div>
          <p className="text-sm whitespace-pre-wrap">{program.message}</p>
        </div>
      </div>
    </section>
  )
}

export default CreatorDetailSection
