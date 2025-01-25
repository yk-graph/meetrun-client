'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { PropsWithChildren, useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { register } from '@/actions'
import { ModalContentContainer } from '@/components/container'
import { RegisterFooter } from '@/components/form'
import { useRegisterModal } from '@/stores'
import { RegisterSchema, RegisterSchemaType } from '@/validations'

export const RegisterProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useRegisterModal()

  const form = useForm<RegisterSchemaType>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      email: '',
    },
  })
  const { formState } = form
  const isDisabled = !formState.isValid

  const onSubmit = (values: RegisterSchemaType) => {
    startTransition(() => {
      register(values)
        .then((res) => {
          if (!res.success) {
            throw new Error(res.error)
          }
          toast.success(res.data)
        })
        .catch((error) => toast.error(error.message))
        .finally(() => {
          form.reset()
          router.refresh()
          onClose()
        })
    })
  }

  return (
    <FormProvider {...form}>
      {/* Tips: formとsubmitボタンとコンポーネントが同一でない場合、formのidをsubmitボタンのformタグに指定すると動作する */}
      <form id="register-form" onSubmit={form.handleSubmit(onSubmit)}>
        <ModalContentContainer
          title="会員登録"
          footerContents={<RegisterFooter isDisabled={isDisabled} isPending={isPending} />}
        >
          {children}
        </ModalContentContainer>
      </form>
    </FormProvider>
  )
}
