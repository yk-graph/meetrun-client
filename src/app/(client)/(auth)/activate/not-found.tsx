import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="h-40 sm:h-[480px] flex justify-center items-center flex-col gap-y-4">
      <h2 className="text-2xl font-bold">ユーザーの有効化に失敗しました</h2>
      <p>メールを受信してから24時間以内にユーザーの有効化を行ってください</p>
      <Button size={'sm'}>再度メールを送る</Button>
    </div>
  )
}
