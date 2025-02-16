'use client'

import { useCallback } from 'react'

import { GymContentCheckboxRow } from '@/components/row'
import { useSelectedGymStore } from '@/stores'
import { GymIndexResponse } from '@/types'

interface Props {
  gyms: GymIndexResponse[]
  programId: string
}

const GymIndexContents = ({ gyms, programId }: Props) => {
  const { gymIds, updateSelectedGymIds } = useSelectedGymStore()

  const handleCheck = useCallback(
    (gymId: string) => {
      updateSelectedGymIds(gymId)
    },
    [updateSelectedGymIds],
  )

  return gyms.map((gym) => (
    <GymContentCheckboxRow
      key={gym.id}
      gym={gym}
      programId={programId}
      checked={gymIds.includes(gym.id)}
      handleCheck={handleCheck}
      actionType="connect"
    />
  ))
}

export default GymIndexContents
