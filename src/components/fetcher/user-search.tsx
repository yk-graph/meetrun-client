'use client'

import { useState } from 'react'
import { User } from '@prisma/client'

import { LoadingDot } from '@/components/common'
import { GridContainer } from '@/components/container'
import { Avatar } from '@/components/image'
import { Input } from '@/components/ui/input'
import { useFetcher } from '@/hooks'

export const UserSearch = () => {
  const { fetchUserByName } = useFetcher()
  const [inputUserName, setUserName] = useState('')
  const [selectedCreator, setSelectedCreator] = useState<{ id: string; name: string; avatarUrl: string } | null>(null)

  // useSWRを使って入力値が変更されたらクライアントから情報を取得
  const { users, isLoading } = fetchUserByName(inputUserName)

  const handleSelectCreator = (user: User) => {
    setSelectedCreator({
      id: user.id,
      name: user.name!,
      avatarUrl: user.avatarUrl || '/image/common/default-user.png',
    })
  }

  const handleResetCreator = () => {
    setSelectedCreator(null)
  }

  return (
    <div className="flex items-start gap-x-8">
      <div className="flex flex-col gap-y-4 w-80">
        <Input
          placeholder="ユーザー名を入力"
          value={inputUserName}
          onChange={(event) => setUserName(event.target.value)}
        />
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs">選択中</p>
            <button className="text-xs font-bold" onClick={handleResetCreator}>
              選択解除
            </button>
          </div>
          <div className="flex items-center gap-x-4">
            <Avatar
              src={selectedCreator ? selectedCreator.avatarUrl : '/image/common/default-user.png'}
              size="xs"
              alt="アバター画像"
            />
            <p className="text-sm">{selectedCreator ? selectedCreator.name : '未選択'}</p>
          </div>
        </div>
      </div>

      <div className="w-full mt-1">
        {isLoading && <LoadingDot height={'sm'} />}

        <GridContainer minmax={160} gap={4}>
          {users &&
            users.map((user) => (
              <button
                key={user.id}
                className="flex items-center gap-x-4 cursor-pointer"
                onClick={() => handleSelectCreator(user)}
              >
                <Avatar src={user.avatarUrl || '/image/common/default-user.png'} size="xs" alt="アバター画像" />
                <p className="text-sm">{user.name}</p>
              </button>
            ))}
        </GridContainer>
      </div>
    </div>
  )
}
