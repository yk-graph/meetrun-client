'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { toast } from 'react-hot-toast'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { updateActiveAreas } from '@/actions/profile'
import { CITY, PREFECTURE } from '@/constants'
import { useProfileEditModal } from '@/stores'
import type { SafeUser } from '@/types/safe-user'
import { ActiveAreaSchema } from '@/validations'

import { FormWrapper } from '@/components/profile'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface ActiveAreaFormProps {
  user: SafeUser
}

const ActiveAreaForm = ({ user }: ActiveAreaFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const profileEditModal = useProfileEditModal()

  const form = useForm<z.infer<typeof ActiveAreaSchema>>({
    resolver: zodResolver(ActiveAreaSchema),
    defaultValues: {
      prefectures: user.activeAreas?.map((area) => area.prefectureId.toString()) || [],
      cities: user.activeAreas?.map((area) => area.cityId.toString()) || [],
    },
  })

  const onSubmit = (values: z.infer<typeof ActiveAreaSchema>) => {
    startTransition(() => {
      updateActiveAreas(values)
        .then((data) => {
          if (data.error) {
            toast.error(data.error)
          }
          if (data.success) {
            toast.success(data.success)
            profileEditModal.onClose()
            router.refresh()
          }
        })
        .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
    })
  }

  return (
    <FormWrapper headerLabel="活動エリアを変更する">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="prefectures"
            render={() => (
              <FormItem>
                <Tabs defaultValue="prefectures" className="w-full flex flex-col space-y-8">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="prefecture">都道府県</TabsTrigger>
                    <TabsTrigger value="city" disabled={!form.getValues('prefectures').length}>
                      市区町村
                    </TabsTrigger>
                  </TabsList>

                  {/* 都道府県のチェックボックス */}
                  <TabsContent
                    value="prefecture"
                    className="flex flex-wrap gap-y-4 h-4/5 max-h-[480px] overflow-y-auto"
                  >
                    {PREFECTURE.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="prefectures"
                        render={({ field }) => {
                          return (
                            <FormItem key={item.id} className="flex items-center w-1/3 space-x-4 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item.id.toString())}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, item.id.toString()])
                                      : field.onChange(field.value?.filter((value) => value !== item.id.toString()))
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="text-lg">{item.name}</FormLabel>
                            </FormItem>
                          )
                        }}
                      />
                    ))}
                  </TabsContent>

                  {/* 市区町村のチェックボックス */}
                  <TabsContent value="city" className="flex flex-wrap gap-y-4 h-4/5 max-h-[480px] overflow-y-auto">
                    {CITY.filter((item) => form.getValues('prefectures').includes(item.prefectureId.toString())).map(
                      (item) => (
                        <FormField
                          key={item.id}
                          control={form.control}
                          name="cities"
                          render={({ field }) => {
                            return (
                              <FormItem key={item.id} className="flex items-center w-1/3 space-x-4 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(item.id.toString())}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([...field.value, item.id.toString()])
                                        : field.onChange(field.value?.filter((value) => value !== item.id.toString()))
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="text-lg">{item.name}</FormLabel>
                              </FormItem>
                            )
                          }}
                        />
                      )
                    )}
                  </TabsContent>
                </Tabs>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex gap-x-4">
            <Button disabled={isPending} variant="outline" className="w-full" onClick={profileEditModal.onClose}>
              キャンセル
            </Button>
            <Button
              disabled={!form.getValues('prefectures').length || !form.getValues('cities').length || isPending}
              variant="default"
              className="w-full"
              type="submit"
            >
              更新
            </Button>
          </div>
        </form>
      </Form>
    </FormWrapper>
  )
}

export default ActiveAreaForm
