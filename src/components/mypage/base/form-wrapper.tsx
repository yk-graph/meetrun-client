'use client'

interface FormWrapperProps {
  children: React.ReactNode
  headerLabel: string
}

const FormWrapper = ({ children, headerLabel }: FormWrapperProps) => {
  return (
    <div className="flex flex-col gap-y-4">
      <div className="text-lg text-center font-bold">{headerLabel}</div>
      {children}
    </div>
  )
}

export default FormWrapper
