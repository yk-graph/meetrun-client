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

  const handleSwitchAuthModal = () => {
    router.push('/register')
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
        <button className="text-sm underline cursor-pointer" onClick={handleSwitchAuthModal}>
          会員登録
        </button>
        <button className="text-sm underline cursor-pointer" onClick={() => router.push('/password-forget')}>
          パスワードを忘れた方
        </button>
      </div>
    </div>
  )
}
