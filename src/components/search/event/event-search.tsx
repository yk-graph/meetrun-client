'use client'

import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { PROGRAM_CATEGORY } from '@/constants'
import { categoryOptions, useEventSearch, whenOptions } from '@/stores'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

export const EventSearch = () => {
  const {
    when,
    setWhen,
    prefectureCode,
    setPrefectureCode,
    cityCode,
    setCityCode,
    category,
    setCategory,
    displayPrefectureList,
    displayCityList,
  } = useEventSearch()

  return (
    <div className="w-fit flex items-center gap-0 sm:gap-2 bg-white px-2 rounded-md">
      {/* when */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="sm" variant="ghost" className="text-slate-500 text-xs sm:text-sm max-w-24 px-1">
            <span className="text-ellipsis overflow-hidden">
              {when ? whenOptions.find((item) => item.value === when)?.label : 'いつ'}
            </span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-20">
          {whenOptions.map((when) => (
            <DropdownMenuItem key={when.value} onSelect={() => setWhen(when.value)}>
              {when.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <Separator orientation={'vertical'} className="border-slate-500 h-4" />

      {/* prefectureCode */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="sm" variant="ghost" className="text-slate-500 text-xs sm:text-sm max-w-24 px-1">
            <span className="text-ellipsis overflow-hidden">
              {prefectureCode ? convertPrefectureCodeToName(prefectureCode) : 'どこで'}
            </span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-20 max-h-60 overflow-y-scroll">
          {displayPrefectureList.map((prefecture) => (
            <DropdownMenuItem key={prefecture.value} onSelect={() => setPrefectureCode(prefecture.value)}>
              {prefecture.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* cityCode */}
      {prefectureCode && (
        <>
          <Separator orientation={'vertical'} className="border-slate-500 h-4" />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="sm" variant="ghost" className="text-slate-500 text-xs sm:text-sm max-w-24 px-1">
                <span className="text-ellipsis overflow-hidden">
                  {cityCode ? convertCityCodeToName(cityCode) : 'どこで'}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-20 max-h-60 overflow-y-scroll">
              {displayCityList.map((city) => (
                <DropdownMenuItem key={city.value} onSelect={() => setCityCode(city.value)}>
                  {city.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </>
      )}

      <Separator orientation={'vertical'} className="border-slate-500 h-4" />

      {/* category */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="sm" variant="ghost" className="text-slate-500 text-xs sm:text-sm max-w-24 px-1">
            <span className="text-ellipsis overflow-hidden">
              {category ? Object.entries(PROGRAM_CATEGORY).find(([key]) => key === category)?.[1] : 'どんな'}
            </span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-fit">
          {categoryOptions.map(({ label, value }) => (
            <DropdownMenuItem key={value} onSelect={() => setCategory(value)}>
              {label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
