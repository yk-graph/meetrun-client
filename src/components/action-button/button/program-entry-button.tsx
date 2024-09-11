import { Button } from '@/components/ui/button'
import { Program, ProgramDate } from '@prisma/client'

interface ProgramEntryButtonProps {
  program: Program
  programDate: ProgramDate
  isLogin: boolean
}

export const ProgramEntryButton = ({ program, programDate, isLogin }: ProgramEntryButtonProps) => {
  return <Button size={'sm'}>エントリーする</Button>
}
