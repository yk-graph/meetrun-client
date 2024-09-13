import { getNearAreaGyms } from '@/actions/gyms'
import { getIndexPrograms } from '@/actions/programs'
import { getCurrentUser, getIndexUsers } from '@/actions/users'
import { GymCard, ProgramCard, UserSquareCard } from '@/components/card'
import { HeadingWithSubtitleAndText, MoreInfoButton } from '@/components/common'
import { CardContainer, MainPageContainer } from '@/components/container'
import { FETCH_TOP_PAGE_GYM_COUNT, FETCH_TOP_PAGE_PROGRAM_COUNT, FETCH_TOP_PAGE_USER_COUNT } from '@/constants'

const TopPage = async () => {
  const currentUser = await getCurrentUser()
  const programRes = await getIndexPrograms()
  const gymRes = await getNearAreaGyms(currentUser)
  const userRes = await getIndexUsers()

  return (
    <MainPageContainer
      coverImage="/images/common/top-main.jpg"
      title="運動しよう、若返ろう"
      tagline={`MeetRunスポーツエンタメプログラムを\n世界中に10000プログラム以上提供中（フィットネス業界最多）\nそろそろ運動しない？\nしかも楽しく、痩せる、若返る`}
    >
      <section>
        <HeadingWithSubtitleAndText
          heading="毎朝6時からランニング & 自重トレーニング"
          subTitle="Outdoor Gyms"
          text={`全国すべてのエリアで毎朝6時から1時間のランニング & 自重トレーニングを実施中！\n参加しやすいエリアを探してエントリーしよう！`}
        />
        {gymRes ? (
          <>
            <CardContainer size={'medium'}>
              {gymRes.gyms.map((gym) => (
                <GymCard key={gym.id} gym={gym} />
              ))}
            </CardContainer>
            {gymRes.count > FETCH_TOP_PAGE_GYM_COUNT && <MoreInfoButton href={'/gyms'} label={'すべてのジムを見る'} />}
          </>
        ) : (
          <p>Coming Soon ... </p>
        )}
      </section>

      <section>
        <HeadingWithSubtitleAndText
          heading="一緒に走る人を見つけよう"
          subTitle="Find Members"
          text={`ただ走るだけのランニングにbye-bye\n走りながら新たな出会いを楽しもう！`}
        />
        {userRes ? (
          <>
            <CardContainer size={'medium'}>
              {userRes.users.map((user) => (
                <UserSquareCard key={user.id} user={user} />
              ))}
            </CardContainer>
            {userRes.count > FETCH_TOP_PAGE_USER_COUNT && (
              <MoreInfoButton href={'/users'} label={'すべてのメンバーを見る'} />
            )}
          </>
        ) : (
          <p>Coming Soon ... </p>
        )}
      </section>

      <section>
        <HeadingWithSubtitleAndText
          heading="スポーツをエンタメに"
          subTitle="Enjoy Programs"
          text={`ランニングツアーやウォーキングツアーほか\n著名人を呼んでのエンタメスポーツプログラムを開催中！`}
        />
        {programRes ? (
          <>
            <CardContainer size={'large'}>
              {programRes.programs.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </CardContainer>
            {programRes.count > FETCH_TOP_PAGE_PROGRAM_COUNT && (
              <MoreInfoButton href={'/programs'} label={'すべてのプログラムを見る'} />
            )}
          </>
        ) : (
          <p>Coming Soon ... </p>
        )}
      </section>
    </MainPageContainer>
  )
}

export default TopPage
