'use client'

import { PostFormHeading, PostFormStep2 } from '@/components/post'
import { Button } from '@/components/ui/button'
import { usePostEditModal } from '@/stores'

const PostFormStep3 = () => {
  const postEditModal = usePostEditModal()

  const handleClickback = () => {
    postEditModal.setStep(2)
    postEditModal.setContent(<PostFormStep2 />)
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <PostFormHeading
        title="Step 3 - どんな運動をしますか？"
        description={
          <p className="text-slate-500 text-center">
            運動の内容を伝える文章（30文字以内）と
            <br />
            場所の概要（8文字以内）と
            <br />
            運動のカテゴリーを選択してください
          </p>
        }
      />
      <div>ここにフォーム</div>
      <div className="flex justify-center gap-4">
        <Button variant="outline" onClick={handleClickback}>
          次へ
        </Button>
        <Button onClick={() => alert('todo: submit')}>確定する</Button>
      </div>
    </div>
  )
}

export default PostFormStep3
