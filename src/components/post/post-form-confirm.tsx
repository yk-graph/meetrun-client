'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'

import { createPost } from '@/actions/post'
import { ModalFormHeading, PostFormStep3 } from '@/components/post'
import { Button } from '@/components/ui/button'
import { usePostModal } from '@/stores'
import { generateNanoId } from '@/utils'

const PostFormConfirm = () => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const {
    setStep,
    setContent,
    reset,
    date,
    time,
    prefectureId,
    cityId,
    lat,
    lng,
    title,
    place,
    postCategories,
    onClose,
  } = usePostModal()

  const handleClickBack = () => {
    setStep(3)
    setContent(<PostFormStep3 />)
  }

  const handleClickSubmit = () => {
    if (!date || !time || !prefectureId || !lat || !lng || !cityId || !title || !place) {
      return
    }

    // 終了時刻はデフォルトで2時間後に設定
    const endDate = new Date(date)
    endDate.setHours(date.getHours() + 2)

    // 募集締め切りデフォルトで30分前に設定
    const limitDate = new Date(date)
    limitDate.setMinutes(date.getMinutes() - 30)

    // categoryからサンプルの画像パスをランダムで取得
    const image = `/images/sample-post/${postCategories[0]}/image-${Math.floor(Math.random() * 10) % 3}.jpg`

    startTransition(() => {
      createPost({
        postData: {
          id: generateNanoId(),
          title,
          place,
          prefectureId: Number(prefectureId),
          cityId: Number(cityId),
          lat,
          lng,
          image,
          startDate: date,
          endDate,
          limitDate,
        },
        postCategories,
      })
        .then((data) => {
          if (data.error) {
            toast.error(data.error)
          }
          if (data.success) {
            toast.success(data.success)
            reset()
            router.refresh()
          }
        })
        .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
        .finally(() => onClose())
    })
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <ModalFormHeading
        label=""
        title="入力お疲れ様でした！"
        description={
          <p className="text-slate-500 text-center">
            「公開する」ボタンを押すと投稿が公開されます。
            <br />
            内容を追記・修正したい場合や
            <br />
            公開状況を変更したい場合は
            <br />
            公開後にメニューの「myポスト」から
            <br />
            該当のポストを選択して
            <br />
            編集・更新をしてください！
          </p>
        }
      />

      <div className="flex justify-center items-center gap-4">
        <Button disabled={isPending} onClick={handleClickBack}>
          戻る
        </Button>
        <Button disabled={isPending} onClick={handleClickSubmit}>
          公開する
        </Button>
      </div>
    </div>
  )
}

export default PostFormConfirm
