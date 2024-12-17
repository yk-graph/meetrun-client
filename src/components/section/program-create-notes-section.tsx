'use client'

import { Heading } from '@/components/common'
import { TextareaInput, TextInput } from '@/components/input'

export const ProgramCreateNotesSection = () => {
  return (
    <>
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
    </>
  )
}
