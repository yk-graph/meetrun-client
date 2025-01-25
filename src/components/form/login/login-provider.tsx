'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { PropsWithChildren, useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { login } from '@/actions'
import { ModalContentContainer } from '@/components/container'
import { LoginFooter } from '@/components/form'
import { useLoginModal } from '@/stores'
import { LoginSchema, LoginSchemaType } from '@/validations'

export const LoginProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useLoginModal()

  const form = useForm<LoginSchemaType>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })
  const { formState } = form
  const isDisabled = !formState.isValid || !formState.isDirty

  const onSubmit = (values: LoginSchemaType) => {
    startTransition(() => {
      login(values)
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
      <form id="login-form" onSubmit={form.handleSubmit(onSubmit)}>
        <ModalContentContainer
          title="ログイン"
          footerContents={<LoginFooter isDisabled={isDisabled} isPending={isPending} />}
        >
          {children}
        </ModalContentContainer>
      </form>
    </FormProvider>
  )
}
