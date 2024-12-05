'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { memo } from 'react'
import { useFormContext } from 'react-hook-form'

import { Heading } from '@/components/common'
import { FormInputContainer, GridContainer } from '@/components/container'
import { CalenderDateInput, ImageInput, SelectInput, TextareaInput, TextInput } from '@/components/input'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { PROGRAM_CATEGORY } from '@/constants'
import { type SpotProgramSchemaType } from '@/validations'

export const CreateSpotProgramForm = () => {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Tips: useFormContextを使うと、親コンポーネントで定義したFormProviderの値を取得できる
  const {
    formState: { isValid, errors },
  } = useFormContext<SpotProgramSchemaType>()

  // Tips: React.memoを使うと、propsが変更されない限り再レンダリングされない
  const MemorizeCalenderDateInput = memo(CalenderDateInput)
  const MemorizeImageInput = memo(ImageInput)

  const limitDateError = errors.limitAt?.message

  const handleClickBack = () => {
    confirm('今までの入力内容は保存されませんがよろしいですか？')
    router.push(`/programs/new?gymId=${searchParams.get('gymId')}`)
  }

  return (
    <FormInputContainer>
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
        <MemorizeImageInput name="imageFile" label="プログラム画像" description="5MB以下 JPEGまたはPNG画像" />
      </GridContainer>

      <Separator />

      <Heading
        tag="h3"
        text="プログラムの開催日時設定"
        description={
          <div className="space-y-1">
            <p className="text-sm text-slate-500">開催する日時と募集を受けつける日時を指定してください</p>
            {limitDateError && <p className="text-sm text-red-500 font-bold">{limitDateError}</p>}
          </div>
        }
      />

      {/* startAt */}
      <MemorizeCalenderDateInput
        dateName="startAt.date"
        dateLabel="開催日時"
        hourName="startAt.hour"
        hourLabel="開始時間"
        minuteName="startAt.minute"
        minuteLabel="開始分"
      />

      {/* limitAt */}
      <MemorizeCalenderDateInput
        dateName="limitAt.date"
        dateLabel="募集受付日時"
        hourName="limitAt.hour"
        hourLabel="開始時間"
        minuteName="limitAt.minute"
        minuteLabel="開始分"
      />

      <Separator />

      <Heading
        tag="h3"
        text="プログラムの詳細情報"
        description={
          <p className="text-sm text-slate-500">
            プログラムのタイムスケジュールやメニュー内容、持ち物の情報や注意事項など、必要な情報があれば最大4つまで登録してください（こちらの項目の入力は任意です）
          </p>
        }
      />

      {/* 詳細情報1 */}
      <div className="border border-slate-100 rounded-md p-4 space-y-4">
        <TextInput name="programNotes.0.title" label="タイトル" placeholder="例）集合場所" />
        <TextareaInput
          name="programNotes.0.content"
          label="詳細情報"
          rows={3}
          placeholder={`例）ジムの所在地の近くに集合します。${'\n'}詳細はエントリー後にプログラムのチャット欄で告知します。`}
        />
      </div>

      {/* 詳細情報2 */}
      <div className="border border-slate-100 rounded-md p-4 space-y-4">
        <TextInput name="programNotes.1.title" label="タイトル" placeholder="例）タイムテーブル" />
        <TextareaInput
          name="programNotes.1.content"
          label="詳細情報"
          rows={3}
          placeholder={`例）15min：ストレッチ${'\n'}30min：有酸素運動${'\n'}15min：自重トレーニング`}
        />
      </div>

      {/* 詳細情報3 */}
      <div className="border border-slate-100 rounded-md p-4 space-y-4">
        <TextInput name="programNotes.2.title" label="タイトル" placeholder="例）持ち物" />
        <TextareaInput
          name="programNotes.2.content"
          label="詳細情報"
          rows={3}
          placeholder={`例）・動きやすい服装・運動靴${'\n'}・水・スポーツドリンク${'\n'}・タオル`}
        />
      </div>

      {/* 詳細情報4 */}
      <div className="border border-slate-100 rounded-md p-4 space-y-4">
        <TextInput name="programNotes.3.title" label="タイトル" placeholder="例）注意事項" />
        <TextareaInput
          name="programNotes.3.content"
          label="詳細情報"
          rows={3}
          placeholder={`例）・貴重品の管理は各自責任を持って管理してください。${'\n'}・近くにお手洗いがない場合がありますので、運動前にはお済ませください。`}
        />
      </div>

      <Separator />

      {/* 公開について */}
      <div className="p-3 bg-secondary rounded-md space-y-1">
        <p className="text-sm text-white">作成したプログラムは「非公開」状態として保存されます。</p>
        <p className="text-sm text-white">
          画面右上のメニューから「プログラム管理」をクリックすると作成したプログラム一覧を確認できます。
        </p>
        <p className="text-sm text-white">内容を確認し「公開」ボタンをクリックするとプログラムが公開されます。</p>
      </div>

      {/* Button */}
      <div className="flex items-center justify-between">
        <Button size={'sm'} type={'reset'} variant={'outline'} onClick={handleClickBack}>
          戻る
        </Button>
        <Button size={'sm'} type={'submit'} disabled={!isValid}>
          作成する
        </Button>
      </div>
    </FormInputContainer>
  )
}
