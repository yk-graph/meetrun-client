import { getPrograms } from '@/actions/programs'
import { ProgramCard } from '@/components/card'
import { FullImageCardWrapper, HeadingWithSubtitle } from '@/components/common'
import { CardContainer, MainPageContainer } from '@/components/container'

const TopPage = async () => {
  const programs = await getPrograms({})

  return (
    <MainPageContainer coverImage="/images/common/top-main.jpg" title="TopPage">
      <section>
        <HeadingWithSubtitle heading="運動プログラム" subTitle="Programs" />
        {programs && (
          <CardContainer>
            {programs.map((program) => (
              <FullImageCardWrapper imageUrl={program.imageUrl} href={`/programs/${program.id}`} key={program.id}>
                <ProgramCard
                  label={program.category.label}
                  title={program.title}
                  campaign={program.campaign}
                  supervisorUrl={program.supervisors.find((item) => item.programId === program.id)?.user.avatarUrl}
                />
              </FullImageCardWrapper>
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
