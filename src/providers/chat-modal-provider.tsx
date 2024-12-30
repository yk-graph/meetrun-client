'use client'

import { ChatMessageProvider } from '@/components/form'
import { TextareaInput } from '@/components/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useChatModal } from '@/stores'

export const ChatModalProvider = () => {
  const { isOpen, onOpen, onClose, type, userId, eventId } = useChatModal()

  const onChange = (open: boolean) => {
    if (open) {
      onOpen()
    } else {
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onChange}>
      <DialogContent className="rounded-lg">
        <DialogHeader className="px-4">
          <DialogTitle>{type === 'new' ? '新規メッセージ' : 'メッセージ編集'}</DialogTitle>
        </DialogHeader>
        <ChatMessageProvider userId={userId} eventId={eventId}>
          <div className="max-h-80 overflow-y-scroll px-4 pb-4">
            <TextareaInput
              name="content"
              label="メッセージ"
              placeholder="メッセージを入力してください"
              description="100文字以内で入力してください"
            />
          </div>
        </ChatMessageProvider>
      </DialogContent>
    </Dialog>
  )
}
