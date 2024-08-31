'use client'

import { useRouter } from 'next/navigation'

import { ProgramSearchForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { Option } from '@/components/ui/multiple-selector'
import { useTermSearchModal } from '@/stores'

interface ProgramSearchButtonProps {
  preferctureQueryOptions: Option[]
  cityQueryOptions: Option[]
  tagQueryOptions: Option[]
  tagOptions: Option[]
}

export const ProgramSearchButton = ({
  preferctureQueryOptions,
  cityQueryOptions,
  tagQueryOptions,
  tagOptions,
}: ProgramSearchButtonProps) => {
  const router = useRouter()
  const { onOpen, setContent } = useTermSearchModal()

  const handleOpen = () => {
    setContent(
      <ProgramSearchForm
        preferctureQueryOptions={preferctureQueryOptions}
        cityQueryOptions={cityQueryOptions}
        tagQueryOptions={tagQueryOptions}
        tagOptions={tagOptions}
      />
    )
    onOpen()
  }

  return (
    <div className="flex flex-col gap-y-2">
      <Button variant={'outline'} onClick={handleOpen}>
        条件を絞り込む
      </Button>
      <button className="text-white text-sm" onClick={() => router.push('/')}>
        条件をクリア
      </button>
    </div>
  )
}
