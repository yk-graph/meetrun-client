'use client'

import { CategoryCheckbox, TextInput } from '@/components/input'
import { PostFormConfirm, PostFormHeading, PostFormStep2 } from '@/components/post'
import { Button } from '@/components/ui/button'
import { usePostEditModal } from '@/stores'

const TITLE_MIN_LENGTH = 4
const TITLE_MAX_LENGTH = 30
const PLACE_MIN_LENGTH = 1
const PLACE_MAX_LENGTH = 8

const PostFormStep3 = () => {
  const postEditModal = usePostEditModal()

  const handleClickBack = () => {
    postEditModal.setStep(2)
    postEditModal.setContent(<PostFormStep2 />)
  }

  const handleClickNext = () => {
    postEditModal.setContent(<PostFormConfirm />)
  }

  const isDisabled =
    !postEditModal.title ||
    !postEditModal.place ||
    postEditModal.title.length === 0 ||
    postEditModal.place.length === 0 ||
    postEditModal.title.length < TITLE_MIN_LENGTH ||
    postEditModal.title.length > TITLE_MAX_LENGTH ||
    postEditModal.place.length < PLACE_MIN_LENGTH ||
    postEditModal.place.length > PLACE_MAX_LENGTH

  return (
    <div className="flex flex-col items-center gap-8">
      <PostFormHeading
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
          input={postEditModal.title}
          setInput={postEditModal.setTitle}
          placeholder="例）仕事終わりに都内の公園でランニング！"
          minLength={TITLE_MIN_LENGTH}
          maxLength={TITLE_MAX_LENGTH}
        />
        <TextInput
          input={postEditModal.place}
          setInput={postEditModal.setPlace}
          placeholder="例）代々木公園"
          minLength={PLACE_MIN_LENGTH}
          maxLength={PLACE_MAX_LENGTH}
          prefix="@"
        />
        <CategoryCheckbox
          postCategories={postEditModal.postCategories}
          setPostCategories={postEditModal.setPostCategories}
        />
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
