import { notFound } from 'next/navigation'
import Image from 'next/image'

import { getGymById } from '@/actions/gyms'
import { getCurrentUser } from '@/actions/users'
import { GymEntryButton, GymRemoveButton } from '@/components/action-button'
import { ProgramCard } from '@/components/card'
import { HeadingWithSubtitle } from '@/components/common'
import { CardContainer, MainPageContainer, NarrowContainer, UserContainer } from '@/components/container'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'

interface GymPageProps {
  params: {
    gymId: string
  }
}

const GymPage = async ({ params }: GymPageProps) => {
  const { gymId } = params

  const currentUser = await getCurrentUser()
  const gym = await getGymById(gymId)

  if (!gym) {
    notFound()
  }

  // 閲覧しているユーザーがジムのプログラムに過去何回参加しているか
  const entryCount = gym.entries.filter((entry) => entry.user.id === currentUser?.id).length

  return (
    <MainPageContainer
      coverImage={`/images/gym/${gym.imageUrl}`}
      title={`MeetRun ${gym.name}`}
      tagline={gym.description}
      headContents={<GymEntryButton gym={gym} isLogin={!!currentUser} />}
    >
      <NarrowContainer>
        <section>
          <HeadingWithSubtitle heading="ジムの運営スタッフ" subTitle="Staffs" align="center" />
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-16">
              <div className="space-y-2 text-center">
                <Avatar className="h-[120px] w-[120px] sm:h-40 sm:w-40">
                  <AvatarImage src="/images/common/kitamura_masashi.jpg" alt="avatar" />
                </Avatar>
                <p className="text-slate-500 font-bold">MeetRun公式</p>
              </div>
            </div>
            <p className="text-center text-yellow-700">
              MeetRun{gym.name}ではジムの運営を手伝ってくれる方を募集しています！
              <br />
              運動して健康になって副収入を得ませんか？
            </p>
          </div>
        </section>

        <section>
          <HeadingWithSubtitle heading="ジムで公開しているプログラム" subTitle="Gym's Programs" align="center" />
          <div className="flex flex-col h-fit w-full bg-white rounded shadow-lg sm:flex-row">
            <div className="relative h-32 sm:h-auto w-full sm:w-56 rounded-t sm:rounded-none sm:rounded-l">
              <Image
                src="/images/common/gyms-main.jpg"
                alt="ジムプログラム画像"
                fill
                sizes="100%"
                priority={true}
                className="object-cover rounded-t sm:rounded-none sm:rounded-l"
              />
            </div>

            <div className="flex flex-col gap-y-4 flex-1 p-4">
              <div className="space-y-1">
                <h3 className="text-sm font-bold">毎朝平日6時に開催中！</h3>
                <p className="text-sm text-slate-500 leading-6">
                  約30分ランニング系種目 約15分自重系トレーニング
                  <br />
                  朝7時解散
                </p>
                <p className="text-sm text-yellow-700">エントリー後に公式LINEより日程等の調整を行います！</p>
              </div>
              <Button size={'sm'}>エントリー</Button>
            </div>
          </div>
        </section>

        <section>
          <HeadingWithSubtitle heading="ジムの集合場所" subTitle="Location" align="center" />
          {gym.location ? <p className="whitespace-pre-line">{gym.location}</p> : null}
          <p>Map is comming soon ... </p>
        </section>
      </NarrowContainer>
    </MainPageContainer>
  )
}

export default GymPage
