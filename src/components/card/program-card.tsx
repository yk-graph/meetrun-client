import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

interface ProgramCardProps {
  label: string
  title: string
  campaign: string | null
  supervisorUrl?: string | null
}

export const ProgramCard = ({ label, title, campaign, supervisorUrl }: ProgramCardProps) => {
  return (
    <div className="flex flex-col h-full">
      <Badge variant={'secondary'} className="ml-auto w-fit">
        {label}
      </Badge>
      <h3 className="flex justify-center items-center text-xl sm:text-lg font-bold text-white flex-1">{title}</h3>
      <div className="flex items-center gap-2">
        <Avatar className="h-8 w-8">
          <AvatarImage src={supervisorUrl || '/images/common/default-user.png'} alt="avatar" />
        </Avatar>
        {campaign && (
          <div className="h-8 sm:h-6 w-[calc(100%-40px)] px-4 flex justify-center items-center rounded-full bg-white/80">
            <p className="text-yellow-700 font-bold sm:text-xs truncate">{campaign}</p>
          </div>
        )}
      </div>
    </div>
  )
}
