import { getContents } from '@/actions/contents'
import { getPrograms } from '@/actions/programs'
import { ContentCard, ProgramCard } from '@/components/card'
import { HeadingWithSubtitle } from '@/components/common'
import { CardContainer, MainPageContainer } from '@/components/container'

const TopPage = async () => {
  const contents = await getContents()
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
      <section>
        <h2>Gyms</h2>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
        <div>abc</div>
      </section>
    </MainPageContainer>
  )
}

export default TopPage
