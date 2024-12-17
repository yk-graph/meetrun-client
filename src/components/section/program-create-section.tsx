'use client'

import { Heading } from '@/components/common'
import { GridContainer } from '@/components/container'
import { ImageInput, SelectInput, TextareaInput, TextInput } from '@/components/input'
import { PROGRAM_CATEGORY } from '@/constants'

export const ProgramCreateSection = () => {
  return (
    <>
      <Heading
        tag="h3"
        text="プログラムの基本情報"
        description={
          <p className="text-sm text-slate-500">
            プログラムのタイトルや説明文、カテゴリー、プログラム費用、プログラム画像などの基本情報を入力してください
          </p>
        }
      />
      {/* title */}
      <TextInput
        name="title"
        label="タイトル"
        placeholder="例）毎週水曜の夜の時間を楽しもう！"
        description="20文字以内で入力してください"
      />

      {/* description */}
      <TextareaInput
        name="description"
        label="説明文"
        placeholder={`例）週の真ん中の水曜日をランニングして有効に使いませんか？${'\n'}走る場所は皇居ランを考えていますが、参加者の皆さんの意見を聞きながら柔軟に決めたいと思っています！`}
        description="プログラムの概要を120文字以内で入力してください"
      />

      {/* message */}
      <TextareaInput
        name="message"
        label="メッセージ"
        placeholder={`例）週の真ん中の水曜日をランニングして有効に使いませんか？${'\n'}走る場所は皇居ランを考えていますが、参加者の皆さんの意見を聞きながら柔軟に決めたいと思っています！`}
        description="プログラム提供者からのメッセージを120文字以内で入力してください"
      />

      <GridContainer minmax={320} gap={4}>
        {/* category */}
        <SelectInput
          name="category"
          label="カテゴリー"
          description="プログラムのカテゴリーを選択してください"
          items={Object.entries(PROGRAM_CATEGORY).map(([key, value]) => ({ value: key, label: value }))}
        />

        {/* programFee */}
        <TextInput
          name="programFee"
          label="プログラム費用"
          placeholder="例）1,000円 , 初回無料 など"
          description="参加者に分かりやすい表記で入力してください"
        />
      </GridContainer>

      {/* imageFile */}
      <GridContainer minmax={320} gap={4}>
        <ImageInput name="imageFile" label="プログラム画像" description="5MB以下 JPEGまたはPNG画像" />
      </GridContainer>
    </>
  )
}
