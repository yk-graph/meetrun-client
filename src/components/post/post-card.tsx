'use client'

import { MouseEvent, MouseEventHandler } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

import { MeetConfirm } from '@/components/meet'
import { Button } from '@/components/ui/button'
import { Category } from '@/enums'
import { useDateTime } from '@/hooks'
import { cn } from '@/lib/utils'
import { useMeetModal } from '@/stores'
import { Post, SafeUser } from '@/types'

interface PostCardProps {
  user: SafeUser | null
  post: Post
}

const PostCard = ({ user, post }: PostCardProps) => {
  const router = useRouter()
  const meetModal = useMeetModal()
  const { exchangeJaDate } = useDateTime()

  // POST詳細ページへ遷移
  const handleClickPost = () => {
    router.push(`/posts/${post.id}`)
  }

  // 参加ボタンクリック時
  const handleClickEntry: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.stopPropagation()

    if (!user) {
      return
    }

    if (user.id === post.userId) {
      alert('自分の投稿には参加できません')
      return
    }

    meetModal.onOpen()
    meetModal.setContent(<MeetConfirm userId={user.id} post={post} />)
  }

  // 編集ボタンクリック時
  const handleClickEdit = (event: MouseEvent<HTMLButtonElement>, postId: string) => {
    event.stopPropagation()
    router.push(`/posts/${postId}/edit`)
  }

  return (
    <div className="bg-white min-w-56 shadow-md rounded-md cursor-pointer" onClick={handleClickPost}>
      {/* Post上部 */}
      <div className="relative w-full h-28">
        {post.image ? (
          <>
            <Image
              src={post.image || `/images/sample-post/${post.postCategories[0].categoryId}/image-0.jpg`}
              alt={post.title}
              fill
              sizes="100%"
              className="object-cover rounded-t-md"
            />
            <div className="absolute z-10 h-full w-full bg-black/25 rounded-t-md" />
            <div
              className={cn(
                'absolute z-20 h-full w-full flex flex-col justify-center items-center text-white font-bold text-base',
                post.postCategories.length !== 0 && 'pb-2'
              )}
            >
              <p>{exchangeJaDate({ date: post.startDate })}~</p>
              <p>@{post.place}</p>
            </div>
            <div className="absolute bottom-1 right-1 z-20 flex flex-wrap justify-end gap-x-2">
              {post.postCategories.map((category) => (
                <div key={category.categoryId} className="text-xs text-white font-bold">
                  #{Category[category.categoryId]}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="w-40 h-40 bg-gray-200" />
        )}
      </div>

      {/* Post下部 */}
      <div className="h-40 p-4 flex flex-col gap-4">
        <div className="flex-1 text-ellipsis line-clamp-2 leading-normal text-base font-bold">{post.title}</div>

        {/* 投稿者情報 + EntryButton */}
        <div className="flex flex-col gap-4">
          {/* 投稿者情報 */}
          <div className="flex items-center gap-4">
            <div className="relative w-10 h-10">
              <Image
                src={post.user.avatar || '/images/common/default-user.png'}
                alt={post.user.name}
                fill
                sizes="100%"
                className="rounded-full object-cover cursor-pointer"
              />
            </div>
            <div className="flex-1 text-base">{post.user.name} さん</div>
          </div>
          {/* EntryButton */}
          {user ? ( // ログインしている場合
            user.id !== post.userId ? ( // かつ、自分の投稿でない場合
              <Button size="sm" onClick={handleClickEntry}>
                参加する
              </Button>
            ) : (
              <Button size="sm" onClick={(event) => handleClickEdit(event, post.id)}>
                編集する
              </Button>
            )
          ) : (
            <Button disabled size="sm" className="text-xs">
              参加にはログインが必要です
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default PostCard
