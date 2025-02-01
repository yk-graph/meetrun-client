'use client'

import { useFormContext } from 'react-hook-form'

import { AdminFormHeading } from '@/components/common'
import { SelectInput, TextareaInput, TextInput } from '@/components/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { useSelectList } from '@/hooks'
import { ProgramSchemaType } from '@/validations'

import { ProgramCreatorInputForm } from './program-creator-input-form'
import { ProgramImageInputForm } from './program-image-input-form'
import { ProgramNoteInputForm } from './program-note-input-form'

export const ProgramForm = ({ type }: { type: 'create' | 'update' }) => {
  const form = useFormContext<ProgramSchemaType>()
  const { displayCategoryList } = useSelectList()

  const watchNotes = form.watch('notes') || []

  const handleAddNotes = () => {
    const noteCount = form.getValues('notes')?.length

    if (!noteCount) {
      form.setValue('notes', [{ title: '', body: '' }], {
        shouldValidate: true,
        shouldDirty: true,
      })
    } else {
      form.setValue('notes', [...form.getValues('notes'), { title: '', body: '' }], {
        shouldValidate: true,
        shouldDirty: true,
      })
    }
  }

  const handleRemoveNotes = (index: number) => {
    form.setValue(
      'notes',
      watchNotes.filter((_, i) => i !== index),
      {
        shouldValidate: true,
        shouldDirty: true,
      },
    )
  }

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <AdminFormHeading title="プログラム提供者情報" subText="必ず1名以上を選択 *複数選択可" />
        {/* プログラム提供者 */}
        <div className="space-y-2">
          <Label className="text-sm">プログラム提供者</Label>
          <ProgramCreatorInputForm />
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
          description="改行はそのまま反映されます"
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
          placeholder="プログラムを受講する際の案内, 注意事項, 持ち物, 当日の連絡方法など"
          description="改行はそのまま反映されます"
        />
      </section>

      <section className="space-y-4">
        <AdminFormHeading
          title="プログラム画像"
          subText="画像ファイルが大きすぎると登録できないので圧縮ツールなどでサイズを調整してください"
        />
        <ProgramImageInputForm type={type} />
      </section>

      <section className="space-y-4">
        <AdminFormHeading title="プログラム補足情報" />
        <Badge onClick={handleAddNotes}>+情報を追加</Badge>
        {/* 補足情報 */}
        {watchNotes &&
          watchNotes.map((note, index) => (
            <ProgramNoteInputForm key={index} note={note} count={index} type={type} handleRemove={handleRemoveNotes} />
          ))}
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
