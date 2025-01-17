import { TopServiceCard } from '@/components/card'
import { Heading } from '@/components/common'

export const TopPageServiceSection = () => {
  return (
    <section className="py-8 sm:py-16 bg-slate-50">
      <div className="m-container mx-auto">
        <Heading tag="h2" text="MeetRunでできること" subText="Our Service" />
        <div className="flex flex-col lg:flex-row gap-8 items-center">
          {/* Service1 */}
          <TopServiceCard
            title="運動プログラムに参加できる"
            description="近くのジムを探して気になった運動プログラムに参加することができます"
            imageUrl="/image/common/fitness-1.jpg"
            linkText="提供中のプログラム"
            href="/programs"
          />

          {/* Service2 */}
          <TopServiceCard
            title="一緒に運動する人が見つかる"
            description="ランニングマッチ機能を使うとメンバー同士で一緒に運動できる人を見つけられます"
            imageUrl="/image/common/meet-0.jpg"
            linkText="メンバーを探す"
            href="/users"
          />

          {/* Service3 */}
          <TopServiceCard
            title="運動プログラムに出品できる"
            description="自分でプログラムを作ってMeetRunのジム内で提供し収益を得ることができます"
            imageUrl="/image/common/fitness-2.jpg"
            linkText="プログラムを作る"
            href="/programs/new"
          />
        </div>
      </div>
    </section>
  )
}
