import Link from 'next/link'

import { getContents } from '@/actions/contents'
import { getPrograms } from '@/actions/programs'
import { getNewEntryUsers } from '@/actions/users'
import { ContentCard, ProgramCard, UserCard } from '@/components/card'
import { HeadingWithSubtitle } from '@/components/common'
import { CardContainer, MainPageContainer, UserContainer } from '@/components/container'
import { Button } from '@/components/ui/button'

const TopPage = async () => {
  const contents = await getContents()
  const users = await getNewEntryUsers()
  const programs = await getPrograms()

  return (
    <MainPageContainer
      coverImage="/images/common/top-main.jpg"
      title="運動しよう、若返ろう"
      tagline={`MeetRunでは若返りのプロと一緒に参加できる運動プログラムを1万以上提供中\nさあ今すぐ若返ろう`}
    >
      <section>
        <HeadingWithSubtitle heading="限定コンテンツ" subTitle="Contents" />
        {contents && (
          <CardContainer>
            {contents.map((content) => (
              <ContentCard
                key={content.id}
                imageUrl={content.imageUrl}
                href={`/contents/${content.id}`}
                title={content.title}
                campaign={content.campaign}
                creatorUrl={content.creator?.contentId === content.id ? content.creator.user.avatarUrl : null}
              />
            ))}
          </CardContainer>
        )}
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

      <section>
        <HeadingWithSubtitle heading="運動プログラム" subTitle="Programs" />
        {programs && (
          <CardContainer>
            {programs.map((program) => (
              <ProgramCard
                key={program.id}
                imageUrl={program.imageUrl}
                href={`/programs/${program.id}`}
                label={program.category.label}
                title={program.title}
                campaign={program.campaign}
                supervisorUrl={program.supervisors.find((item) => item.programId === program.id)?.user.avatarUrl}
              />
            ))}
          </CardContainer>
        )}
      </section>
    </MainPageContainer>
  )
}

export default TopPage
