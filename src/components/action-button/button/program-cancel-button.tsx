import { Button } from '@/components/ui/button'

interface ProgramCancelButtonProps {
  programId: string
  programDateId: number
}

export const ProgramCancelButton = ({ programId, programDateId }: ProgramCancelButtonProps) => {
  return (
    <Button size={'sm'} variant={'secondary'}>
      キャンセルする
    </Button>
  )
}
