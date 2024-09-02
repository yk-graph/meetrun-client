import { getNearAreaGyms } from '@/actions/gyms'
import { getIndexPrograms } from '@/actions/programs'
import { getCurrentUser, getIndexUsers } from '@/actions/users'
import { GymCard, ProgramCard, UserSquareCard } from '@/components/card'
import { HeadingWithSubtitle, MoreInfoButton } from '@/components/common'
import { CardContainer, MainPageContainer, UserContainer } from '@/components/container'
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
      tagline={`MeetRunでは若返りのプロと一緒に参加できる運動プログラムを1万以上提供中\nさあ今すぐ若返ろう`}
    >
      <section>
        <HeadingWithSubtitle heading="みんなでワイワイ運動" subTitle="Enjoy Programs" />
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

      <section>
        <HeadingWithSubtitle heading="一緒に走る人を見つけよう" subTitle="Find Members" />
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
        <HeadingWithSubtitle heading="アウトドアフィットネスジム" subTitle="Outdoor Gyms" />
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
    </MainPageContainer>
  )
}

export default TopPage
