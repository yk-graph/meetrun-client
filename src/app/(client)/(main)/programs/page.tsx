import type { Metadata } from 'next'

import { Heading } from '@/components/common'
import { PageContainer } from '@/components/container'
import { MainPageContent } from '@/components/template'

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
      {/* program type REGULAR */}
      <section>
        <Heading
          tag="h2"
          text="定期開催のプログラム"
          subText="Regular Programs"
          description={<p className="text-sm text-slate-500">すべてのジムでも定期的に開催されるプログラムです。</p>}
        />
      </section>

      {/* programのカテゴリーが SPOT */}
      <section>
        <Heading
          tag="h2"
          text="開催予定のプログラム"
          subText="Spot Programs"
          description={<p className="text-sm text-slate-500">開催日程をクリックして詳細の日程を選択してください。</p>}
        />
      </section>

      {/* programのカテゴリーが NORMAL */}
      <section>
        <Heading
          tag="h2"
          text="参加者募集中のプログラム"
          subText="Welcome Programs"
          description={
            <p className="text-sm text-slate-500">
              開催場所をクリックするとプログラムを受けられるジムが表示されます。お近くのジムを選択してください。
            </p>
          }
        />
      </section>
    </PageContainer>
  )
}
