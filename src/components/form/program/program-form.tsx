'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useFormContext } from 'react-hook-form'

import { AdminFormHeading } from '@/components/common'
import { GridContainer } from '@/components/container'
import { ImageInput, SelectInput, TextareaInput, TextInput } from '@/components/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { useSelectList } from '@/hooks'
import { ProgramSchemaType } from '@/validations'

import { CreatorInputForm } from './creator-input-form'

interface Props {
  type: 'create' | 'update'
}

export const ProgramForm = ({ type }: Props) => {
  const form = useFormContext<ProgramSchemaType>()
  const { displayCategoryList } = useSelectList()
  const [addImage, setAddImage] = useState(type === 'update') // 画像追加ボタンの表示制御

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <AdminFormHeading title="プログラム提供者情報" subText="必ず1名以上を選択 *複数選択可" />
        {/* プログラム提供者 */}
        <div className="space-y-2">
          <Label className="text-sm">プログラム提供者</Label>
          <CreatorInputForm />
        </div>

        {/* 提供者からのメッセージ */}
        <TextareaInput name="message" label="提供者からのメッセージ" description="改行はそのまま反映されます" />
      </section>

      <section className="space-y-4">
        <AdminFormHeading title="プログラム情報" subText="すべての項目は入力必須です" />
        {/* タイトル */}
        <TextareaInput
          rows={2}
          name="title"
          label="タイトル"
          placeholder="平日出勤前のワークアウトでアンチエイジング&ダイエット"
          description="30文字以内で設定してください *改行はそのまま反映されます"
        />

        {/* プログラム内容 */}
        <TextareaInput
          name="description"
          label="プログラム内容"
          placeholder="プログラムの内容, PR文章, タイムスケジュール, 特徴, 対象者 などの情報を入力"
          description="改行はそのまま反映されます"
        />

        {/* カテゴリー */}
        <SelectInput
          name="category"
          label="カテゴリー"
          placeholder="カテゴリー"
          items={displayCategoryList}
          defaultValues={form.getValues('category')}
        />

        {/* プログラム費用 */}
        <TextInput name="fee" label="プログラム費用" description="10文字以内で入力してください" />

        {/* プログラム詳細情報 */}
        <TextareaInput
          name="info"
          label="プログラム詳細情報"
          placeholder="プログラムを受講する際の案内, 注意事項, 持ち物, 集合場所, 当日の連絡方法など"
          description="改行はそのまま反映されます"
        />
      </section>

      <section className="space-y-4">
        <AdminFormHeading
          title="プログラム画像"
          subText="画像ファイルが大きすぎると登録できないので圧縮ツールなどでサイズを調整してください"
        />

        {/* 既存の画像URL *更新のみ */}
        {type === 'update' && (
          <GridContainer minmax={480} gap={4}>
            <Button variant={'outline'} type="reset" onClick={() => setAddImage((prev) => !prev)}>
              {addImage ? '現在の画像から変更する' : '画像を変更せずに登録されている画像を使う'}
            </Button>
            <div className="relative aspect-video bg-stone-50 rounded-md overflow-hidden">
              <Image
                src={form.getValues('currentImageUrl')!}
                alt="プログラム画像"
                fill
                sizes="100%"
                priority={true}
                className="absolute object-cover"
              />
            </div>
          </GridContainer>
        )}
        {/* プログラムの画像 */}
        {(type === 'create' || !addImage) && (
          <GridContainer minmax={480} gap={4}>
            <ImageInput name="imageFile" label="プログラムの画像" description="5MB以下 JPEGまたはPNG画像" />
          </GridContainer>
        )}
      </section>

      <section className="space-y-4">
        <AdminFormHeading title="SEO情報" />
        {/* SEOタイトル */}
        <TextInput name="metaTitle" label="SEOタイトル" description="40文字以内で入力してください" />

        {/* SEOディスクリプション */}
        <TextInput name="metaDescription" label="SEOディスクリプション" description="80文字以内で入力してください" />
      </section>
    </div>
  )
}
