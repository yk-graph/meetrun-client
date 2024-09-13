import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'

import { getGymById } from '@/actions/gyms'
import { getCurrentUser } from '@/actions/users'
import { GymEntryButton, OpenModalLineCodeButton } from '@/components/action-button'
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
      tagline={gym.tagline || '平日6時から毎日ランニング & 自重トレーニングを実施中！'}
      headContents={<GymEntryButton gym={gym} isLogin={!!currentUser} isRequesting={isRequesting} />}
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
          <HeadingWithSubtitle heading="エントリー後の流れ" subTitle="Gym'sProgram Entry Flow" align="center" />
          <div className="space-y-4">
            <div className="flex pb-4 px-2 w-full border-b border-slate-300">
              <div className="w-20 sm:w-32">参加前</div>
              <div className="flex-1 space-y-1">
                <p>エントリー後、MeetRunのLINE公式アカウントからご連絡させていただきます。</p>
                {isRequesting ? (
                  <p>
                    ※まだ公式アカウントに登録されてないユーザーは
                    <OpenModalLineCodeButton />
                    からQRコードを読み込んでください。
                  </p>
                ) : (
                  <p>※QRコードはエントリー後に表示されます。</p>
                )}

                <p>LINEにて参加日程の調整を行います。</p>
              </div>
            </div>
            <div className="flex pb-4 px-2 w-full border-b border-slate-300">
              <div className="w-20 sm:w-32">前日まで</div>
              <div className="flex-1 space-y-1">
                <p>当日の集合場所やプログラムの内容など、リクエストがあればジムスタッフと相談してください。</p>
              </div>
            </div>
            <div className="flex pb-4 px-2 w-full border-b border-slate-300">
              <div className="w-20 sm:w-32">当日</div>
              <div className="flex-1 space-y-1">
                <p>初回の参加は無料となります。</p>
                <p>※2回目以降は有料となります。参加費はジムの運営スタッフに直接お渡しください。</p>
                <p>ジムの運営スタッフと合流してプログラムスタート！</p>
              </div>
            </div>
          </div>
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
