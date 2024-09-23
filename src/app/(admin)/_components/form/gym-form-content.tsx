'use client'

import { APIProvider, Map, MapMouseEvent, Marker } from '@vis.gl/react-google-maps'
import Image from 'next/image'
import { KeyboardEvent, useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { z } from 'zod'

import { Check, ChevronsUpDown } from 'lucide-react'

import { getUsersByName } from '@/actions/users'
import { Button } from '@/components/ui/button'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { CITY, PREFECTURE } from '@/constants'
import { cn } from '@/lib/utils'
import { AdminGymSchema } from '@/validations'

interface GymFormContentProps {
  form: UseFormReturn<z.infer<typeof AdminGymSchema>>
  isPending: boolean
  owner?: { id: string; name: string } | null
  type: 'create' | 'update'
}

const caverImages = [
  'image-0.jpg',
  'image-1.jpg',
  'image-2.jpg',
  'image-3.jpg',
  'image-4.jpg',
  'image-5.jpg',
  'image-6.jpg',
  'image-7.jpg',
  'image-8.jpg',
  'image-9.jpg',
  'image-10.jpg',
  'image-11.jpg',
  'image-12.jpg',
  'image-13.jpg',
  'image-14.jpg',
  'image-15.jpg',
  'image-16.jpg',
  'image-17.jpg',
]

export const GymFormContent = ({ form, isPending, owner, type }: GymFormContentProps) => {
  const [userSearchValue, setUserSearchValue] = useState<string>('') // ユーザー検索時の入力値
  const [userlists, setUserLists] = useState<{ id: string; name: string }[]>([]) // ユーザー検索結果
  const [selectedUser, setSelectedUser] = useState<{ id: string; name: string } | null>(null) // 選択中のユーザー
  const [cities, setCities] = useState<{ id: string; value: string }[] | null>(null)

  useLayoutEffect(() => {
    // 初回のmount時に都道府県が変更されたときの市区町村の選択肢を生成
    setCities(createAnableSelectCities(form.getValues('prefectureId')))

    if (owner) {
      setSelectedUser({ id: owner.id, name: owner.name })
    }
  }, [form, owner])

  // [Tips] watchメソッドを使って都道府県が変更されたときを監視して市区町村の選択肢を変更するテクニック
  useEffect(() => {
    // watchメソッドを使って都道府県が変更されたときを監視
    const subscription = form.watch(({ prefectureId }) => {
      if (!prefectureId) {
        return
      }
      setCities(createAnableSelectCities(prefectureId))
    })

    return () => subscription.unsubscribe()
  }, [form])

  // 選択可能な市区町村のリストを生成
  const createAnableSelectCities = (prefectureId: string) =>
    CITY.filter(({ prefectureId: id }) => id === Number(prefectureId)).map(({ id, value }) => ({
      id: id.toString(),
      value,
    }))

  const handleChange = (value: string) => {
    setUserSearchValue(value)
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    // Enterキーが押されたときの動作を防止
    if (event.key === 'Enter') {
      event.preventDefault()
    }
  }

  // [Tips] onCompositionEndハンドラーがgenerateされるタイミング | ユーザーが IME を使って文字を入力 -> 変換候補から選択または確定操作を行った直後にTriggerされる
  const handleSearchUser = async () => {
    await getUsersByName(userSearchValue).then((data) => {
      if (data) {
        setUserLists(data)
      }
    })
  }

  const handleClickOfficialOwner = () => {
    setSelectedUser(null)
    form.setValue('ownerId', undefined)
  }

  const handleClickMap = useCallback(
    (event: MapMouseEvent) => {
      if (!event.detail.latLng) {
        return null
      }

      const { lat, lng } = event.detail.latLng
      form.setValue('lat', lat)
      form.setValue('lng', lng)
    },
    [form]
  )

  const handleMarkerDrag = useCallback(
    (event: google.maps.MapMouseEvent) => {
      if (!event.latLng) {
        return null
      }

      const { lat, lng } = event.latLng.toJSON()
      form.setValue('lat', lat)
      form.setValue('lng', lng)
    },
    [form]
  )

  return (
    <div className="px-4 pb-4 space-y-6">
      {/* ジム名 */}
      <FormField
        control={form.control}
        name="name"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              ジム名 ※「MeetRun」を除いたジム名を入力する <span className="text-xs text-red-500">*必須</span>
            </FormLabel>
            <FormControl>
              <Input {...field} disabled={isPending} placeholder="北千住" type="text" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* エリア */}
      <div className="flex gap-x-8">
        {/* 都道府県 */}
        <div className="w-1/2">
          <FormField
            control={form.control}
            name="prefectureId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  都道府県 <span className="text-xs text-red-500">*必須</span>
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value.toString()}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="都道府県を選択する" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {PREFECTURE.map((prefecture) => (
                      <SelectItem key={prefecture.id} value={prefecture.id.toString()}>
                        {prefecture.value}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        {/* 市区町村 */}
        <div className="w-1/2">
          <FormField
            control={form.control}
            name="cityId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  市区町村 <span className="text-xs text-red-500">*必須</span>
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value.toString()}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="市区町村を選択する" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {cities?.map((city) => (
                      <SelectItem key={city.id} value={city.id.toString()}>
                        {city.value}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

      {/* 集合場所のMAP */}
      <div className="space-y-2">
        <p className="text-sm">
          地図上で集合場所にピンを置いてください <span className="text-xs text-red-500">*必須</span>
        </p>
        <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY!}>
          <div className="relative h-96 w-full border rounded-lg">
            <Map
              className="absolute h-full w-full overflow-hidden rounded-lg"
              defaultCenter={{ lat: form.getValues('lat'), lng: form.getValues('lng') }}
              defaultZoom={type === 'create' ? 6 : 16}
              onClick={handleClickMap}
            >
              <Marker
                position={{ lat: form.getValues('lat'), lng: form.getValues('lng') }}
                draggable={true}
                onDragEnd={handleMarkerDrag}
              />
            </Map>
          </div>
        </APIProvider>
      </div>

      {/* ジムのオーナー */}
      <div className="flex gap-x-8">
        {/* ユーザー選択 */}
        <div className="w-1/2">
          <FormField
            control={form.control}
            name="ownerId"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>ジムのオーナー</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn('justify-between', !field.value && 'text-muted-foreground')}
                      >
                        {(() => {
                          const user = userlists.find((user) => user.id === field.value)
                          return user?.name || 'ユーザー名を選択する'
                        })()}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="p-0">
                    <Command>
                      <CommandInput
                        placeholder="ユーザー名を入力してください"
                        onValueChange={handleChange}
                        onKeyDown={handleKeyDown}
                        onCompositionEnd={handleSearchUser} //[Tips] IME（Input Method Editor）を使用した文字入力の変換が終了したときに発火するイベントハンドラー
                      />
                      <CommandList>
                        <CommandEmpty>該当のユーザーが見つかりませんでした</CommandEmpty>
                        <CommandGroup>
                          {userlists.map((user) => (
                            <CommandItem
                              value={user.name}
                              key={user.id}
                              onSelect={() => {
                                form.setValue('ownerId', user.id)
                                setSelectedUser({ id: user.id, name: user.name })
                              }}
                            >
                              <Check
                                className={cn('mr-2 h-4 w-4', user.id === field.value ? 'opacity-100' : 'opacity-0')}
                              />
                              {user.name}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>

                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* ユーザー選択 */}
        <div className="w-1/2 flex justify-between gap-x-8">
          <div className="1/4 w-full">
            <p className="text-sm mb-0.5">選択中のユーザーID</p>
            <p className="flex items-center h-10">{selectedUser?.name || '未選択'}</p>
          </div>
          <div className="1/4 mt-6">
            <Button onClick={handleClickOfficialOwner} type={'reset'} size={'sm'}>
              MeetRun公式にする
            </Button>
          </div>
        </div>
      </div>

      {/* ジムのTOP画像 */}
      <FormField
        control={form.control}
        name="imageUrl"
        render={({ field }) => (
          <FormItem className="h-80 md:h-full overflow-y-scroll">
            <FormLabel>
              下記の中からイメージ画像を選択 <span className="text-xs text-red-500">*必須</span>
            </FormLabel>
            <FormControl>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4">
                {caverImages.map((image, index) => (
                  <div
                    key={index}
                    className="relative overflow-hidden aspect-video rounded-lg"
                    onClick={() => form.setValue('imageUrl', image)}
                  >
                    <Image
                      src={`/images/gym/${image}`}
                      alt="cover"
                      fill
                      sizes="100%"
                      className="object-cover rounded-lg hover:scale-110 transition duration-300 ease-in-out cursor-pointer"
                    />
                    <div className="absolute top-1.5 right-1.5 border border-white rounded-full h-4 w-4 flex justify-center items-center cursor-pointer">
                      {form.getValues('imageUrl') === image && <div className="bg-white h-3 w-3 rounded-full" />}
                    </div>
                  </div>
                ))}
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* SEO */}
      <FormField
        control={form.control}
        name="description"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              SEOに反映される description ※120文字以内で設定 <span className="text-xs text-red-500">*必須</span>
            </FormLabel>
            <FormControl>
              <Textarea {...field} disabled={isPending} className="resize-none" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* キャッチコピー */}
      <FormField
        control={form.control}
        name="tagline"
        render={({ field }) => (
          <FormItem>
            <FormLabel>ジム名の下に表示されるキャッチコピー</FormLabel>
            <FormControl>
              <Textarea {...field} disabled={isPending} className="resize-none" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* 集合場所 */}
      <FormField
        control={form.control}
        name="location"
        render={({ field }) => (
          <FormItem>
            <FormLabel>ジムの集合場所や開催場所の情報</FormLabel>
            <FormControl>
              <Textarea {...field} disabled={isPending} className="resize-none" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* アクセス情報 */}
      <FormField
        control={form.control}
        name="access"
        render={({ field }) => (
          <FormItem>
            <FormLabel>最寄りの駅や路線のアクセス情報</FormLabel>
            <FormControl>
              <Textarea {...field} disabled={isPending} className="resize-none" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  )
}
