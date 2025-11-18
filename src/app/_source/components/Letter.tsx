import { useRef } from 'react'

import { Box, HStack, VStack } from '@chakra-ui/react'

import html2canvas from 'html2canvas'
import { overlay } from 'overlay-kit'

import { CustomMenu } from '@/components/CustomMenu'
import { showToast } from '@/components/toaster'
import { DotsThreeVerticalIcon } from '@/generated/icons/MyIcons'

import { CommonBackground } from './CommonBackground'
import { LetterViewer } from './LetterViewer'
import { ResetAlert } from './ResetAlert'
import { OVERLAY_IDS } from './drawer/overlayIds'

interface LetterProps {
  image?: string | null
  imageDescription?: string
  title?: string
  letter: string
}

export const Letter = ({
  image,
  imageDescription,
  title,
  letter,
}: LetterProps) => {
  const letterViewerRef = useRef<HTMLDivElement>(null)

  const handleResetLetter = () => {
    overlay.open(
      ({ isOpen, close }) => {
        return <ResetAlert open={isOpen} onClose={close} />
      },
      {
        overlayId: OVERLAY_IDS.RESET,
      },
    )
  }

  const handleSaveLetter = async () => {
    if (!letterViewerRef.current) return

    try {
      const canvas = await html2canvas(letterViewerRef.current, {
        backgroundColor: null,
        scale: 2, // 고해상도
        useCORS: true, // 외부 이미지 허용
        logging: false,
      })

      // Canvas를 Blob으로 변환
      canvas.toBlob((blob) => {
        if (!blob) return

        // 다운로드 링크 생성
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `편지_${new Date().getTime()}.png`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
      }, 'image/png')
      showToast({ description: '사진을 다운로드했어요' })
    } catch (error) {
      console.error('이미지 저장 실패:', error)
      alert('편지 저장에 실패했습니다.')
    }
  }

  return (
    <VStack
      w={'100%'}
      h={'100%'}
      minH={'100dvh'}
      borderRadius={'8px'}
      flexDir={'column'}
      position={'relative'}
      overflowX={'hidden'}
    >
      <CommonBackground />
      <HStack w={'100%'} justifyContent={'flex-end'} p={'12px 20px'}>
        <CustomMenu
          trigger={<DotsThreeVerticalIcon boxSize={'28px'} color={'grey.8'} />}
          items={[
            {
              label: '편지 초기화',
              value: 'reset',
              onClick: handleResetLetter,
              style: {
                color: 'red',
              },
            },
            {
              label: '편지 저장',
              value: 'save',
              onClick: handleSaveLetter,
              style: {
                bg: 'grey.1',
              },
            },
          ]}
        />
      </HStack>
      <Box w={'100%'} ref={letterViewerRef}>
        <LetterViewer
          image={image}
          imageDescription={imageDescription}
          title={title}
          letter={letter}
        />
      </Box>
    </VStack>
  )
}
