'use client'

import { CategoryCheckbox, TextInput } from '@/components/input'
import { PostFormConfirm, ModalFormHeading, PostFormStep2 } from '@/components/post'
import { Button } from '@/components/ui/button'
import { PLACE_MAX_LENGTH, PLACE_MIN_LENGTH, TITLE_MAX_LENGTH, TITLE_MIN_LENGTH } from '@/constants'
import { usePostModal } from '@/stores'

const PostFormStep3 = () => {
  const postModal = usePostModal()

  const handleClickBack = () => {
    postModal.setStep(2)
    postModal.setContent(<PostFormStep2 />)
  }

  const handleClickNext = () => {
    postModal.setContent(<PostFormConfirm />)
  }

  const isDisabled =
    !postModal.title ||
    !postModal.place ||
    postModal.title.length === 0 ||
    postModal.place.length === 0 ||
    postModal.title.length < TITLE_MIN_LENGTH ||
    postModal.title.length > TITLE_MAX_LENGTH ||
    postModal.place.length < PLACE_MIN_LENGTH ||
    postModal.place.length > PLACE_MAX_LENGTH

  return (
    <div className="flex flex-col items-center gap-8">
      <ModalFormHeading
        title="Step 3 - どんな運動をしますか？"
        description={
          <p className="text-slate-500 text-center">
            キャッチコピー（4文字以上30文字以内）と
            <br />
            場所の概要（8文字以内）と
            <br />
            運動のカテゴリーを選択してください
          </p>
        }
      />

      <div className="flex flex-col gap-4">
        <TextInput
          input={postModal.title}
          setInput={postModal.setTitle}
          placeholder="例）仕事終わりに都内の公園でランニング！"
          minLength={TITLE_MIN_LENGTH}
          maxLength={TITLE_MAX_LENGTH}
          className="w-80"
        />
        <TextInput
          input={postModal.place}
          setInput={postModal.setPlace}
          placeholder="例）代々木公園"
          minLength={PLACE_MIN_LENGTH}
          maxLength={PLACE_MAX_LENGTH}
          prefix="@"
          className="w-80"
        />
        <CategoryCheckbox postCategories={postModal.postCategories} setPostCategories={postModal.setPostCategories} />
      </div>

      <div className="flex justify-center gap-4">
        <Button onClick={handleClickBack}>戻る</Button>
        <Button disabled={isDisabled} onClick={handleClickNext}>
          確定する
        </Button>
      </div>
    </div>
  )
}

export default PostFormStep3
