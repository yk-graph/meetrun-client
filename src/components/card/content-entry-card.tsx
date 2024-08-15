import { formatJstDate } from '@/utils'
import { Button } from '../ui/button'

interface ContentEntryCardProps {
  date: Date
  body: string
}

export const ContentEntryCard = ({ date, body }: ContentEntryCardProps) => {
  return (
    <div className="h-fit flex flex-col items-center gap-y-2 border border-slate-300 rounded-md p-2">
      <div className="text-center">
        <p className="font-bold">{formatJstDate({ date })}</p>
        <p className="font-bold">{body}</p>
      </div>
      <Button>参加する</Button>
    </div>
  )
}
