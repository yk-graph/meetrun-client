import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'

import { getGymById } from '@/actions/gyms'
import { getCurrentUser } from '@/actions/users'
import { GymProgramCard } from '@/components/card'
import { HeadingWithSubtitle } from '@/components/common'
import { MainPageContainer, NarrowContainer } from '@/components/container'
import { DetailRow } from '@/components/row'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { City, Prefecture } from '@/enums'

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

  const AccessInfoMap = dynamic(() => import('@/components/map/access-info-map'), {
    ssr: false,
  })

  // 現在のユーザーがジムのプログラムにエントリーしていてstatusがpendingの場合はtrue
  const isRequesting = gym.entries.some((entry) => entry.userId === currentUser?.id && entry.status === 'PENDING')

  return (
    <MainPageContainer
      coverImage={`/images/gym/${gym.imageUrl}`}
      title={`MeetRun ${gym.name}`}
      tagline={gym.description}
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
            <p className="text-center">
              MeetRun{gym.name}ではジムの運営を手伝ってくれる方を募集しています！
              <br />
              運動して健康になって副収入を得ませんか？
            </p>
          </div>
        </section>

        <section>
          <HeadingWithSubtitle heading="ジムで公開しているプログラム" subTitle="Gym's Programs" align="center" />
          <GymProgramCard gym={gym} isLogin={!!currentUser} isRequesting={isRequesting} />
        </section>

        <section>
          <HeadingWithSubtitle heading="アクセス" subTitle="Access" align="center" />
          <div className="space-y-2">
            <DetailRow label="エリア" value={`${Prefecture[gym.prefectureId]} ${City[gym.cityId]}`} />
            <DetailRow label="最寄り" value={gym.access ? gym.access : '未設定'} />
            <DetailRow label="場所" value={gym.location ? gym.location : '未設定'} />
          </div>
          <AccessInfoMap lat={gym.lat} lng={gym.lng} />
        </section>
      </NarrowContainer>
    </MainPageContainer>
  )
}

export default GymPage
