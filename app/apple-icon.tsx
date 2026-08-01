import { ImageResponse } from 'next/og'

export const size = {
  width: 180,
  height: 180,
}
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#FEFCF8',
          borderRadius: '40px',
        }}
      >
        <svg width="120" height="120" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20.5 12C15.8056 12 12 15.8056 12 20.5C12 25.1944 15.8056 29 20.5 29H31.5" stroke="#7C5CFC" strokeWidth="6" strokeLinecap="round" />
          <path d="M27.5 36C32.1944 36 36 32.1944 36 27.5C36 22.8056 32.1944 19 27.5 19H16.5" stroke="#D4A373" strokeWidth="6" strokeLinecap="round" />
          <path d="M27.5 19H29" stroke="#D4A373" strokeWidth="6" strokeLinecap="round" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  )
}
