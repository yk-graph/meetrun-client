'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { z } from 'zod'

import { CalendarIcon } from 'lucide-react'

import { updateGymEntry } from '@/actions/gyms'
import { RadioButton } from '@/components/common'
import { FormContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { RadioGroup } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { EntryStatus } from '@/enums'
import { cn } from '@/lib/utils'
import { ActionsReturnType, FetchGymEntryType } from '@/types'
import { EnumToValue, formatJstDate, formatJstString } from '@/utils'
import { AdminEntryGymSchema } from '@/validations'
import { useAdminModal } from '@/stores'
import { useDate } from '@/hooks'

interface UpdateEntryGymFormProps {
  entry: FetchGymEntryType
}

export const UpdateEntryGymForm = ({ entry }: UpdateEntryGymFormProps) => {
  const router = useRouter()
  const { onClose } = useAdminModal()
  const [isPending, startTransition] = useTransition()
  const { convertJstString } = useDate()

  const form = useForm<z.infer<typeof AdminEntryGymSchema>>({
    resolver: zodResolver(AdminEntryGymSchema),
    defaultValues: {
      status: entry.status,
      startDate: entry.startDate ? new Date(entry.startDate.getTime() - 9 * 60 * 60 * 1000) : undefined,
    },
  })

  const handleChangeStatus = (status: keyof typeof EntryStatus) => {
    if (status === 'PENDING') {
      form.setValue('startDate', undefined)
    }

    form.setValue('status', status)
  }

  const handleSelectDate = (date: Date | undefined) => {
    if (!date) return
    form.setValue('startDate', date)
  }

  const handleChangeTime = (time: string) => {
    const currentSelectedDate = form.getValues('startDate')

    if (!currentSelectedDate) return

    const newDate = new Date(currentSelectedDate.setHours(Number(time)))
    form.setValue('startDate', newDate)
  }

  const handleChangeMinute = (minute: string) => {
    const currentSelectedDate = form.getValues('startDate')

    if (!currentSelectedDate) return

    const newDate = new Date(currentSelectedDate.setMinutes(Number(minute)))
    form.setValue('startDate', newDate)
  }

  const onSubmit = (values: z.infer<typeof AdminEntryGymSchema>) => {
    startTransition(() => {
      updateGymEntry(entry.id, values)
        .then((res: ActionsReturnType) => {
          if (res.success) {
            toast.success(res.message)
            onClose()
            router.refresh()
          } else {
            toast.error(res.message)
            onClose()
          }
        })
        .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormContainer
          title="ステータスの変更"
          footer={
            <div className="m-auto">
              <Button type="submit" disabled={isPending}>
                更新する
              </Button>
            </div>
          }
        >
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>該当するものを選択してください</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={handleChangeStatus}
                    defaultValue={field.value}
                    className="flex gap-2 flex-wrap"
                  >
                    {EnumToValue('entryStatus').map((value, index) => (
                      <RadioButton
                        key={index}
                        value={value}
                        label={EntryStatus[value as keyof typeof EntryStatus]}
                        widthSize="w-32"
                      />
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex gap-4">
            <FormField
              control={form.control}
              name="startDate"
              render={({ field }) => (
                <FormItem className="flex flex-col w-1/2">
                  <FormLabel>開始日時</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={'outline'}
                          className={cn('w-full pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}
                        >
                          {field.value ? convertJstString({ date: field.value }) : <span>日付を選択してください</span>}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={field.value} onSelect={handleSelectDate} />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-4 w-1/2">
              <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col w-1/2">
                    <FormLabel>時間</FormLabel>
                    <Select onValueChange={handleChangeTime} value={field.value?.getHours().toString()}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="h-40">
                        {Array.from({ length: 24 }, (_, i) => i).map((hour) => (
                          <SelectItem key={hour} value={hour.toString()}>
                            {hour}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col w-1/2">
                    <FormLabel>分</FormLabel>
                    <Select onValueChange={handleChangeMinute} value={field.value?.getMinutes().toString()}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="h-40">
                        {Array.from({ length: 60 }, (_, i) => i).map((minute) => (
                          <SelectItem key={minute} value={minute.toString()}>
                            {minute}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>
          </div>
        </FormContainer>
      </form>
    </Form>
  )
}
