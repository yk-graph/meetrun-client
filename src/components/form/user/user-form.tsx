'use client'

import { useFormContext } from 'react-hook-form'

import { AdminH2Heading } from '@/components/common'
import {
  CoverImageInput,
  MultipleAreaSelectInput,
  SelectInput,
  SwitchToggleInput,
  TextareaInput,
  TextInput,
} from '@/components/input'
import { FormDescription } from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { useSelectList } from '@/hooks'
import { UserSchemaType } from '@/validations'

import { UserImageInputForm } from './user-image-input-form'

export const UserForm = ({ type }: { type: 'create' | 'update' }) => {
  const form = useFormContext<UserSchemaType>()
  const { displayUserRoleList, displayGenderList, displayAgeList, displayJobList } = useSelectList()

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <AdminH2Heading title="ユーザー情報" />
        <div className="flex items-start justify-between gap-x-4">
          {/* 名前 */}
          <div className="w-full">
            <TextInput label="名前" name="name" placeholder="山田太郎" required />
          </div>

          {/* ロール */}
          <div className="w-full">
            <SelectInput
              label="ロール"
              name="role"
              placeholder="選択してください"
              items={displayUserRoleList}
              defaultValues={form.getValues('role')}
              required
            />
          </div>
        </div>

        <div className="flex items-start justify-between gap-x-4">
          {/* メールアドレス */}
          <div className="w-full">
            <TextInput label="メールアドレス" name="email" placeholder="sample@example.com" required />
          </div>

          {/* 電話番号 */}
          <div className="w-full">
            <TextInput label="電話番号" name="tel" placeholder="090-1234-5678" required />
          </div>
        </div>

        {/* 活動エリア */}
        <MultipleAreaSelectInput
          name="activeAreaCityCodes"
          label="活動エリア"
          description="都道府県を選択した後に市区町村を選択*複数可"
          required
        />

        <div className="flex items-start justify-between gap-x-4">
          {/* 性別 */}
          <SelectInput
            label="性別"
            name="gender"
            placeholder="選択してください"
            items={displayGenderList}
            defaultValues={form.getValues('gender')}
          />

          {/* 年齢 */}
          <SelectInput
            label="年齢"
            name="age"
            placeholder="選択してください"
            items={displayAgeList}
            defaultValues={form.getValues('age')}
          />

          {/* 職業 */}
          <SelectInput
            label="職業"
            name="job"
            placeholder="選択してください"
            items={displayJobList}
            defaultValues={form.getValues('job')}
          />
        </div>

        {/* プロフィール */}
        <TextareaInput label="プロフィール" name="profile" placeholder="自己紹介・PR" />

        {/* メッセージ */}
        <TextareaInput label="メッセージ" name="message" placeholder="メンバーに対してメッセージ" />

        {/* 所属会社名 */}
        <TextInput label="所属会社名" name="company" placeholder="MeetRun株式会社" />

        {/* 役職 */}
        <TextInput label="役職" name="position" placeholder="CTO/Engineer" />

        {/* 行った旅行先 */}
        <TextInput
          label="行った旅行先"
          name="travel"
          description="複数ある場合は半角スペース もしくは 全角スペースを開けて入力してください"
          placeholder="グアム ハワイ オーストラリア"
        />

        {/* 好きなスポーツ */}
        <TextInput
          label="好きなスポーツ"
          name="sport"
          description="複数ある場合は半角スペース もしくは 全角スペースを開けて入力してください"
          placeholder="アメフト テニス 野球"
        />

        {/* マッチング機能 */}
        <div className="pt-4">
          <SwitchToggleInput
            name="requireMatching"
            label="ランニングマッチング機能"
            description="ONにすると一緒に運動したいと思ったユーザーに対してリクエストの送受信ができるようになります"
          />
        </div>
      </section>

      <section className="space-y-4">
        <AdminH2Heading title="画像情報" />
        {/* ユーザー画像 */}
        <div className="space-y-2">
          <div className="space-y-1">
            <Label>ユーザー画像</Label>
            <FormDescription>プロフィール画像の登録は任意です</FormDescription>
          </div>
          <UserImageInputForm type={type} />
        </div>

        {/* カバー画像 */}
        <CoverImageInput name="coverImage" label="カバー画像" description="カバー画像を選択してください" />
      </section>
    </div>
  )
}
