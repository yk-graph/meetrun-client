import { HeadingWithSubtitle } from '@/components/common'
import { MainPageContainer, NarrowContainer } from '@/components/container'
import { DetailRow } from '@/components/row'

const CompanyPage = async () => {
  return (
    <MainPageContainer coverImage="/images/common/corporate-main.jpg" title="About Us">
      <NarrowContainer>
        <section>
          <HeadingWithSubtitle heading="人間が本来持っている美しさを取り戻す" subTitle="Vison" />
          <p className="break-words whitespace-pre-wrap leading-8">
            人間が本来持っている美しさを取り戻す。
            <br />
            そのためにアウトドアフィットネスジム「MeetRun」を運営しています。
            <br />
            テクノロジーの発達により人類は人間らしさを失いつつあると考えています。
            <br />
            「友達と思いっきり笑うこと」「友達と何かを成し遂げ達成感に満ち溢れること」「自然の中で生きること」
            <br />
            大自然の中で気の合う仲間と体を動かし思いっきり笑う。
            <br />
            この3つをユーザーに提供することで人間が本来持っているココロとカラダの美しさを取り戻して欲しいと思います。
          </p>
        </section>
        <section>
          <HeadingWithSubtitle heading="会社概要" subTitle="Infomation" />
          <div className="space-y-4">
            <DetailRow label="会社名" labelSize="md" value="株式会社MeetRun" />
            <DetailRow label="設立" labelSize="md" value="2021年12月" />
            <DetailRow label="資本金" labelSize="md" value="500万円" />
            <DetailRow
              label="所在地"
              labelSize="md"
              value={`〒150-0013\n東京都渋谷区恵比寿1丁目5番7号\n昭和えびすビル・スタートアップえびす501号`}
            />
            <DetailRow label="事業内容" labelSize="md" value="フィットネスジムwebサービス「Meet Run」の運営" />
          </div>
        </section>
      </NarrowContainer>
    </MainPageContainer>
  )
}

export default CompanyPage
