'use client'

import { useRouter } from 'next/navigation'

import { GymSearchForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useTermSearchModal } from '@/stores'
import { GymSearchParams } from '@/types'

interface GymSearchButtonProps {
  searchParams: GymSearchParams
}

export const GymSearchButton = ({ searchParams }: GymSearchButtonProps) => {
  const router = useRouter()
  const { onOpen, setContent } = useTermSearchModal()

  const handleOpen = () => {
    setContent(<GymSearchForm searchParams={searchParams} />)
    onOpen()
  }

  return (
    <div className="flex flex-col gap-y-2">
      <Button variant={'outline'} onClick={handleOpen}>
        条件を絞り込む
      </Button>
      <button className="text-white text-sm" onClick={() => router.push('/gyms')}>
        条件をクリア
      </button>
    </div>
  )
}
