'use client'

import { useFormContext } from 'react-hook-form'

import { RegisterForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useAuthModal } from '@/stores'
import { LoginSchemaType } from '@/validations'

export const LoginFooter = () => {
  const {
    formState: { isValid, isDirty, isSubmitting },
  } = useFormContext<LoginSchemaType>()

  const { setContent } = useAuthModal()

  const isButtonDisabled = !isValid || !isDirty || isSubmitting

  const handleChangeRegister = () => {
    setContent(<RegisterForm />)
  }

  return (
    <div className="w-full space-y-2">
      <Button form="register-form" type={'submit'} disabled={isButtonDisabled} size={'sm'} className="w-full">
        登録
      </Button>
      <div className="text-sm text-center">
        会員登録は
        <button className="underline cursor-pointer" onClick={handleChangeRegister}>
          こちら
        </button>
      </div>
    </div>
  )
}
