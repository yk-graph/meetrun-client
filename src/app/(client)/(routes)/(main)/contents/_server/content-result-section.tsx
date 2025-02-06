import { ProgramIndexCard } from '@/components/card'
import { Heading, SmallHeading } from '@/components/common'
import { GridContainer } from '@/components/container'
import { ContentIndexResponse, ContentIndexSearchParams } from '@/types'
import { generateContentIndexQuery } from '@/utils'

async function fetchContents(searchParams: ContentIndexSearchParams): Promise<ContentIndexResponse[]> {
  const query = generateContentIndexQuery(searchParams)

  const res = await fetch(`${process.env.API_URL}/contents?${query}`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function ContentResultSection({ searchParams }: { searchParams: ContentIndexSearchParams }) {
  const { lineCode, stationCode, category } = searchParams

  const [contents, categoryContents] = await Promise.all([
    fetchContents(searchParams),
    fetchContents({ lineCode, stationCode }), // カテゴリーの指定を除いた検索結果
  ])

  return (
    <section className="space-y-4">
      <Heading tag="h2" text="プログラム検索結果" subText="MeetRun's Programs" />

      <div className="space-y-8">
        {contents.length > 0 ? (
          <GridContainer minmax={320} gap={4}>
            {contents.map((content) => (
              <ProgramIndexCard key={content.program.id} program={content.program} href={`/contents/${content.id}`} />
            ))}
          </GridContainer>
        ) : (
          <p className="text-sm text-stone-500">該当の条件にヒットしませんでした</p>
        )}

        {category && categoryContents.length > 0 && (
          <div className="space-y-4">
            <SmallHeading title="指定したカテゴリー以外のプログラム" fullWidth />
            <GridContainer minmax={320} gap={4}>
              {categoryContents.map((content) => (
                <ProgramIndexCard key={content.program.id} program={content.program} href={`/contents/${content.id}`} />
              ))}
            </GridContainer>
          </div>
        )}
      </div>
    </section>
  )
}

export default ContentResultSection
