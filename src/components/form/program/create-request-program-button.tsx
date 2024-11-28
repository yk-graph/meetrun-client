'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useFormContext } from 'react-hook-form'

import { SwitchToggleInput } from '@/components/input'
import { Button } from '@/components/ui/button'
import { RequestProgramSchemaType } from '@/validations'

export const CreateRequestProgramButton = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { getValues } = useFormContext<RequestProgramSchemaType>()

  return (
    <div className="space-y-8 mt-8 sm:mt-12">
      {/* 公開について */}
      <div className="p-3 bg-secondary rounded-md">
        <p className="text-sm text-white">保存したプログラムを修正する場合はマイページより</p>
      </div>

      {/* isPublished */}
      <SwitchToggleInput
        name="isPublished"
        label="公開・非公開"
        description="ONにすると公開され、OFFにすると非公開（下書き状態）として保存されます"
      />

      {/* submit button */}
      <div className="flex items-center justify-between">
        <Button
          size={'sm'}
          variant={'outline'}
          type={'reset'}
          onClick={() =>
            router.replace(`/programs/new?gymId=${searchParams.get('gymId')}&type=${searchParams.get('type')}`)
          }
        >
          内容を修正する
        </Button>
        <Button size={'sm'} type={'submit'}>
          {getValues('isPublished') ? '公開する' : '下書き保存する'}
        </Button>
      </div>
    </div>
  )
}
