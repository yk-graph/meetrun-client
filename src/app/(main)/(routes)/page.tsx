import { MainPageContainer } from '@/components/container'

// Programの一覧を取得する -> カードにして表示する
// Gymの一覧を全て取得する（取得するのは ジム名, imageUrl, lat, lng, ジムが運営するプログラム一覧） -> Map内で表示する

const TopPage = () => {
  return (
    <MainPageContainer coverImage="Image here..." title="TopPage">
      <section>
        <h2>Programs</h2>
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
