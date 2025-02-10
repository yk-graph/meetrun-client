export const dynamic = 'force-static'

import { Heading } from '@/components/common'
import { PageContainer } from '@/components/container'
import { InfoRow } from '@/components/row'
import { MainTopContent } from '@/components/template'

const CompanyPage = async () => {
  return (
    <PageContainer
      containerSize="md"
      topContent={<MainTopContent coverImage={'/image/common/meet-0.jpg'} title={'About Us'} containerPCHeight="sm" />}
    >
      <section>
        <Heading tag="h2" text="人間が本来持っている美しさを取り戻す" subText="Vison" />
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
        <Heading tag="h2" text="会社概要" subText="Infomation" />
        <div className="space-y-4">
          <InfoRow title="会社名" body="MeetRun株式会社" />
          <InfoRow title="設立" body="2021年12月" />
          <InfoRow title="資本金" body="500万円" />
          <InfoRow
            title="所在地"
            body={`〒150-0013\n東京都渋谷区恵比寿1丁目5番7号\n昭和えびすビル・スタートアップえびす501号`}
          />
          <InfoRow title="事業内容" body={`アウトドアフィットネスジムwebサービス「MeetRun」の運営`} />
        </div>
      </section>
    </PageContainer>
  )
}

export default CompanyPage
