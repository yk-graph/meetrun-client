import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'
import React from 'react' // Reactをインポート

export const runtime = 'edge'

export async function GET(request: NextRequest, { params }: { params: { userId: string } }) {
  // JSX要素を明示的に作成
  const jsx = React.createElement(
    'div',
    {
      style: {
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'blue',
        color: 'white',
        fontSize: '48px',
      },
    },
    `User ID: ${params.userId}`,
  )

  // 作成したJSX要素を使用
  return new ImageResponse(jsx, { width: 1200, height: 630 })
}
