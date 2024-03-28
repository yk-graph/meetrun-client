'use client'

interface ModalFormHeadingProps {
  label?: string
  title: string
  description: React.ReactElement
}

const ModalFormHeading = ({ label = '3ステップで登録！', title, description }: ModalFormHeadingProps) => {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-lg font-bold">{title}</p>
      {description}
    </div>
  )
}

export default ModalFormHeading
