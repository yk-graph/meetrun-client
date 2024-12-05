'use client'

import { ProgramType } from '@prisma/client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { ProgramTypeCard } from '@/components/card'
import { Button } from '@/components/ui/button'
import { PROGRAM_TYPE } from '@/constants'

export const ProgramCreateSelectTypeSection = () => {
  const router = useRouter()
  const [selectedType, setType] = useState<ProgramType>()

  const handleSelectType = (type: ProgramType) => {
    setType(type)
  }

  return (
    <div className="space-y-8">
      {(Object.keys(PROGRAM_TYPE) as ProgramType[]).map((key) => (
        <ProgramTypeCard key={key} type={key} selectedType={selectedType} onSelect={handleSelectType} />
      ))}

      <div className="flex items-center justify-between">
        <Button size={'sm'} variant={'outline'} onClick={() => router.push(`/programs/new`)}>
          戻る
        </Button>
        <Button
          size={'sm'}
          disabled={!selectedType}
          onClick={() => router.push(`${window.location.href}&type=${selectedType}`)}
        >
          次へ
        </Button>
      </div>
    </div>
  )
}
