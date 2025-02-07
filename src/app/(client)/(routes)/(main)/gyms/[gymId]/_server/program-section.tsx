import { ContentIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer } from '@/components/container'
import { ContentIndexResponse } from '@/types'

async function fetchContents(gymId: string): Promise<ContentIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/contents?gymId=${gymId}`, {
    next: { revalidate: 60 },
  })

  return await res.json()
}

async function ProgramSection({ gymId }: { gymId: string }) {
  const contents = await fetchContents(gymId)

  return (
    <section className="relative h-fit w-full z-10 bg-stone-50 m-container py-4">
      <Heading tag="h2" text="プログラム一覧" subText="MeetRun Programs" />
      {!!contents.length ? (
        <GridContainer minmax={320} gap={4}>
          {contents.map((content) => (
            <ContentIndexCard key={content.id} content={content} />
          ))}
        </GridContainer>
      ) : (
        <p className="text-sm text-stone-500">Coming soon ... !</p>
      )}
    </section>
  )
}

export default ProgramSection
