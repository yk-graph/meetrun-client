import { Button } from '@/components/ui/button'

interface TextEditRowProps {
  text: string
}

export const TextEditRow = ({ text }: TextEditRowProps) => {
  return (
    <div className="flex items-center gap-4 md:flex-1">
      <div className="text-bold flex-1 w-full break-words">{text}</div>
      <Button variant={'ghost'} size={'sm'}>
        変更する
      </Button>
    </div>
  )
}
