import Link from 'next/link'

import { getContents } from '@/actions/contents'
import { getNearAreaGyms } from '@/actions/gyms'
import { getPrograms } from '@/actions/programs'
import { getCurrentUser, getNewEntryUsers } from '@/actions/users'
import { ContentCard, GymCard, ProgramCard, UserCard } from '@/components/card'
import { HeadingWithSubtitle } from '@/components/common'
import { CardContainer, MainPageContainer, UserContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { City, Prefecture } from '@/enums'

const TopPage = async () => {
  const currentUser = await getCurrentUser()
  const contents = await getContents()
  const programs = await getPrograms()
  const gyms = await getNearAreaGyms(currentUser)
  const users = await getNewEntryUsers()

  return (
    <MainPageContainer
      coverImage="/images/common/top-main.jpg"
      title="運動しよう、若返ろう"
      tagline={`MeetRunでは若返りのプロと一緒に参加できる運動プログラムを1万以上提供中\nさあ今すぐ若返ろう`}
    >
      <section>
        <HeadingWithSubtitle heading="限定コンテンツ" subTitle="Contents" />
        {contents && (
          <CardContainer size="large">
            {contents.map((content) => (
              <ContentCard
                key={content.id}
                imageUrl={content.imageUrl}
                href={`/contents/${content.id}`}
                title={content.title}
                message={content.message}
                creatorUrl={content.creator?.contentId === content.id ? content.creator.user.avatarUrl : null}
              />
            ))}
          </CardContainer>
        )}
      </section>

      <section>
        <HeadingWithSubtitle heading="運動プログラム" subTitle="Programs" />
        {programs && (
          <CardContainer size={'large'}>
            {programs.map((program) => (
              <ProgramCard
                key={program.id}
                imageUrl={program.imageUrl}
                href={`/programs/${program.id}`}
                label={program.category.label}
                title={program.title}
                message={program.message}
                supervisorUrl={program.supervisors.find((item) => item.programId === program.id)?.user.avatarUrl}
              />
            ))}
          </CardContainer>
        )}
      </section>

      <section>
        <HeadingWithSubtitle heading="アウトドアフィットネスジム" subTitle="Outdoor Gyms" />
        {gyms && (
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
        )}
        <div className="w-full mt-4 text-center">
          <Link href={'/gyms'}>
            <Button variant={'outline'}>ジムを検索する</Button>
          </Link>
        </div>
      </section>

      <section>
        <HeadingWithSubtitle heading="新着メンバー" subTitle="New Members" />
        {users && (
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
