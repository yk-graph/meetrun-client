'use client'

import { useMemo } from 'react'
import dynamic from 'next/dynamic'

import { ModalFormHeading, PostFormStep1, PostFormStep3 } from '@/components/post'
import { Button } from '@/components/ui/button'
import { usePostModal } from '@/stores'

const Map = dynamic(() => import('./map'), {
  ssr: false,
})

const PostFormStep2 = () => {
  const postModal = usePostModal()

  const isDisabled = useMemo(() => {
    if (!postModal.prefectureId || !postModal.cityId) {
      return true
    }
  }, [postModal.prefectureId, postModal.cityId])

  const handleClickBack = () => {
    postModal.setStep(1)
    postModal.setContent(<PostFormStep1 />)
  }

  const handleClickNext = () => {
    if (!postModal.prefectureId || !postModal.cityId) {
      return
    }

    postModal.setStep(3)
    postModal.setContent(<PostFormStep3 />)
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <ModalFormHeading
        title="Step 2 - どこで運動しますか？"
        description={<p className="text-slate-500 text-center">運動を開始する場所を地図上でクリックしてください</p>}
      />

      {/* <div className="flex justify-center items-center gap-4">
        <SelectPrefecture prefectureId={postModal.prefectureId} setPrefectureId={postModal.setPrefectureId} />
        <SelectCity prefectureId={postModal.prefectureId} cityId={postModal.cityId} setCityId={postModal.setCityId} />
      </div> */}

      <Map />

      <div className="flex justify-center gap-4">
        <Button onClick={handleClickBack}>戻る</Button>
        <Button onClick={handleClickNext} disabled={isDisabled}>
          次へ
        </Button>
      </div>
    </div>
  )
}

export default PostFormStep2
