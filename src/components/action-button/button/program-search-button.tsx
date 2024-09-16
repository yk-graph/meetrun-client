'use client'

import { useRouter } from 'next/navigation'

import { ProgramSearchForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useTermSearchModal } from '@/stores'
import { ProgramSearchParams } from '@/types'

interface ProgramSearchButtonProps {
  searchParams: ProgramSearchParams
}

export const ProgramSearchButton = ({ searchParams }: ProgramSearchButtonProps) => {
  const router = useRouter()
  const { onOpen, setContent } = useTermSearchModal()

  const handleOpen = () => {
    setContent(<ProgramSearchForm searchParams={searchParams} />)
    onOpen()
  }

  return (
    <div className="flex flex-col gap-y-2">
      <Button variant={'outline'} onClick={handleOpen}>
        条件を絞り込む
      </Button>
      <button className="text-white text-sm" onClick={() => router.push('/programs')}>
        条件をクリア
      </button>
    </div>
  )
}
