'use client'

import { Button } from '@/components/ui/button'

interface LinkChatRoomButtonProps {
  chatRoomUrl: string | null
  className?: string
}

export const LinkChatRoomButton = ({ chatRoomUrl, className }: LinkChatRoomButtonProps) => {
  const handleClickLink = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    if (!chatRoomUrl) {
      alert('チャットルームがまだ作成されていないため、もう少々お待ちください。')
      return
    }

    window.open(chatRoomUrl, '_blank')
  }

  return (
    <Button size={'sm'} variant={chatRoomUrl ? 'default' : 'secondary'} className={className} onClick={handleClickLink}>
      メッセージ
    </Button>
  )
}
