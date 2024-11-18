import type { Metadata } from 'next'
import dynamic from 'next/dynamic'

import { TopPageSection } from '@/components/template'
import { getCurrentUser, getGymLocations } from '@/actions'

export const metadata: Metadata = {
  title: 'MeetRun | 全国4000ヵ所突破！誰でも簡単に参加できる日本初のアウトドアフィットネスジム',
  description:
    'MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できる日本初のアウトドアフィットネスジムです。ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。',
}

const GymMap = dynamic(() => import('@/components/map/gym-map'), {
  ssr: false,
})

export default async function TopPage() {
  const currentUser = await getCurrentUser()
  const gymLocationResult = await getGymLocations()

  return (
    <>
      <TopPageSection isLogin={currentUser.success} />

      {/* Map */}
      <section className="section">
        <div className="m-container mx-auto h-[640px]">
          <GymMap gymLocations={gymLocationResult.data} />
        </div>
      </section>

      {/* Service */}
      <section className="section bg-slate-100">
        <div className="m-container mx-auto h-80">Service</div>
      </section>

      {/* Event */}
      <section className="section">
        <div className="m-container mx-auto h-80">
          <div className="h-full bg-slate-100 rounded-md">Event</div>
        </div>
      </section>
    </>
  )
}
