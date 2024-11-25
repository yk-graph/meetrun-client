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
      containersize="md"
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
        <div className="bg-slate-500 w-full p-4 text-white text-sm mb-8">
          <p>【プログラムの一覧を表示をどのようにするか決めたい】</p>
          <p>①プログラムを全て表示するパターン</p>
          <p>
            ・定期開催のやつ（平日毎朝と土日毎日やるやつ）を全て出すと1500ジム✕2=3000プログラム表示されるからうざい →
            定期開催はまとめたい
          </p>
          <p>・通常プログラムとスポットプログラムは全て表示する</p>
          <p>②プログラムを大枠で表示するパターン</p>
          <p>・ランニング、ウォーキング、ヨガ、ツアーなどのカテゴリーで表示する</p>
          <p>イメージとしては https://outdoorfitness.jp/ の感じ</p>
        </div>
        <GridContainer minmax={320} gap={8}>
          <ProgramIndexCard
            imageUrl="/image/common/fitness-1.jpg"
            imageAlt="プログラム"
            tags={['定期開催', 'ランニング', '1回500円']}
            title="タイトル：平日の朝7時からランニング"
            description="説明：全てのジムで平日毎日開催しています！参加しやすいジムを探してエントリーをお待ちしています！"
            href="/programs/weekday-morning-running"
          />
          <ProgramIndexCard
            imageUrl="/image/common/fitness-2.jpg"
            imageAlt="プログラム"
            tags={['定期開催', 'ランニング', '1回500円']}
            title="タイトル：週末の朝9時からランニング"
            description="説明：全てのジムで平日毎日開催しています！参加しやすいジムを探してエントリーをお待ちしています！"
            href="/programs/weekday-morning-running"
          />
          <ProgramIndexCard
            imageUrl="/image/sample-post/1/image-2.jpg"
            imageAlt="プログラム"
            tags={['リクエスト受付中', 'ツアー', '1回1,000円']}
            title="タイトル：ランニング"
            description="説明：北千住おすすめスポット巡り"
            href="/programs/weekday-morning-running"
          />
          <ProgramIndexCard
            imageUrl="/image/common/fitness-1.jpg"
            imageAlt="プログラム"
            tags={['定期開催', 'ランニング', '1回500円']}
            title="タイトル：平日の朝7時からランニング"
            description="説明：全てのジムで平日毎日開催しています！参加しやすいジムを探してエントリーをお待ちしています！"
            href="/programs/weekday-morning-running"
          />
        </GridContainer>
      </section>
    </PageContainer>
  )
}
