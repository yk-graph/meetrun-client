import { MainPageContainer } from '@/components/container'

interface ProgramPageProps {
  params: {
    programId: string
  }
}

const ProgramPage = ({ params }: ProgramPageProps) => {
  const { programId } = params

  return (
    <MainPageContainer coverImage={'/images/common/top-main.jpg'} title={programId} tagline={programId}>
      <section>
        <h2>プログラムの説明文章</h2>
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
      <section>
        <h2>プログラムの監修者（1名もしくは複数）</h2>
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
      <section>
        <h2>{programId}のプログラムを展開しているジムの一覧（Map）</h2>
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

export default ProgramPage
