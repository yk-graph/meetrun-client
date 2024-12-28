'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useFormContext } from 'react-hook-form'

import { FormInputContainer, GridContainer } from '@/components/container'
import {
  CoverImageInput,
  ImageInput,
  MultipleAreaSelectInput,
  SelectInput,
  SwitchToggleInput,
  TextareaInput,
  TextInput,
} from '@/components/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { AGE, GENDER, JOB } from '@/constants'
import { type UpdateUserSchemaType } from '@/validations'

export const UserForm = () => {
  const { getValues } = useFormContext<UpdateUserSchemaType>()
  const [isAddAvatar, setIsAddAvatar] = useState(false)

  return (
    <FormInputContainer>
      {/* email */}
      <TextInput
        name="email"
        label="email"
        type="email"
        description="登録されたメールアドレスは変更できません"
        disabled
      />

      {/* name */}
      <TextInput name="name" label="名前" placeholder="名前を入力してください" />

      <GridContainer minmax={200} gap={4}>
        {/* gender */}
        <SelectInput
          name="gender"
          label="性別"
          defaultValues={getValues('gender')}
          items={Object.entries(GENDER).map(([key, value]) => ({ value: key, label: value }))}
        />

        {/* age */}
        <SelectInput
          name="age"
          label="年齢"
          defaultValues={getValues('age')}
          items={Object.entries(AGE).map(([key, value]) => ({ value: key, label: value }))}
        />

        {/* job */}
        <SelectInput
          name="job"
          label="職業"
          defaultValues={getValues('job')}
          items={Object.entries(JOB).map(([key, value]) => ({ value: key, label: value }))}
        />
      </GridContainer>

      {/* activeAreaCityCodes */}
      <MultipleAreaSelectInput
        name="activeAreaCityCodes"
        label="活動エリア"
        description="都道府県を選択した後に市区町村を選択*複数可"
      />

      {/* currentAvatarUrl */}
      <div className="space-y-2">
        <Label>現在のアバター画像</Label>
        <GridContainer minmax={320} gap={4}>
          <div className="relative w-full aspect-video bg-slate-300 rounded-md overflow-hidden">
            <Image
              src={getValues('currentAvatarUrl') || '/image/common/default-user.png'}
              alt="カバー画像"
              fill
              sizes="100%"
              priority={true}
              className="absolute object-cover"
            />
          </div>
          <Button size={'sm'} variant={'outline'} type={'reset'} onClick={() => setIsAddAvatar((prev) => !prev)}>
            {isAddAvatar ? '既存のアバター画像を使う' : 'アバター画像を変更する'}
          </Button>
          {/* </div> */}
        </GridContainer>
      </div>

      {/* imageFile */}
      {isAddAvatar && (
        <GridContainer minmax={320} gap={4}>
          <ImageInput name="imageFile" label="アバター画像" description="5MB以下 JPEGまたはPNG画像" />
        </GridContainer>
      )}

      {/* coverImage */}
      <CoverImageInput name="coverImage" label="カバー画像" description="カバー画像を選択してください" />

      {/* profile */}
      <TextareaInput
        name="profile"
        label="プロフィール"
        placeholder={`例）はじめまして！！運動習慣を身に付けたくて登録しました！${'\n'}学生時代は野球に打ち込んでいました。体動かしたり野球したり、楽しく運動ができる人が見つかれば嬉しいです！${'\n'}どうぞよろしくお願いします！`}
        description="プロフィール文章を200文字以内で入力してください"
      />

      {/* company */}
      <TextInput
        name="company"
        label="所属会社"
        placeholder="例）MeetRun株式会社"
        description="20文字以内で入力してください"
      />

      {/* position */}
      <TextInput
        name="position"
        label="役職"
        placeholder="例）フロントエンドエンジニア"
        description="20文字以内で入力してください"
      />

      {/* requireMatching */}
      <SwitchToggleInput
        name="requireMatching"
        label="ランニングマッチング機能"
        description="ONにすると一緒に運動したいと思ったユーザーに対してリクエストの送受信ができるようになります"
      />
    </FormInputContainer>
  )
}
