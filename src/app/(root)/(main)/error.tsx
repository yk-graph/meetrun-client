'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Error({ error }: { error: Error & { digest?: string } }) {
  const router = useRouter()
  const [errorMsg, setErrorMsg] = useState<string>()

  useEffect(() => {
    if (error) {
      setErrorMsg(error.message)
    }
  }, [error])

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center">
      <h2 className="text-xl font-semibold mb-2 whitespace-pre-wrap text-center">{errorMsg}</h2>
      <button onClick={() => router.push('/')}>投稿の一覧に戻る</button>
    </div>
  )
}
