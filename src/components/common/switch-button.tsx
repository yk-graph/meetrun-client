'use client'

import { cn } from '@/lib/utils'
import { Map, List } from 'lucide-react'

interface SwitchButtonProps {
  viewType: 'list' | 'map'
  disabled?: boolean
  onClick: () => void
  className?: string
}

const ViewType = {
  list: {
    label: '地図で表示',
    icon: <Map height={20} width={20} className="stroke-white" />,
  },
  map: {
    label: 'リストで表示',
    icon: <List height={20} width={20} className="stroke-white" />,
  },
}

const SwitchButton = ({ viewType, disabled, onClick, className }: SwitchButtonProps) => {
  return (
    <div className={cn('inline-block', className)}>
      <div
        className="flex justify-center items-center gap-2 py-2 px-8 rounded-full cursor-pointer transition bg-slate-900 opacity-100 hover:opacity-80 duration-200"
        onClick={onClick}
      >
        <span className="text-white text-sm">{ViewType[viewType].label}</span>
        {ViewType[viewType].icon}
      </div>
    </div>
  )
}

export default SwitchButton
