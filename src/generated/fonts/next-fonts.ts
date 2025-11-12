import localFont from 'next/font/local'

export const pretendard = localFont({
  variable: '--font-pretendard',
  display: 'swap',
  preload: true,
  fallback: [
    'Pretendard Variable',
    'Pretendard',
    '-apple-system',
    'BlinkMacSystemFont',
    'system-ui',
    'Roboto',
    'Helvetica Neue',
    'Segoe UI',
    'Apple SD Gothic Neo',
    'Noto Sans KR',
    'Malgun Gothic',
    'Apple Color Emoji',
    'Segoe UI Emoji',
    'Segoe UI Symbol',
    'sans-serif',
  ],
  src: [
    {
      style: 'normal',
      weight: '45 920',
      path: '../../../public/fonts/pretendard/PretendardVariable.woff2',
    },
  ],
})

export const ridiBatang = localFont({
  variable: '--font-ridi-batang',
  display: 'swap',
  preload: true,
  fallback: ['serif'],
  src: [
    {
      style: 'normal',
      weight: '400',
      path: '../../../public/fonts/RIDIBatang.otf',
    },
  ],
})

export const ownglyph = localFont({
  variable: '--font-ownglyph',
  display: 'swap',
  preload: true,
  fallback: ['sans-serif'],
  src: [
    {
      style: 'normal',
      weight: '400',
      path: '../../../public/fonts/ownglyph.ttf',
    },
  ],
})
