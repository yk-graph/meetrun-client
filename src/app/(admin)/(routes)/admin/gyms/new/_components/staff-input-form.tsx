'use client'

import { User } from '@prisma/client'
import { useState } from 'react'
import { useFormContext } from 'react-hook-form'

import { Avatar, LoadingDot } from '@/components/common'
import { GridContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useFetcher } from '@/hooks'
import { GymSchemaType } from '@/validations'

export const StaffInputForm = () => {
  const { fetchUserByName } = useFetcher()
  const [inputUserName, setUserName] = useState('') // 検索フォームの入力値
  const form = useFormContext<GymSchemaType>()

  // staffsの値を監視
  const watchedStaffs = form.watch('staffs')
  const isError = form.formState.errors.staffs

  // useSWRを使って入力値が変更されたらクライアントから情報を取得
  const { users, isLoading } = fetchUserByName(inputUserName)

  const handleSelectCreator = (user: User) => {
    form.setValue('staffs', [...form.getValues('staffs'), user.id], {
      shouldValidate: true, // Tips: バリデーションを強制的に実行する方法
      shouldDirty: true, // Tips: そのフィールドの値が初期値から変更されたかどうかを確認する方法
    })
  }

  const handleResetCreator = (userId: string) => {
    form.setValue(
      'staffs',
      form.getValues('staffs').filter((id: string) => id !== userId),
      {
        shouldValidate: true, // Tips: バリデーションを強制的に実行する方法
        shouldDirty: true, // Tips: そのフィールドの値が初期値から変更されたかどうかを確認する方法
      },
    )
  }

  return (
    <div className="flex items-start gap-x-8">
      <div className="flex flex-col gap-y-4 w-80">
        <div className="space-y-1">
          <Input
            placeholder="ユーザー名を入力して検索"
            value={inputUserName}
            onChange={(event) => setUserName(event.target.value)}
          />
          {isError && <p className="text-sm text-red-500">スタッフを選択してください</p>}
        </div>

        {/* 選択中のユーザーを表示 */}
        <div className="space-y-2">
          <Label className="text-sm">選択中のユーザー</Label>
          {!watchedStaffs.length ? (
            <p className="text-xs text-slate-500">未選択</p>
          ) : (
            watchedStaffs.map((staffId, index) => {
              const selectedCreator = users?.find((user) => user.id === staffId)

              return (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-x-4">
                    <Avatar
                      src={selectedCreator ? selectedCreator.avatarUrl : '/image/common/default-user.png'}
                      size="xs"
                      alt="アバター画像"
                    />
                    <p className="text-sm">{selectedCreator ? selectedCreator.name : '未選択'}</p>
                  </div>
                  <Button size={'xs'} variant={'ghost'} onClick={() => handleResetCreator(staffId)}>
                    削除
                  </Button>
                </div>
              )
            })
          )}
        </div>
      </div>

      {/* 検索結果に出てくるユーザーの一覧を表示 */}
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
                <Avatar src={user.avatarUrl} size="xs" alt="アバター画像" />
                <p className="text-sm">{user.name}</p>
              </button>
            ))}
        </GridContainer>
      </div>
    </div>
  )
}
