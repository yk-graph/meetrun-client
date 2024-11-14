import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MeetRun | 全国4000ヵ所突破！誰でも簡単に参加できる日本初のアウトドアフィットネスジム',
  description:
    'MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できる日本初のアウトドアフィットネスジムです。ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。',
}

export default function TopPage() {
  return (
    <>
      <section className="h-80">TOP</section>
      <div className="m-container mx-auto">
        <section className="h-80">Mission</section>
        <section className="h-80">Service</section>
        <section className="h-80">Event</section>
        <section className="h-80">Mission</section>
        <section className="h-80">Service</section>
        <section className="h-80">Event</section>
      </div>
    </>
  )
}
