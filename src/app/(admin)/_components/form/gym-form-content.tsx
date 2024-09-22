'use client'

import { UseFormReturn } from 'react-hook-form'
import { z } from 'zod'
import Image from 'next/image'

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { CITY, PREFECTURE } from '@/constants'
import { AdminGymSchema } from '@/validations'

interface GymFormContentProps {
  form: UseFormReturn<z.infer<typeof AdminGymSchema>>
  isPending: boolean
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

export const GymFormContent = ({ form, isPending }: GymFormContentProps) => {
  return (
    <div className="px-4 space-y-6">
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
                    {CITY.map((city) => (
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
