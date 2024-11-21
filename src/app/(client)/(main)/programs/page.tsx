import type { Metadata } from 'next'

import { MainPageContent } from '@/components/template'
import { PageContainer } from '@/components/container'

export const metadata: Metadata = {
  title: 'MeetRun | プログラム一覧',
  description:
    'ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
}

export default function ProgramsPage() {
  return (
    <PageContainer
      containersize="md"
      topContent={
        <MainPageContent
          coverImage="/image/common/fitness-1.jpg"
          title="プログラム一覧"
          tagline={`MeetRunではランニングやウォーキングなど様々なプログラムを提供しています。`}
        />
      }
    >
      afsd
    </PageContainer>
  )
}
