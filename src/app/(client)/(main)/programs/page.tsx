import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MeetRun | プログラム一覧',
  description:
    'ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
}

export default function ProgramsPage() {
  return (
    <>
      <section className="h-80">TOP</section>
      <div className="m-container mx-auto">
        <section className="h-80">Index</section>
      </div>
    </>
  )
}
