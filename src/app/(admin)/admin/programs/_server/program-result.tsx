import Image from 'next/image'
import Link from 'next/link'

import { getIndexPrograms } from '@/actions'
import { Avatar } from '@/components/image'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { PROGRAM_CATEGORY } from '@/constants'
import { ProgramIndexSearchParams } from '@/types'

async function ProgramResult({ ...props }: ProgramIndexSearchParams) {
  const programs = await getIndexPrograms({ ...props }).then((res) => res.data)

  if (!programs || !programs.length) {
    return <p className="text-lg text-slate-500">Sorry... No Programs!!</p>
  }

  return (
    <ul className="space-y-2">
      {programs.map((program) => (
        <li
          key={program.id}
          className="flex items-center justify-between gap-x-4 border-b border-gray-300 p-2 overflow-auto"
        >
          <div className="flex items-center gap-x-2">
            {/* 画像 */}
            <Image
              src={program.imageUrl}
              alt="プログラム画像"
              height={75}
              width={100}
              className="rounded-md object-contain"
            />

            {/* プログラム名 */}
            <div className="w-[480px] space-y-1 text-slate-500">
              <p className="text-xs">プログラム名</p>
              <TooltipProvider key={program.creator.id} delayDuration={0} skipDelayDuration={0}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <h2 className="text-sm font-bold leading-8 truncate">{program.title}</h2>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{program.title}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            {/* カテゴリ */}
            <div className="w-40 space-y-1 text-slate-500">
              <p className="text-xs">カテゴリ</p>
              <div className="h-8 flex items-center">
                <Badge>{PROGRAM_CATEGORY[program.category]}</Badge>
              </div>
            </div>

            {/* 提供者 */}
            <div className="w-20 space-y-1 text-slate-500">
              <p className="text-xs">提供者</p>
              <div className="flex gap-x-1 text-sm truncate">
                <TooltipProvider key={program.creator.id} delayDuration={0} skipDelayDuration={0}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Link href={`/admin/users/${program.creator.id}`}>
                        <Avatar
                          src={program.creator.avatarUrl || '/image/common/default-user.png'}
                          size={'xs'}
                          alt="アバター画像"
                        />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{program.creator.name}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-x-2">
            <Button size={'sm'} variant={'outline'}>
              <Link href={`/programs/${program.id}`}>詳細</Link>
            </Button>
            <Button size={'sm'}>
              <Link href={`/admin/programs/${program.id}/edit`}>編集</Link>
            </Button>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default ProgramResult
