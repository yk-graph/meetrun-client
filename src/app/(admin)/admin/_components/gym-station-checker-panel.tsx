'use client'

import { useState } from 'react'

import { Check } from 'lucide-react'

import { LoadingDot } from '@/components/common'
import { AdminPanelContainer } from '@/components/container'
import { AdminPanelRow } from '@/components/row'
import { Button } from '@/components/ui/button'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useFetcher } from '@/hooks'
import { cn } from '@/lib/utils'
import { convertStationCodeToName } from '@/utils'

import LineData from '@/data/line.json'

const GymStationCheckerPanel = () => {
  const { fetchGymStationsByLine } = useFetcher()
  const [open, setOpen] = useState(false)
  const [stationId, setStationId] = useState<number>()
  const [stationName, setStationName] = useState<string>()

  // useSWRを使って入力値が変更されたらクライアントから情報を取得
  const { gymStations, isLoading } = fetchGymStationsByLine(stationId)

  return (
    <AdminPanelContainer title={'登録ジムチェッカー'} className="max-h-[600px]">
      <div className="space-y-2">
        {/* 検索UI */}
        <Popover open={open} onOpenChange={setOpen}>
          <div className="flex items-center justify-between">
            <PopoverTrigger asChild>
              <Button variant="outline" role="combobox" aria-expanded={open} size={'sm'} className="w-60">
                {stationName ? LineData.find((line) => line.name.includes(stationName))?.name : '路線名を入力'}
              </Button>
            </PopoverTrigger>
            <Button
              size={'sm'}
              variant={'ghost'}
              type={'reset'}
              onClick={() => {
                setStationId(undefined)
                setStationName(undefined)
                setOpen(false)
              }}
            >
              リセット
            </Button>
          </div>
          <PopoverContent className="w-60 p-0">
            <Command>
              <CommandInput placeholder="鉄道名を入力" />
              <CommandList>
                <CommandEmpty>該当なし</CommandEmpty>
                <CommandGroup>
                  {LineData.map((line) => (
                    <CommandItem
                      key={line.id}
                      value={line.name}
                      onSelect={(currentValue) => {
                        setStationId(line.id)
                        setStationName(currentValue === stationName ? '' : currentValue)
                        setOpen(false)
                      }}
                    >
                      {line.name}
                      <Check className={cn('ml-auto', stationName === line.name ? 'opacity-100' : 'opacity-0')} />
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        {/* ジム一覧 */}
        {!isLoading ? (
          gymStations &&
          gymStations.map((station) => (
            <AdminPanelRow
              key={station.stationCode}
              title={convertStationCodeToName(station.stationCode) as string}
              result={station.gym ? '登録済み' : '未登録'}
            />
          ))
        ) : (
          <LoadingDot height={'xs'} />
        )}
      </div>
    </AdminPanelContainer>
  )
}

export default GymStationCheckerPanel
