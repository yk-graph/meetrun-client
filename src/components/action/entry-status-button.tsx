'use client'

import { EntryStatus } from '@prisma/client'
import { useRouter } from 'next/navigation'
import { startTransition } from 'react'
import toast from 'react-hot-toast'

import { EllipsisVertical } from 'lucide-react'

import { updateEntryStatus } from '@/actions'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ENTRY_STATUS } from '@/constants'

interface Props {
  entryId: number
  status: EntryStatus
}

export const EntryStatusButton = ({ entryId, status }: Props) => {
  const router = useRouter()

  const handleChangeStatus = (value: EntryStatus) => {
    if (value === status) return

    startTransition(() => {
      updateEntryStatus(entryId, value)
        .then((result) => {
          if (!result.success) {
            throw new Error(result.error)
          }

          router.refresh()
          toast.success(result.data)
        })
        .catch((error) => {
          toast.error(error.message)
        })
    })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <EllipsisVertical size={20} className="stroke-stone-500" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align={'end'}>
        {Object.entries(ENTRY_STATUS).map(([key, value]) => (
          <DropdownMenuCheckboxItem
            key={key}
            checked={status === key}
            onCheckedChange={() => handleChangeStatus(key as EntryStatus)}
          >
            {value}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
