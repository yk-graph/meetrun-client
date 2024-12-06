import type { Metadata } from 'next'

import { Heading } from '@/components/common'
import { GridContainer, PageContainer } from '@/components/container'
import { MainPageContent } from '@/components/template'
import { ProgramIndexCard } from '@/components/card'

export const metadata: Metadata = {
  title: 'MeetRun | プログラム一覧',
  description:
    'ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
}

export default function ProgramsPage() {
  return (
    <PageContainer
      containerSize="md"
      topContent={
        <MainPageContent
          coverImage="/image/common/fitness-1.jpg"
          title="プログラム一覧"
          tagline={`MeetRunではランニングやウォーキングなど様々なプログラムを提供しています。`}
        />
      }
    >
      <section>
        <Heading tag="h2" text="提供中のプログラム一覧" subText="MeetRun Programs" />
        now buulding...
      </section>
    </PageContainer>
  )
}
