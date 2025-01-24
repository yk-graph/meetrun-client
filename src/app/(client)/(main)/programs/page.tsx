import type { Metadata } from 'next'

import { getPrograms } from '@/actions'
import { ProgramIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { MainTopContent } from '@/components/template'
import { GetProgramsResult } from '@/types'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'MeetRun | ミートランのプログラム一覧',
  description:
    'ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
}

const fetchPrograms = async (): Promise<GetProgramsResult[] | null> => {
  const programs = await getPrograms().then((res) => res.data)

  // プログラムが存在する場合はカテゴリーごとにソートして表示させる
  return programs ? programs.sort((a, b) => (a.category < b.category ? 1 : -1)) : null
}

export default async function ProgramsPage() {
  const programs = await fetchPrograms()

  return (
    <PageContainer
      containerSize="md"
      topContent={
        <MainTopContent
          coverImage="/image/common/fitness-1.jpg"
          title="プログラム一覧"
          tagline={
            programs ? `現在${programs.length}件のプログラムを提供中！` : '現在提供しているプログラムはありません'
          }
          headContents={
            <div className="text-lg text-white">
              <span>
                プログラムの検索は
                <Link href={'/events'} className="underline">
                  こちら
                </Link>
              </span>
            </div>
          }
        />
      }
    >
      <section>
        <Heading tag="h2" text="提供プログラム一覧" subText="MeetRun Programs" />
        {programs ? (
          <GridContainer minmax={360} gap={4}>
            {programs.map((program) => (
              <ProgramIndexCard key={program.id} program={program} href={'/'} /> // TODO: プログラム詳細ページのURLを設定
            ))}
          </GridContainer>
        ) : (
          <p className="text-sm text-slate-500">現在提供しているプログラムはありません</p>
        )}
      </section>
    </PageContainer>
  )
}
