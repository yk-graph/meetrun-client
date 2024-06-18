'use client'

import { useRouter } from 'next/navigation'

import { FirstViewTemplate } from '@/components/template'
import { Button } from '@/components/ui/button'
import { useDateTime } from '@/hooks'
import { Post } from '@/types'

interface FirstViewProps {
  post: Post
  isLogin: boolean
  isOrganizer: boolean
  type: 'new' | 'edit'
}

const FirstViewSection = ({ post, isLogin, isOrganizer, type }: FirstViewProps) => {
  const router = useRouter()
  const { exchangeJaDate } = useDateTime()

  const handleClickEdit = () => {
    router.push(`/posts/${post.id}/edit`)
  }

  const handleClickRequest = () => {
    if (!isLogin) {
      alert('ログインしてください')
      return
    }
    alert('リクエストを送信しました')
  }

  return (
    <>
      <FirstViewTemplate imageUrl={post.image}>
        <div className="w-auto flex flex-col items-center gap-y-2 z-10">
          <p className="text-xl md:text-2xl font-bold text-white tracking-wider">
            {exchangeJaDate({ date: post.startDate })}~
          </p>
          <h2 className="text-3xl font-bold text-white tracking-wider">{post.title}</h2>
          <p className="text-xl md:text-2xl font-bold text-white tracking-wider">@{post.place}</p>

          {type === 'new' &&
            (isOrganizer ? (
              <Button variant={'outline'} className="mt-4" onClick={handleClickEdit}>
                編集する
              </Button>
            ) : (
              <Button variant={'outline'} className="mt-4" onClick={handleClickRequest}>
                一緒に走る
              </Button>
            ))}
        </div>
      </FirstViewTemplate>
    </>
  )
}

export default FirstViewSection
