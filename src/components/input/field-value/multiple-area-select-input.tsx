'use client'

import { FieldValues, Path, useFormContext } from 'react-hook-form'

import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { useAreaList } from '@/hooks'
import { convertCityCodeToName } from '@/utils'

interface Props<T extends FieldValues> {
  name: Path<T>
  label?: string
  placeholder?: string
  description?: string
  required?: boolean
}

export const MultipleAreaSelectInput = <T extends FieldValues>({
  name,
  label,
  placeholder,
  description,
  required,
}: Props<T>) => {
  const { control, watch } = useFormContext<T>()
  const { setPrefecture, displayPrefectureList, displayCityList } = useAreaList()

  const selectedValues = watch(name) as string[]

  return (
    <div className="flex flex-col gap-y-4">
      {/* 都道府県 */}
      <div className="space-y-2">
        {label && required ? (
          <FormLabel>
            {label}
            <span className="text-red-500 pl-0.5">*</span>
          </FormLabel>
        ) : (
          <FormLabel>{label}</FormLabel>
        )}
        <Select onValueChange={(value) => setPrefecture(value)}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent className="h-40 sm:h-64">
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
              <Badge key={value}>{convertCityCodeToName(Number(value))}</Badge>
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
