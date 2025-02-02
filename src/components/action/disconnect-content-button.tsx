'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import toast from 'react-hot-toast'

import { deleteContent } from '@/actions'
import { LoadingButton } from '@/components/ui/loading-button'
import { RESPONSE_MESSAGE } from '@/constants'

interface Props {
  gymId: string
  programId: string
}

export const DisconnectContentButton = ({ gymId, programId }: Props) => {
  const router = useRouter()
  const [isPending, setIsPending] = useState(false)

  const handleConnectProgram = async () => {
    setIsPending(true)

    await deleteContent({ gymId, programId })
      .then((res) => {
        if (!res.success) {
          toast.error(res.error)
          return
        }

        toast.success(res.data as string)
        router.refresh()
      })
      .catch(() => toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR))
      .finally(() => setIsPending(false))
  }

  return (
    <LoadingButton size="sm" variant={'secondary'} loading={isPending} onClick={handleConnectProgram}>
      連携解除
    </LoadingButton>
  )
}
