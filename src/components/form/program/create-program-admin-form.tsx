'use client'

import { GridContainer } from '@/components/container'
import { UserSearch } from '@/components/fetcher'
import { ImageInput, SelectInput, TextareaInput, TextInput } from '@/components/input'
import { PROGRAM_CATEGORY } from '@/constants'

export const CreateProgramAdminForm = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-sm text-slate-500 font-bold border-b border-slate-300">プログラム提供者</h2>
        <UserSearch />
      </section>

      <section className="space-y-4">
        <h2 className="text-sm text-slate-500 font-bold border-b border-slate-300">プログラム情報</h2>

        {/* プログラム名 */}
        <TextInput
          name="title"
          label="プログラムのタイトル"
          description="20文字以内で入力してください *ユーザー画面の表示は「プログラムのタイトル + in MeetRunジム名」になります"
        />

        {/* category */}
        <SelectInput
          name="category"
          label="カテゴリー"
          description="プログラムのカテゴリーを選択してください"
          items={Object.entries(PROGRAM_CATEGORY).map(([key, value]) => ({ value: key, label: value }))}
        />

        {/* imageFile */}
        <GridContainer minmax={360} gap={8}>
          <ImageInput name="imageFile" label="プログラム画像" description="5MB以下 JPEGまたはPNG画像" />
        </GridContainer>

        {/* 提供者からのメッセージ */}
        <TextareaInput
          name="message"
          label="提供者からのメッセージ"
          description="120文字以内で入力してください *改行はそのまま反映されます"
        />

        {/* SEOタイトル */}
        <TextInput name="metaTitle" label="SEOタイトル" description="40文字以内で入力してください" />

        {/* SEOディスクリプション */}
        <TextInput name="metaDescription" label="SEOディスクリプション" description="80文字以内で入力してください" />
      </section>

      <section className="space-y-4">
        <h2 className="text-slate-500 border-b border-slate-300">提供するジム</h2>
        <UserSearch />
      </section>
    </div>
  )
}
