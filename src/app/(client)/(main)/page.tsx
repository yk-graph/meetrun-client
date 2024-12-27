import type { Metadata } from 'next'
import Link from 'next/link'
import dynamic from 'next/dynamic' // Tips: 描画するコンポーネントを必要になるまで読み込まないようにするテクニック | ページの初期ロード時間を短縮する方法

import {
  getCurrentUser,
  getEventsInEventCategory,
  getEventsInTourCategory,
  getGymCounts,
  getGymLocations,
  getUsersByTake,
} from '@/actions'
import { EventIndexCard, GymCountCard, TopServiceCard, UserIndexCard } from '@/components/card'
import { Heading, LoadingDot } from '@/components/common'
import { GridContainer } from '@/components/container'
import { TopPageSection } from '@/components/section'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'MeetRun | 全国1400ヵ所突破！誰でも簡単に参加できる日本初のアウトドアフィットネスジム',
  description:
    'MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できる日本初のアウトドアフィットネスジムです。ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。',
  openGraph: {
    images: '/image/common/top-main.jpg',
  },
}

// Tips: dynamicを使ってimportする処理はPromiseを返すためthenメソッドを使う必要がある *mod はimportしたモジュール（コンポーネント）全体を指す | 1.import()は非同期操作で、モジュールを読み込む 2.読み込みが完了するとPromiseが解決される 3.thenで解決されたモジュールから必要なコンポーネントを取り出す
const GymMap = dynamic(() => import('@/components/map/gym-index/gym-map').then((mod) => mod), {
  loading: () => <LoadingDot />,
  ssr: false,
})

export default async function TopPage() {
  const currentUser = await getCurrentUser()
  const users = await getUsersByTake(6)
  const gymLocationResult = await getGymLocations()
  const gymPrefecutureCount = await getGymCounts()
  const tourCategoryEvents = await getEventsInTourCategory()
  const eventCategoryEvents = await getEventsInEventCategory()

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
                様々なプログラムを提供しています。
                <br />
                自宅や職場の近くのジムを探して気になる運動プログラムに参加してみましょう！
              </p>
            }
          />

          <div className="mb-4">
            {gymPrefecutureCount.success && (
              <div className="flex flex-wrap sm:flex-nowrap gap-4">
                {gymPrefecutureCount.data.map((gym, index) => (
                  <GymCountCard key={index} prefecture={gym.name} fileName={gym.fileName} count={gym.count} />
                ))}
              </div>
            )}
          </div>

          {gymLocationResult.success && (
            <GymMap gymLocations={gymLocationResult.data} buttonLabel="詳細を見る" prefixHref="/gyms/" />
          )}
        </div>
      </section>

      {/* Service */}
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

      {/* Member */}
      <section className="py-8 sm:py-16">
        <div className="m-container mx-auto">
          <Heading tag="h2" text="参加中のメンバー" subText="MeetRun Member" />
          {users.success ? (
            <div className="flex flex-col gap-y-8">
              <GridContainer minmax={240} gap={4}>
                {users.data.map((user) => (
                  <UserIndexCard key={user.id} user={user} />
                ))}
              </GridContainer>
              <div className="flex justify-center">
                <Button size={'sm'} variant={'outline'}>
                  <Link href="/users">その他のメンバーを探す</Link>
                </Button>
              </div>
            </div>
          ) : (
            <p>Coming Soon...!</p>
          )}
        </div>
      </section>

      {/* Tour */}
      <section className="py-8 sm:py-16 bg-slate-50">
        <div className="m-container mx-auto">
          <Heading tag="h2" text="ランニングツアー" subText="Runing Tour" />
          {tourCategoryEvents.success ? (
            <div className="flex flex-col gap-y-8">
              <GridContainer minmax={320} gap={8}>
                {tourCategoryEvents.data.map((event, index) => (
                  <EventIndexCard key={index} event={event} />
                ))}
              </GridContainer>
              <div className="flex justify-center">
                <Button size={'sm'} variant={'outline'}>
                  <Link href="/events">その他のツアーを探す</Link>
                </Button>
              </div>
            </div>
          ) : (
            <p>Coming Soon...!</p>
          )}
        </div>
      </section>

      {/* Event */}
      <section className="py-8 sm:py-16">
        <div className="m-container mx-auto">
          <Heading tag="h2" text="スポーツイベント" subText="Sports Event" />
          {eventCategoryEvents.success ? (
            <div className="flex flex-col gap-y-8">
              <GridContainer minmax={320} gap={8}>
                {eventCategoryEvents.data.map((event, index) => (
                  <EventIndexCard key={index} event={event} />
                ))}
              </GridContainer>
              <div className="flex justify-center">
                <Button size={'sm'} variant={'outline'}>
                  その他のイベントを探す
                </Button>
              </div>
            </div>
          ) : (
            <p>Coming Soon...!</p>
          )}
        </div>
      </section>
    </>
  )
}
