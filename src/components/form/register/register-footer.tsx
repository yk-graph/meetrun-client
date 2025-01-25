'use client'

import { LoadingButton } from '@/components/ui/loading-button'
import { useLoginModal, useRegisterModal } from '@/stores'

interface Props {
  isDisabled: boolean
  isPending: boolean
}

export const RegisterFooter = ({ isDisabled, isPending }: Props) => {
  const loginModal = useLoginModal()
  const registerModal = useRegisterModal()

  const handleSwitchAuthModal = () => {
    registerModal.onClose()
    loginModal.onOpen()
  }

  return (
    <div className="w-full space-y-2">
      {/* Tips: formとsubmitボタンとコンポーネントが同一でない場合、formのidをsubmitボタンのformタグに指定すると動作する */}
      <LoadingButton
        form="register-form"
        type={'submit'}
        disabled={isDisabled}
        loading={isPending}
        size={'sm'}
        className="w-full"
      >
        会員登録
      </LoadingButton>
      <div className="text-sm text-center">
        ログインは
        <button className="underline cursor-pointer" onClick={handleSwitchAuthModal}>
          こちら
        </button>
      </div>
    </div>
  )
}
