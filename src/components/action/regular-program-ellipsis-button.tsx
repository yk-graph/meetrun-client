'use client'

import { useRouter } from 'next/navigation'

import { Ellipsis } from 'lucide-react'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface Props {
  gymId: string
  programId: string
}

export const RegularProgramEllipsisButton = ({ gymId, programId }: Props) => {
  const router = useRouter()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Ellipsis className="h-8 w-8 cursor-pointer stroke-slate-500" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-32" align={'end'}>
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() =>
              router.push(`/my-programs/${programId}/preview?gymId=${gymId}&programId=${programId}&type=regular`)
            }
          >
            プレビュー
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push(`/my-programs/${programId}/edit`)}>編集</DropdownMenuItem>
          <DropdownMenuItem>公開</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
