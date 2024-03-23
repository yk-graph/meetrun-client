'use client'

import { useMemo } from 'react'

import { SelectCity, SelectPrefecture } from '@/components/input'
import { PostFormHeading, PostFormStep1, PostFormStep3 } from '@/components/post'
import { Button } from '@/components/ui/button'
import { usePostEditModal } from '@/stores'

const PostFormStep2 = () => {
  const postEditModal = usePostEditModal()

  const isDisabled = useMemo(() => {
    if (!postEditModal.prefectureId || !postEditModal.cityId) {
      return true
    }
  }, [postEditModal.prefectureId, postEditModal.cityId])

  const handleClickback = () => {
    postEditModal.setStep(1)
    postEditModal.setContent(<PostFormStep1 />)
  }

  const handleClickNext = () => {
    if (!postEditModal.prefectureId || !postEditModal.cityId) {
      return
    }

    postEditModal.setStep(3)
    postEditModal.setContent(<PostFormStep3 />)
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <PostFormHeading
        title="Step 2 - どこで運動しますか？"
        description={<p className="text-slate-500 text-center">運動する場所を入力してください</p>}
      />

      <div className="flex flex-col items-center gap-1">
        <div className="flex justify-center items-center gap-4">
          <SelectPrefecture prefectureId={postEditModal.prefectureId} setPrefectureId={postEditModal.setPrefectureId} />
          <SelectCity
            prefectureId={postEditModal.prefectureId}
            cityId={postEditModal.cityId}
            setCityId={postEditModal.setCityId}
          />
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <Button onClick={handleClickback}>戻る</Button>
        <Button onClick={handleClickNext} disabled={isDisabled}>
          次へ
        </Button>
      </div>
    </div>
  )
}

export default PostFormStep2
