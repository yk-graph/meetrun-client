'use client'

import { FormInputContainer } from '@/components/container'
import { PasswordInput, SelectInput, MultipleAreaSelectInput, TextInput, SwitchToggleInput } from '@/components/input'
import { AGE, GENDER, JOB } from '@/constants'

export const ActiveFormInput = () => {
  return (
    <FormInputContainer>
      {/* email */}
      <TextInput
        name="email"
        label="email"
        type="email"
        description="登録されたメールアドレスが使用されます"
        disabled
      />

      {/* name */}
      <TextInput name="name" label="名前" placeholder="名前を入力してください" />

      <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(200px,1fr))]">
        {/* gender */}
        <SelectInput
          name="gender"
          label="性別"
          items={Object.entries(GENDER).map(([key, value]) => ({ value: key, label: value }))}
        />

        {/* age */}
        <SelectInput
          name="age"
          label="年齢"
          items={Object.entries(AGE).map(([key, value]) => ({ value: key, label: value }))}
        />

        {/* job */}
        <SelectInput
          name="job"
          label="職業"
          items={Object.entries(JOB).map(([key, value]) => ({ value: key, label: value }))}
        />
      </div>

      {/* activeAreaCityCodes */}
      <MultipleAreaSelectInput
        name="activeAreaCityCodes"
        label="活動エリア"
        description="都道府県を選択した後に市区町村を選択*複数可"
      />

      {/* password */}
      <PasswordInput
        name="password"
        label="パスワード"
        description="8文字以上20文字以内 英字大文字・小文字 数字を1文字以上入力してください"
      />

      {/* confirmPassword */}
      <PasswordInput name="confirmPassword" label="パスワード*確認用" />

      {/* requireMatching */}
      <SwitchToggleInput
        name="requireMatching"
        label="ランニングマッチング機能"
        description="ONにすると一緒に運動したいと思ったユーザーに対してリクエストの送受信ができるようになります"
      />
    </FormInputContainer>
  )
}
