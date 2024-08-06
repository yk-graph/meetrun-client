import { MainPageContainer } from '@/components/container'

// Programの一覧を取得する -> カードにして表示する
// Gymの一覧を全て取得する（取得するのは ジム名, imageUrl, lat, lng, ジムが運営するプログラム一覧） -> Map内で表示する

interface GymDetailPageProps {
  params: {
    gymId: string
  }
}

const GymDetailPage = ({ params }: GymDetailPageProps) => {
  const { gymId } = params

  return (
    <MainPageContainer
      coverImage={'/images/common/top-main.jpg'}
      title={gymId}
      tagline={gymId}
      headContents={<div className="text-lg text-white">これはHeadContentsです</div>}
    >
      <section>
        <h2>ジムの説明文章</h2>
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
        <h2>ジムの監修者（1名もしくは複数）</h2>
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
        <h2>{gymId}のプログラムを展開しているジムの一覧（Map）</h2>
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

export default GymDetailPage
