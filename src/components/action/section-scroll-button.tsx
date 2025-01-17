import { ChevronsDown } from 'lucide-react'

interface Props {
  label: string
  target: string
}

export const SectionScrollButton = ({ label, target }: Props) => {
  return (
    <a href={`#${target}`} className="absolute inset-x-0 bottom-4 flex flex-col items-center gap-y-2 cursor-pointer">
      <p className="text-white">{label}</p>
      <ChevronsDown size={20} className="animate-bounce stroke-white" />
    </a>
  )
}
