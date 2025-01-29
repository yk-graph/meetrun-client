import Link from 'next/link'

import { Avatar } from '@/components/common'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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
    return <p className="text-lg text-slate-500">Sorry... No programs!!</p>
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
          <TableHead>提供ジム</TableHead>
          <TableHead></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {programs.map((program) => (
          <TableRow key={program.id}>
            <TableCell>
              <div className="max-w-80 text-sm truncate">{program.title}</div>
            </TableCell>
            <TableCell>
              <div className="w-32 text-xs py-1 px-2 text-center border border-slate-300 rounded-full">
                {PROGRAM_CATEGORY[program.category]}
              </div>
            </TableCell>
            <TableCell>
              <div className="w-24 text-sm">{program.fee}</div>
            </TableCell>
            <TableCell>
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
            <TableCell>
              <div className="w-24 text-sm truncate">ジム総数</div>
            </TableCell>
            <TableCell>
              <div className="w-28 flex gap-x-2">
                <Button size={'sm'} variant={'outline'}>
                  <Link href={`/programs/${program.id}`}>詳細</Link>
                </Button>
                <Button size={'sm'}>
                  <Link href={`/admin/programs/${program.id}/edit`}>編集</Link>
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default ProgramResult
