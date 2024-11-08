import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MeetRun | 全国4000ヵ所以上のアウトドアフィットネスジム一覧',
  description:
    'MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できる日本初のアウトドアフィットネスジムです。ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。',
}

export default function GymsPage() {
  return (
    <>
      <section className="h-80">TOP</section>
      <div className="m-container mx-auto">
        <section className="h-80">Map</section>
        <section className="h-80">Index</section>
      </div>
    </>
  )
}
