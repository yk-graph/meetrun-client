'use client'

import { useFormContext } from 'react-hook-form'

import { Heading } from '@/components/common'
import { FormInputContainer } from '@/components/container'
import { ProgramCreateNotesSection, ProgramCreateSection, ProgramCreateSelectGymSection } from '@/components/section'
import { Separator } from '@/components/ui/separator'
import { ProgramSchemaType } from '@/validations'

export const CreateProgramForm = () => {
  // Tips: useFormContextを使うと、親コンポーネントで定義したFormProviderの値を取得できる
  const { watch } = useFormContext<ProgramSchemaType>()

  // ジムが選択されたかどうかを監視
  const isSelectGym = watch('gymId')

  return (
    <FormInputContainer>
      <Heading
        tag="h3"
        text="提供するジムを選択"
        description={
          <p className="text-sm text-slate-500">
            プログラムを提供するジムを選択してください。ジムが選択されると、プログラムの作成項目が表示されます
          </p>
        }
      />

      {/* ジム選択 */}
      <ProgramCreateSelectGymSection />

      {/* ジムが選択された場合はプログラムの必要項目を入力する */}
      {isSelectGym && (
        <>
          <Separator />
          {/* プログラムの基本情報 */}
          <ProgramCreateSection />

          <Separator />
          {/* プログラムの詳細情報 */}
          <ProgramCreateNotesSection />
        </>
      )}
    </FormInputContainer>
  )
}
