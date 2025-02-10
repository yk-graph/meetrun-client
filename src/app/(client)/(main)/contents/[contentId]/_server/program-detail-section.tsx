import { RecommendCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer } from '@/components/container'
import { type ProgramResponse } from '@/types'

async function fetchProgram(programId: string): Promise<ProgramResponse | null> {
  const res = await fetch(`${process.env.API_URL}/programs/${programId}`, {
    cache: 'no-store',
  })
  return res.ok ? await res.json() : null
}

async function ProgramDetailSection({ programId }: { programId: string }) {
  const program = await fetchProgram(programId)

  if (!program) {
    return null
  }

  return program.notes.length > 0 ? (
    <>
      {/* プログラムの特徴 */}
      <section className="relative h-fit w-full z-10 bg-stone-50 m-container pt-8 pb-4">
        <Heading tag="h2" text="おすすめポイント" subText="Recommend" />
        <GridContainer minmax={480} gap={4}>
          {program.notes.map((note, index) => (
            <RecommendCard
              key={note.id}
              imageUrl={note.imageUrl}
              title={note.title}
              body={note.body}
              isLast={index === program.notes.length - 1}
            />
          ))}
        </GridContainer>
      </section>

      {/* プログラムについて */}
      <section className="relative h-fit w-full z-10 bg-stone-50 m-container py-4">
        <Heading tag="h2" text="プログラムについて" subText="About Program" />
        <p className="text-sm whitespace-pre-wrap">{program.description}</p>
      </section>
    </>
  ) : (
    <section className="relative h-fit w-full z-10 bg-stone-50 m-container pt-8 pb-4">
      <Heading tag="h2" text="プログラムについて" subText="About Program" />
      <p className="text-sm whitespace-pre-wrap">{program.description}</p>
    </section>
  )
}

export default ProgramDetailSection
