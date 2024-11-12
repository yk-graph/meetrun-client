'use client'

import { useFormContext } from 'react-hook-form'

import { LoginForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useAuthModal } from '@/stores'
import { RegisterSchemaType } from '@/validations'

export const RegisterFooter = () => {
  const {
    formState: { isValid, isDirty, isSubmitting },
  } = useFormContext<RegisterSchemaType>()

  const { setContent } = useAuthModal()

  const isButtonDisabled = !isValid || !isDirty || isSubmitting

  const handleChangeLogin = () => {
    setContent(<LoginForm />)
  }

  return (
    <div className="w-full space-y-2">
      <Button form="register-form" type={'submit'} disabled={isButtonDisabled} size={'sm'} className="w-full">
        登録
      </Button>
      <div className="text-sm text-center">
        ログインは
        <button className="underline cursor-pointer" onClick={handleChangeLogin}>
          こちら
        </button>
      </div>
    </div>
  )
}
