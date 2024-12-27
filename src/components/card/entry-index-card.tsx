import Image from 'next/image'
import Link from 'next/link'

import { format } from 'date-fns'
import { toZonedTime } from 'date-fns-tz' // Tips: サーバーサイドで取得したUTCの日時を日本時間に変換するときはdate-fns-tzを使う
import { ja } from 'date-fns/locale'

import { EntryResult } from '@/types'
import { CancelEventButton, EntryEventButton } from '@/components/action'
import { log } from 'node:console'

interface Props {
  entry: EntryResult
  isEmpty?: boolean
  isCancel?: boolean
}

export const EntryIndexCard = ({ entry, isEmpty, isCancel }: Props) => {
  const {
    event,
    event: {
      gymProgram: { program, gym },
    },
  } = entry

  log('isCancel', isCancel)

  const jstDate = toZonedTime(event.startAt!, 'Asia/Tokyo')

  return (
    <Link
      href={`/gyms/${gym.id}/${program.id}/${event.calenderCode}`}
      className="flex min-h-20 h-auto rounded-lg shadow-lg overflow-hidden hover:-translate-y-1 transform duration-300"
    >
      <div className="relative w-32">
        <Image
          src={program.imageUrl}
          alt={program.title}
          fill
          sizes="100%"
          priority
          className="absolute w-40 object-cover"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 h-fit w-fit m-auto text-center">
          <p className="text-white font-bold">{format(jstDate, 'MM/dd(E)', { locale: ja })}</p>
          <p className="text-white font-bold">{format(jstDate, 'HH:mm', { locale: ja })}</p>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-y-2 flex-1 py-2 px-4">
        <div className="flex flex-col">
          <h3 className="text-sm font-bold sm:whitespace-pre-wrap">{program.title}</h3>
          <p className="text-sm text-slate-500">@MeetRun{gym.name}</p>
        </div>
        {isEmpty && <CancelEventButton entryId={entry.id} variant={'outline'} />}
        {isCancel && <EntryEventButton userId={entry.userId} event={event} entryId={entry.id} variant={'default'} />}
      </div>
    </Link>
  )
}
