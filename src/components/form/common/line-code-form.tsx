'use client'

import { FormContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { useContentModal } from '@/stores'

export const LineCodeForm = () => {
  const { onClose } = useContentModal()

  return (
    <FormContainer
      title="LINE公式アカウントのご案内"
      description="QRコードを読み取って友達追加してください"
      footer={
        <div className="flex gap-4">
          <Button variant={'secondary'} type={'reset'} onClick={onClose}>
            閉じる
          </Button>
        </div>
      }
    >
      <div className="flex justify-center items-center">
        <div className="h-40 w-40">ここにQRコードの画像入る</div>
      </div>
    </FormContainer>
  )
}
