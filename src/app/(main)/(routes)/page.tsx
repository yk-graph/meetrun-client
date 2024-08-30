import Link from 'next/link'

import { getNearAreaGyms } from '@/actions/gyms'
import { getIndexPrograms } from '@/actions/programs'
import { getCurrentUser, getNewEntryUsers } from '@/actions/users'
import { GymCard, ProgramCard, UserCard } from '@/components/card'
import { HeadingWithSubtitle, MoreInfoButton } from '@/components/common'
import { CardContainer, MainPageContainer, UserContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { City, Prefecture } from '@/enums'

const TopPage = async () => {
  const currentUser = await getCurrentUser()
  const programs = await getIndexPrograms()
  const gyms = await getNearAreaGyms(currentUser)
  const users = await getNewEntryUsers()

  return (
    <MainPageContainer
      coverImage="/images/common/top-main.jpg"
      title="運動しよう、若返ろう"
      tagline={`MeetRunでは若返りのプロと一緒に参加できる運動プログラムを1万以上提供中\nさあ今すぐ若返ろう`}
    >
      <section>
        <HeadingWithSubtitle heading="みんなでワイワイ運動" subTitle="Enjoy Programs" />
        {!!programs?.length ? (
          <CardContainer size={'large'}>
            {programs.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </CardContainer>
        ) : (
          <p>Coming Soon ... </p>
        )}
        {programs && programs.length >= 8 && <MoreInfoButton href={'/events'} label={'イベントを検索する'} />}
      </section>

      <section>
        <HeadingWithSubtitle heading="アウトドアフィットネスジム" subTitle="Outdoor Gyms" />
        {!!gyms?.length ? (
          <CardContainer size={'medium'}>
            {gyms.map((gym) => (
              <GymCard
                key={gym.id}
                name={gym.name}
                imageUrl={gym.imageUrl}
                href={`/gyms/${gym.id}`}
                prefecture={Prefecture[gym.prefectureId]}
                city={City[gym.cityId]}
              />
            ))}
          </CardContainer>
        ) : (
          <p>Coming Soon ... </p>
        )}
        {gyms && gyms.length >= 8 && <MoreInfoButton href={'/gyms'} label={'ジムを検索する'} />}
      </section>

      <section>
        <HeadingWithSubtitle heading="一緒に走る人を見つけよう" subTitle="Find Members" />
        {!!users?.length && (
          <UserContainer>
            {users.map((user) => (
              <UserCard
                key={user.id}
                name={user.name}
                age={user.age}
                jobs={user.jobs.map(({ jobId }) => jobId)}
                activeAreas={user.activeAreas.map(({ prefectureId }) => prefectureId)}
                avatarUrl={user.avatarUrl}
                href={`/users/${user.id}`}
              />
            ))}
          </UserContainer>
        )}
        <div className="w-full mt-4 text-center">
          <Link href={'/users'}>
            <Button variant={'outline'}>メンバーを検索する</Button>
          </Link>
        </div>
      </section>
    </MainPageContainer>
  )
}

export default TopPage
