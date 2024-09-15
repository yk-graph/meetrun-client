'use client'

import { Button } from '@/components/ui/button'

interface LinkChatRoomButtonProps {
  chatRoomUrl: string | null
}

export const LinkChatRoomButton = ({ chatRoomUrl }: LinkChatRoomButtonProps) => {
  const handleClickLink = () => {
    if (!chatRoomUrl) {
      alert('チャットルームがまだ作成されていないため、もう少々お待ちください。')
      return
    }

    window.open(chatRoomUrl, '_blank')
  }

  return (
    <Button size={'sm'} variant={chatRoomUrl ? 'default' : 'secondary'} onClick={handleClickLink}>
      メッセージ
    </Button>
  )
}
