import Link from 'next/link'

import { Link as LinkIcon } from 'lucide-react'

import { AdminIndexMenuButton } from '@/components/action'
import { Avatar } from '@/components/common'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { PROGRAM_CATEGORY } from '@/constants'
import { ProgramIndexResponse, ProgramIndexSearchParams } from '@/types'
import { generateProgramIndexQuery } from '@/utils'

async function fetchPrograms(searchParams: ProgramIndexSearchParams): Promise<ProgramIndexResponse[]> {
  const query = generateProgramIndexQuery(searchParams)

  const res = await fetch(`${process.env.API_URL}/programs?${query}`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function ProgramResult({ ...props }: ProgramIndexSearchParams) {
  const programs = await fetchPrograms(props)

  if (!programs || !programs.length) {
    return <p className="text-sm text-stone-500">Sorry... No programs!!</p>
  }

  return (
    <Table>
      <TableCaption>ページネーション実装予定</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>タイトル</TableHead>
          <TableHead>カテゴリー</TableHead>
          <TableHead>費用</TableHead>
          <TableHead>提供者</TableHead>
          <TableHead>連携ジム</TableHead>
          <TableHead></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {programs.map((program) => (
          <TableRow key={program.id}>
            {/* タイトル */}
            <TableCell className="text-sm truncate max-w-[480px]">{program.title}</TableCell>
            {/* カテゴリー */}
            <TableCell>
              <div className="text-xs py-1 px-2 text-center border border-stone-200 rounded-full w-36">
                {PROGRAM_CATEGORY[program.category]}
              </div>
            </TableCell>
            {/* 費用 */}
            <TableCell className="text-sm min-w-24">{program.fee}</TableCell>
            {/* 提供者 */}
            <TableCell className="w-24">
              <TooltipProvider delayDuration={0} skipDelayDuration={0}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="w-16">
                      <Link href={`/admin/users/${program.creatorId}`}>
                        <Avatar src={program.creator.avatarUrl} size={'xs'} alt="アバター画像" />
                      </Link>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{program.creator.name}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </TableCell>
            {/* 連携ジム */}
            <TableCell>
              <div className="flex items-center gap-x-2 w-40">
                {program.contents.length ? (
                  <p className="text-sm">{program.contents.length}件のジム</p>
                ) : (
                  <p className="text-sm text-stone-500">連携なし</p>
                )}
                <Link prefetch href={`/admin/programs/${program.id}/contents`}>
                  <LinkIcon size={16} className="stroke-stone-500" />
                </Link>
              </div>
            </TableCell>
            <TableCell>
              <AdminIndexMenuButton
                items={[
                  {
                    label: '詳細',
                    href: `/programs/${program.id}`,
                  },
                  {
                    label: '編集',
                    href: `/admin/programs/${program.id}/edit`,
                  },
                  {
                    label: 'ジム連携',
                    href: `/admin/programs/${program.id}/contents`,
                  },
                ]}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default ProgramResult
