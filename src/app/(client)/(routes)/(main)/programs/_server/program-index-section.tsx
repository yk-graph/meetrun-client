import { Category } from '@prisma/client'

import { ProgramIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer } from '@/components/container'
import { SearchTermTemplate } from '@/components/template'
import { Badge } from '@/components/ui/badge'
import { PROGRAM_CATEGORY } from '@/constants'
import { ProgramIndexResponse, ProgramIndexSearchParams, UserResponse } from '@/types'
import { generateProgramIndexQuery } from '@/utils'

async function fetchCreatorName(creatorId: string): Promise<string | null> {
  const res = await fetch(`${process.env.API_URL}/users/${creatorId}`, {
    cache: 'no-store',
  })

  if (!res.ok) return null

  const data: UserResponse = await res.json()
  return data.name
}

async function fetchPrograms(searchParams: ProgramIndexSearchParams): Promise<ProgramIndexResponse[]> {
  const query = generateProgramIndexQuery(searchParams)

  const res = await fetch(`${process.env.API_URL}/programs?${query}`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function ProgramIndexSection({ searchParams }: { searchParams: ProgramIndexSearchParams }) {
  const { creatorId, categories, keyword } = searchParams

  const creatorName = creatorId ? await fetchCreatorName(creatorId) : null
  const programs = await fetchPrograms(searchParams)

  // カテゴリーが配列でない場合は配列に変換
  const catArray = categories && (Array.isArray(categories) ? categories : [categories])

  return (
    <section className="space-y-4">
      <>
        <Heading tag="h2" text="プログラム一覧" subText="MeetRun's Program" noMargin />
        {/* 絞り込み条件 */}
        <SearchTermTemplate>
          <>
            {creatorName && <Badge variant={'outline'}>提供者 : {creatorName}</Badge>}
            {catArray &&
              catArray.map((category) => (
                <Badge key={category} variant={'outline'}>
                  カテゴリー : {PROGRAM_CATEGORY[category as Category]}
                </Badge>
              ))}
            {keyword && <Badge variant={'outline'}>キーワード : {keyword}</Badge>}
          </>
        </SearchTermTemplate>
      </>
      {/* プログラム一覧 */}
      <GridContainer minmax={320} gap={4}>
        {programs.map((program) => (
          <ProgramIndexCard key={program.id} program={program} href={`/programs/${program.id}`} />
        ))}
      </GridContainer>
    </section>
  )
}

export default ProgramIndexSection
