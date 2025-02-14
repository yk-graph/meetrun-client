'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { startTransition } from 'react'
import toast from 'react-hot-toast'

import { EllipsisVertical } from 'lucide-react'

import { duplicateGym } from '@/actions'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { RESPONSE_MESSAGE } from '@/constants'

interface Props {
  items: {
    label: string
    href?: string
    actionCopyType?: 'gym'
    actionCopyId?: string
  }[]
}

export const AdminIndexMenuButton = ({ items }: Props) => {
  const router = useRouter()

  const handleClickCopy = ({ type, id }: { type: 'gym'; id: string }) => {
    if (type === 'gym') {
      startTransition(() => {
        duplicateGym(id)
          .then((res) => {
            if (!res.success) {
              throw new Error(res.error)
            }

            toast.success(RESPONSE_MESSAGE.GYM_DUPLICATE_SUCCESS)
            router.push(`/admin/gyms/${res.data}/edit`)
          })
          .catch((error) => {
            toast.error(error.message)
          })
      })
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="align-middle">
        <EllipsisVertical size={20} className="stroke-stone-500" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align={'end'}>
        {items.map((item, index) => {
          if (item.href) {
            return (
              <DropdownMenuItem key={index}>
                <Link prefetch href={item.href!}>
                  {item.label}
                </Link>
              </DropdownMenuItem>
            )
          } else if (item.actionCopyType && item.actionCopyId) {
            return (
              <DropdownMenuItem
                key={index}
                onClick={() => handleClickCopy({ type: item.actionCopyType!, id: item.actionCopyId! })}
              >
                {item.label}
              </DropdownMenuItem>
            )
          }
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
