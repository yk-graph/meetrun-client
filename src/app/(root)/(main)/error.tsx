'use client'

import { useEffect, useState } from 'react'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const [errorMsg, setErrorMsg] = useState<string>()

  useEffect(() => {
    if (error) {
      setErrorMsg(error.message)
    }
  }, [error])

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center">
      <h2 className="text-xl font-semibold mb-2 whitespace-pre-wrap text-center">{errorMsg}</h2>
      <button onClick={() => reset()}>Try again</button>
    </div>
  )
}
