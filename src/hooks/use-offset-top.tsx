/*
  対象の要素（ref）を受け取り、以下の2点の距離を返すカスタムフック
  ・現在スクロールしている場所がページの上端からどれだけの距離か（pageOffsetTop）
  ・ブラウザのウィンドウに表示されている部分の上端からどれだけの距離か（viewportTop）
*/

import React, { useEffect, useState, useCallback } from 'react'

const useOffsetTop = (ref: React.RefObject<HTMLElement>) => {
  const [viewportTop, setViewportTop] = useState<number | 0>(0)
  const [pageOffsetTop, setPageOffsetTop] = useState<number | 0>(0)

  const handler = useCallback(() => {
    if (!ref?.current) return

    const clientRect = ref.current.getBoundingClientRect()
    setViewportTop(clientRect.top)

    const newPageOffsetTop = clientRect.top + window.scrollY
    setPageOffsetTop(newPageOffsetTop)
  }, [ref])

  useEffect(() => {
    if (!ref?.current) return

    // マウント時にも実行
    handler()
    window.addEventListener('scroll', handler)

    // アンマウント時にイベントリスナーを解除
    return () => window.removeEventListener('scroll', handler)
  }, [ref, handler])

  return { viewportTop, pageOffsetTop }
}

export default useOffsetTop
