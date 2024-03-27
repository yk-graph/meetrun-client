'use client'

import { PostFormHeading } from '@/components/post'
import { Button } from '@/components/ui/button'
import { useLoginModal, usePostEditModal } from '@/stores'

const RedirectLogin = () => {
  const postEditModal = usePostEditModal()
  const loginModal = useLoginModal()

  const handleClickLogin = () => {
    postEditModal.onClose()
    loginModal.onOpen()
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <PostFormHeading
        label=""
        title="ログインしてください"
        description={
          <p className="text-slate-500 text-center">
            運動を投稿する場合はログインが必要です
            <br />
            ※アカウントをまだお持ちでない方は
            <br />
            アカウントの作成をお願いします
          </p>
        }
      />
      <div className="flex justify-center items-center gap-4">
        <Button onClick={handleClickLogin}>ログイン</Button>
      </div>
    </div>
  )
}

export default RedirectLogin
