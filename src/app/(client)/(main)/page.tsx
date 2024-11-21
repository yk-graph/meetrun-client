import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'

import { getCurrentUser, getGymLocations } from '@/actions'
import { Heading } from '@/components/common'
import { TopPageSection } from '@/components/template'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'MeetRun | 全国4000ヵ所突破！誰でも簡単に参加できる日本初のアウトドアフィットネスジム',
  description:
    'MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できる日本初のアウトドアフィットネスジムです。ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。',
}

const GymMap = dynamic(() => import('@/components/map/gym/gym-map'), {
  ssr: false,
})

export default async function TopPage() {
  const currentUser = await getCurrentUser()
  const gymLocationResult = await getGymLocations()

  return (
    <>
      <TopPageSection isLogin={currentUser.success} />

      {/* Map */}
      <section className="py-8 sm:py-16">
        <div className="m-container mx-auto">
          <Heading
            tag="h2"
            text="MeetRunのジム"
            subText="Outdoor Fitness Gyms"
            description={
              <p className="text-sm text-slate-500">
                MeetRunでは全国の公園や広場を<span className="font-bold">&quot;アウトドアフィットネスジム&quot;</span>
                として様々なプログラムを提供しています。
                <br />
                自宅や職場の近くのジムを探して気になる運動プログラムに参加してみましょう！
              </p>
            }
          />
          {gymLocationResult.success && <GymMap gymLocations={gymLocationResult.data} />}
          <GymMap gymLocations={gymLocationResult.data} />
        </div>
      </section>

      {/* Service */}
      <section className="py-8 sm:py-16 bg-slate-50">
        <div className="m-container mx-auto">
          <Heading tag="h2" text="MeetRunでできること" subText="Our Service" />
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            {/* Service1 */}
            <div className="flex w-full bg-white shadow-sm rounded-lg">
              <div className="flex-1 flex flex-col gap-y-4 py-6 pl-6">
                <h3 className="font-bold">運動プログラムに参加できる</h3>
                <p className="text-sm text-slate-500 pr-4">
                  入会（無料）すると公開されている全ての運動プログラムに参加することができます
                </p>
                <Button size={'sm'} variant={'outline'} className="w-fit">
                  <Link href="/programs">プログラムを見る</Link>
                </Button>
              </div>
              <div className="relative w-32 sm:w-60 lg:w-28">
                <div className="absolute h-full w-full bg-slate-500 [clip-path:polygon(20%_0%,100%_0,100%_100%,0_100%)] rounded-r-lg overflow-hidden">
                  <Image
                    src="/image/common/fitness-1.jpg"
                    alt="カバー画像"
                    fill
                    sizes="100%"
                    priority
                    className="absolute inset-0 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Service2 */}
            <div className="flex w-full bg-white shadow-sm rounded-lg">
              <div className="flex-1 flex flex-col gap-y-4 py-6 pl-6">
                <h3 className="font-bold">一緒に運動する人が見つかる</h3>
                <p className="text-sm text-slate-500 pr-4">
                  ランニングマッチ機能を使うとメンバー同士で一緒に運動できる人を見つけられます
                </p>
                <Button size={'sm'} variant={'outline'} className="w-fit">
                  メンバーを探す
                </Button>
              </div>
              <div className="relative w-32 sm:w-60 lg:w-28">
                <div className="absolute h-full w-full bg-slate-500 [clip-path:polygon(20%_0%,100%_0,100%_100%,0_100%)] rounded-r-lg overflow-hidden">
                  <Image
                    src="/image/common/meet-0.jpg"
                    alt="カバー画像"
                    fill
                    sizes="100%"
                    priority
                    className="absolute inset-0 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Service3 */}
            <div className="flex w-full bg-white shadow-sm rounded-lg">
              <div className="flex-1 flex flex-col gap-y-4 py-6 pl-6">
                <h3 className="font-bold">運動プログラムに出品できる</h3>
                <p className="text-sm text-slate-500 pr-4">
                  自分で提供したいプログラムを作ってMeetRunのジム内で提供することができます
                </p>
                <Button size={'sm'} variant={'outline'} className="w-fit">
                  プログラムを作る
                </Button>
              </div>
              <div className="relative w-32 sm:w-60 lg:w-28">
                <div className="absolute h-full w-full bg-slate-500 [clip-path:polygon(20%_0%,100%_0,100%_100%,0_100%)] rounded-r-lg overflow-hidden">
                  <Image
                    src="/image/common/fitness-2.jpg"
                    alt="カバー画像"
                    fill
                    sizes="100%"
                    priority
                    className="absolute inset-0 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event */}
      <section className="py-8 sm:py-16">
        <div className="m-container mx-auto">
          <Heading tag="h2" text="開催予定の特別プログラム" subText="Special Program" />
        </div>
      </section>
    </>
  )
}
