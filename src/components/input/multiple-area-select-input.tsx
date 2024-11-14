'use client'

import { useMemo, useState } from 'react'
import { FieldValues, Path, useFormContext } from 'react-hook-form'

import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { CityCodeType, PrefectureCodeType } from '@/types'
import { convertCityCodeToName } from '@/utils'

import CityData from '../../../data/city.json'
import PrefectureData from '../../../data/prefecture.json'

interface Props<T extends FieldValues> {
  name: Path<T>
  label: string
  placeholder?: string
  description?: string
}

export const MultipleAreaSelectInput = <T extends FieldValues>({ name, label, placeholder, description }: Props<T>) => {
  const { control, watch } = useFormContext<T>()
  const [selectedPrefecture, setPrefecture] = useState<string | undefined>()

  const selectedValues = watch(name) as string[]

  const displayPrefectureList = useMemo(() => {
    return PrefectureData.map((prefecture: PrefectureCodeType) => ({
      label: prefecture.name,
      value: prefecture.code,
    }))
  }, [])

  const displayCityList = useMemo(() => {
    if (!selectedPrefecture) return []

    return CityData.filter((city: CityCodeType) => city.prefectureCode === selectedPrefecture).map((item) => ({
      label: item.name,
      value: item.code,
    }))
  }, [selectedPrefecture])

  return (
    <div className="flex flex-col gap-y-4">
      {/* 都道府県 */}
      <div className="space-y-2">
        <Label>{label}</Label>
        <Select onValueChange={(value) => setPrefecture(value)}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {displayPrefectureList.map((prefecture) => (
                <SelectItem key={prefecture.value} value={prefecture.value}>
                  {prefecture.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>

      {/* 市区町村 */}
      <div className="space-y-2">
        <Label>選択中の市区町村</Label>
        {selectedValues.length ? (
          <div className="flex items-center flex-wrap gap-2">
            {selectedValues.map((value) => (
              <Badge key={value}>{convertCityCodeToName(value)}</Badge>
            ))}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">活動エリアの市区町村は1つ以上選択してください</p>
        )}
        <Separator />
        <FormField
          control={control}
          name={name}
          render={() => (
            <>
              <FormItem className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(160px,1fr))] space-y-0">
                {displayCityList.map((city) => (
                  <FormField
                    key={city.value}
                    control={control}
                    name={name}
                    render={({ field }) => {
                      return (
                        <FormItem key={city.value} className="flex flex-row items-center space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(city.value)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...field.value, city.value])
                                  : field.onChange(field.value?.filter((value: string) => value !== city.value))
                              }}
                            />
                          </FormControl>
                          <FormLabel className="text-sm font-normal">{city.label}</FormLabel>
                        </FormItem>
                      )
                    }}
                  />
                ))}
              </FormItem>
              <FormMessage />
            </>
          )}
        />
      </div>
    </div>
  )
}
