import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center gap-4">
      <h2 className="text-2xl font-bold">該当のメンバーが存在しません</h2>
      <Link href="/users">メンバー一覧に戻る</Link>
    </div>
  )
}
