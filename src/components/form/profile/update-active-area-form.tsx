'use client'

import { useEffect, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'
import { ActiveArea } from '@prisma/client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { updateActiveArea } from '@/actions/profile'
import { FormContainer } from '@/components/container'
import { UpdateCityForm, UpdatePrefectureForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useActiveArea, useEditModal } from '@/stores'
import { ActionsReturnType } from '@/types'
import { ActiveAreaSchema } from '@/validations'

interface UpdateActiveAreaFormProps {
  activeAreas: ActiveArea[]
}

export const UpdateActiveAreaForm = ({ activeAreas }: UpdateActiveAreaFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useEditModal()
  const { selectedPrefectures, selectedCities, setPrefectures, setCities } = useActiveArea()

  useEffect(() => {
    // [Tips] Array.from(new Set)を使って2つの配列の重複を比較して削除する方法
    setPrefectures(Array.from(new Set(activeAreas.map(({ prefectureId }) => prefectureId))) || [])
    setCities(activeAreas.map(({ cityId }) => cityId) || [])
  }, [activeAreas, setCities, setPrefectures])

  const form = useForm<z.infer<typeof ActiveAreaSchema>>({
    resolver: zodResolver(ActiveAreaSchema),
    defaultValues: {
      prefectures: [],
      cities: [],
    },
  })

  const onSubmit = (values: z.infer<typeof ActiveAreaSchema>) => {
    startTransition(() => {
      updateActiveArea(values)
        .then((res: ActionsReturnType) => {
          if (res.success) {
            toast.success(res.message)
            onClose()
            router.refresh()
          } else {
            toast.error(res.message)
          }
        })
        .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(() => onSubmit({ prefectures: selectedPrefectures, cities: selectedCities }))}>
        <FormContainer
          title="活動エリアを変更する"
          footer={
            <div className="flex gap-4">
              <Button variant={'secondary'} type={'reset'} onClick={onClose}>
                キャンセル
              </Button>
              <Button disabled={!selectedPrefectures.length || !selectedCities || isPending} type="submit">
                変更する
              </Button>
            </div>
          }
        >
          <div className="flex h-80 gap-x-4 mt-4">
            <UpdatePrefectureForm />
            <UpdateCityForm />
          </div>
        </FormContainer>
      </form>
    </Form>
  )
}
