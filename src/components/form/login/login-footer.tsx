'use client'

import { useRouter } from 'next/navigation'

import { LoadingButton } from '@/components/ui/loading-button'
import { useLoginModal } from '@/stores'

interface Props {
  isDisabled: boolean
  isPending: boolean
}

export const LoginFooter = ({ isDisabled, isPending }: Props) => {
  const router = useRouter()
  const { onClose } = useLoginModal()

  const handleRedirectRegister = () => {
    router.push('/register')
    onClose()
  }

  const handleRedirectPasswordForget = () => {
    router.push('/password-forget')
    onClose()
  }

  return (
    <div className="w-full space-y-2">
      {/* Tips: formとsubmitボタンとコンポーネントが同一でない場合、formのidをsubmitボタンのformタグに指定すると動作する */}
      <LoadingButton
        form="login-form"
        type={'submit'}
        disabled={isDisabled}
        loading={isPending}
        size={'sm'}
        className="w-full"
      >
        ログイン
      </LoadingButton>
      <div className="flex items-center justify-between">
        <button className="text-sm underline cursor-pointer" onClick={handleRedirectRegister}>
          会員登録
        </button>
        <button className="text-sm underline cursor-pointer" onClick={handleRedirectPasswordForget}>
          パスワードを忘れた方
        </button>
      </div>
    </div>
  )
}
