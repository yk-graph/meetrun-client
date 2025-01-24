'use client'

import { UserSearch } from '@/components/fetcher'
import { TextareaInput, TextInput } from '@/components/input'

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
          name="name"
          label="プログラム名"
          description="12文字以内で入力してください *表示は「MeetRun + ジム名」になります"
        />
        {/* SEOタイトル */}
        <TextInput name="metaTitle" label="SEOタイトル" description="40文字以内で入力してください" />
        {/* SEOディスクリプション */}
        <TextInput name="metaDescription" label="SEOディスクリプション" description="80文字以内で入力してください" />
        {/* ジムPR文章 */}
        <TextareaInput
          name="tagline"
          label="ジムPR文章"
          description="120文字以内で入力してください *改行はそのまま反映されます"
        />
        {/* アクセス情報 */}
        <TextareaInput
          name="access"
          label="アクセス情報"
          description="120文字以内で入力してください *改行はそのまま反映されます"
        />
        {/* 場所の詳細情報 */}
        <TextareaInput
          name="location"
          label="場所の詳細情報"
          description="80文字以内で入力してください *改行はそのまま反映されます"
        />
      </section>
      <section className="space-y-4">
        <h2 className="text-slate-500 border-b border-slate-300">提供するジム</h2>
        <UserSearch />
      </section>
    </div>
  )
}
