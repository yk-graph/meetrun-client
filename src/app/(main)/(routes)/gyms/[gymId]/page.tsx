import type { Metadata, ResolvingMetadata } from 'next'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getGymById, getGymEntryUsers } from '@/actions/gyms'
import { getCurrentUser } from '@/actions/users'
import { GymEntryButton } from '@/components/action-button'
import { UserCircleCard } from '@/components/card'
import { HeadingWithSubtitle, InfoDisplay } from '@/components/common'
import { MainPageContainer, NarrowContainer, UserContainer } from '@/components/container'
import { DetailRow } from '@/components/row'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { City, Prefecture } from '@/enums'

interface GymPageProps {
  params: {
    gymId: string
  }
}

// 動的なMetadataの生成
export async function generateMetadata({ params }: GymPageProps, parent: ResolvingMetadata): Promise<Metadata> {
  const { gymId } = params

  const gym = await getGymById(gymId)

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || []

  // ジムの画像があればその画像を、なければデフォルトの画像を使用する
  const imageString = gym?.imageUrl ? `/images/gym/${gym.imageUrl}` : '/images/common/gyms-main.jpg'

  return {
    title: gym
      ? `MeetRun${gym.name} | ${gym.location || '近くの公園'}で運動をしよう！`
      : 'MeetRun | 全世界で1000店舗突破!アウトドアフィットネスジム',
    description:
      'MeetRunは家の近くや職場の近くの公園や広場が運動場になる日本初のアウトドアフィットネスジムです！1人で運動できない、誰かと一緒に運動したい。そんな人のために。近くのジムを検索してプログラムに参加しましょう！',
    openGraph: {
      images: [imageString, ...previousImages],
    },
  }
}

const GymPage = async ({ params }: GymPageProps) => {
  const { gymId } = params

  const currentUser = await getCurrentUser()
  const gym = await getGymById(gymId)
  const gymEntryUsers = await getGymEntryUsers(gymId)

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
      headContents={<GymEntryButton gym={gym} currentUser={currentUser} isRequesting={isRequesting} />}
    >
      <NarrowContainer>
        <section>
          <HeadingWithSubtitle heading="ジムの運営スタッフ" subTitle="Staffs" align="center" />
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-16">
              <div className="space-y-2 text-center">
                <Avatar className="h-[120px] w-[120px] sm:h-40 sm:w-40">
                  <AvatarImage src={gym.owner?.avatarUrl || `/images/common/kitamura_masashi.jpg`} alt="avatar" />
                </Avatar>
                {gym.owner ? (
                  <div className="text-slate-500 font-bold">
                    <Link href={`/usres/${gym.owner.id}`}>{gym.owner?.name}</Link>
                  </div>
                ) : (
                  <p className="text-slate-500 font-bold">MeetRun公式</p>
                )}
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
          <InfoDisplay heading="参加前">
            <p>エントリー後Facebookグループからご連絡させていただきます。</p>
            {isRequesting ? (
              <p>
                ※まだFacebookグループに参加されてないユーザーは
                <Link href="https://www.facebook.com/groups/287124343237661" target="_blank" className="underline">
                  こちら
                </Link>
                からご参加ください。
              </p>
            ) : (
              <p>※FacebookグループのURLはエントリー後に表示されます。</p>
            )}
            <p>グループのメッセージ内で開催日時の調整を行います。</p>
          </InfoDisplay>
          <InfoDisplay heading="前日まで">
            <p>当日の集合場所やプログラムの内容など、リクエストがあればジムスタッフと相談してください。</p>
          </InfoDisplay>
          <InfoDisplay heading="当日">
            <p>初回の参加は無料となります。</p>
            <p>※2回目以降は有料（1,000円）となります。参加費はジムの運営スタッフに直接お渡しください。</p>
            <p>ジムの運営スタッフと合流してプログラムスタート！</p>
          </InfoDisplay>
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

        <section>
          <HeadingWithSubtitle heading="参加したメンバー" subTitle="Entry Members" align="center" />
          {gymEntryUsers && gymEntryUsers.length ? (
            <UserContainer>
              {gymEntryUsers.map((user) => (
                <UserCircleCard key={user.id} user={user} />
              ))}
            </UserContainer>
          ) : (
            <p>Coming Soon ... </p>
          )}
        </section>
      </NarrowContainer>
    </MainPageContainer>
  )
}

export default GymPage
