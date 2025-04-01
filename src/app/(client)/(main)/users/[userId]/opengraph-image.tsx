import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

// Image generation
<<<<<<< HEAD
export default async function Image({ name, avatarUrl, company, isAllowRequest }: Props) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(to bottom right, #3978d1, #051b39)',
          borderRadius: '15px',
          overflow: 'hidden',
          position: 'relative',
          padding: '1.4rem',
        }}
      >
        {name}
      </div>
    ),
  )
=======
export default async function Image({ params }: { params: { userId: string } }) {
  try {
    console.log('Generating OG image for user ID:', params.userId)

    // テスト用の単純な画像
    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'blue',
            color: 'white',
            fontSize: '48px',
            padding: '20px',
          }}
        >
          User: {params.userId || 'No ID'}
        </div>
      ),
      { ...size },
    )
  } catch (error) {
    console.error('Error generating image:', error)
    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'red',
            color: 'white',
            fontSize: '32px',
          }}
        >
          Error: {error instanceof Error ? error.message : 'Unknown error'}
        </div>
      ),
      { ...size },
    )
  }
>>>>>>> develop
}
