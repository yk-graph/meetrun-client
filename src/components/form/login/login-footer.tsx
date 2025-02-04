import { LoadingButton } from '@/components/ui/loading-button'
import Link from 'next/link'

interface Props {
  isDisabled: boolean
  isPending: boolean
}

export const LoginFooter = ({ isDisabled, isPending }: Props) => {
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
      <div className="text-sm text-center">
        メンバー登録は
        <button className="underline cursor-pointer">
          <Link href={'/register'}>こちら</Link>
        </button>
      </div>
    </div>
  )
}
