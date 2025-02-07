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

async function ContentInfoSection({ programId }: { programId: string }) {
  const program = await fetchProgram(programId)

  if (!program) {
    return null
  }

  return (
    <section className="relative h-fit w-full z-10 bg-stone-50 m-container pt-8 pb-4">
      <Heading tag="h2" text="プログラムについて" subText="About Program" />
      <p className="text-sm whitespace-pre-wrap">{program.description}</p>

      {/* プログラムの特徴 */}
      {program.notes.length > 0 && (
        <div className="mt-4 sm:mt-8">
          <GridContainer minmax={480} gap={4}>
            {program.notes.map((recommend) => (
              <RecommendCard
                key={recommend.id}
                imageUrl={recommend.imageUrl}
                title={recommend.title}
                body={recommend.body}
              />
            ))}
          </GridContainer>
        </div>
      )}
    </section>
  )
}

export default ContentInfoSection
