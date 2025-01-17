import type { Metadata } from 'next'
import Link from 'next/link'

import { getCurrentUser, getEventsInTourCategory, getUsersByTake } from '@/actions'
import { EventIndexCard, UserIndexCard } from '@/components/card'
import { Heading } from '@/components/common'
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

export default async function TopPage() {
  const currentUser = await getCurrentUser()
  const users = await getUsersByTake(6)
  const tourCategoryEvents = await getEventsInTourCategory()

  return (
    <>
      {/* FirstView */}
      <TopPageSection isLogin={currentUser.success} />

      {/* VideoSection */}
      <div className="relative h-screen w-full overflow-hidden">
        <video
          playsInline
          muted
          autoPlay
          loop
          className="fixed -z-10 bg-fixed bg-center bg-cover top-0 object-cover h-screen w-full"
        >
          <source src="/video/running-city.mp4" />
        </video>
        <div className="absolute top-0 h-screen w-full bg-black/40" />
        <div className="absolute z-10 inset-0 m-auto h-fit w-fit flex flex-col items-center l-container">
          <p className="text-white text-center tracking-[.25em] leading-loose font-bold">
            MeetRunは
            <br />
            世界一運動のハードルを下げる
            <br />
            をコンセプトに
            <br />
            全国1400ヶ所の公園や広場を
            <br />
            &quot;アウトドアフィットネスジム&quot;
            <br />
            として活用して
            <br />
            様々なプログラムを提供する
            <br />
            日本初のサービスです
          </p>
        </div>
      </div>

      {/* Map | 仕様変更のためclose */}
      {/* <TopPageGymSection /> */}

      {/* Service | 仕様変更のためclose */}
      {/* <TopPageServiceSection /> */}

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
    </>
  )
}
