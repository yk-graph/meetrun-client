'use client'

import { useProfileEditModal } from '@/stores'
import { Button } from '@/components/ui/button'

interface FormWrapperProps {
  children: React.ReactNode
  headerLabel: string
}

const FormWrapper = ({ children, headerLabel }: FormWrapperProps) => {
  const { onClose } = useProfileEditModal()

  return (
    <div className="flex flex-col gap-y-8">
      <div className="text-2xl text-center font-bold">{headerLabel}</div>
      {children}
    </div>
  )
}

export default FormWrapper
