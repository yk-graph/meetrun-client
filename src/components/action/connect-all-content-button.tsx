'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import toast from 'react-hot-toast'

import { createContents } from '@/actions'
import { LoadingButton } from '@/components/ui/loading-button'
import { RESPONSE_MESSAGE } from '@/constants'
import { useSelectedGymStore } from '@/stores'

interface Props {
  programId: string
}

export const ConnectAllContentButton = ({ programId }: Props) => {
  const router = useRouter()
  const [isPending, setIsPending] = useState(false)
  const { gymIds } = useSelectedGymStore()

  const handleConnectProgram = async () => {
    setIsPending(true)

    await createContents({ gymIds, programId })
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
    <LoadingButton size={'sm'} disabled={!gymIds.length} loading={isPending} onClick={handleConnectProgram}>
      一括連携
    </LoadingButton>
  )
}
