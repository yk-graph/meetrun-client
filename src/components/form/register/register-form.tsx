'use client'

import { MultipleAreaSelectInput, PasswordInput, SwitchToggleInput, TextInput } from '@/components/input'

import { RegisterImageInputForm } from './register-image-input-form'
import { Label } from '@/components/ui/label'
import { FormDescription } from '@/components/ui/form'

export const RegisterForm = () => {
  return (
    <section className="space-y-4 mb-8">
      {/* 名前 */}
      <TextInput label="名前" name="name" placeholder="山田太郎" required />

      {/* メールアドレス */}
      <TextInput label="メールアドレス" name="email" type="email" placeholder="example@sample.com" required />

      {/* 電話番号 */}
      <TextInput label="電話番号" name="tel" placeholder="090-1234-5678" required />

      {/* 活動エリア */}
      <MultipleAreaSelectInput
        name="activeAreaCityCodes"
        label="活動エリア"
        description="都道府県を選択した後に市区町村を選択*複数可"
        required
      />

      {/* ユーザー画像 */}
      <div className="space-y-2">
        <div className="space-y-1">
          <Label>ユーザー画像</Label>
          <FormDescription>プロフィール画像の登録は任意です</FormDescription>
        </div>
        <RegisterImageInputForm />
      </div>

      {/* パスワード */}
      <PasswordInput label="パスワード" name="password" placeholder="8文字以上" required />

      {/* パスワード確認 */}
      <PasswordInput label="パスワード確認" name="confirmPassword" placeholder="8文字以上" required />

      {/* マッチング機能 */}
      <div className="pt-4">
        <SwitchToggleInput
          name="requireMatching"
          label="ランニングマッチング機能"
          description="ONにすると一緒に運動したいと思ったユーザーに対してリクエストの送受信ができるようになります"
        />
      </div>
    </section>
  )
}
