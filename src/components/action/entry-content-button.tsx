'use client'

import { Button, ButtonProps } from '@/components/ui/button'

interface Props {
  size?: ButtonProps['size']
  variant?: ButtonProps['variant']
}

export const EntryContentButton = ({ size = 'default', variant = 'default' }: Props) => {
  return (
    <Button size={size} variant={variant} onClick={() => alert('Sorry 現在実装中')}>
      Entry
    </Button>
  )
}
