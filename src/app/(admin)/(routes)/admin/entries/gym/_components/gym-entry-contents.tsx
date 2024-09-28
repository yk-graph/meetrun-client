'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'

import { GymEntryRow } from '@/components/admin/table'
import { FetchGymEntryType } from '@/types'
import { useGymEntreyData } from '@/stores'

interface GymEntryContentsProps {
  entries: FetchGymEntryType[]
}

export const GymEntryContents = ({ entries }: GymEntryContentsProps) => {
  const searchParams = useSearchParams()
  const entryId = searchParams.get('entryId')

  const [isMount, setIsMount] = useState(false)
  const { gymEntries, setGymEntries } = useGymEntreyData()

  useEffect(() => {
    if (entryId) {
      const entry = entries.find((entry) => entry.id === Number(entryId))
      setGymEntries(entry ? new Array(entry) : [])
    } else {
      setGymEntries(entries)
    }

    setIsMount(true)
  }, [entryId, entries])

  if (!isMount) {
    return <p>loading...!</p>
  }

  return gymEntries.map((entry) => <GymEntryRow key={entry.id} entry={entry} />)
}
