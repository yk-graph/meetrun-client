import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'MeetRun'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

interface Props {
  name: string
  avatarUrl: string
  company?: string
  isAllowRequest: boolean
}

// Image generation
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
}
