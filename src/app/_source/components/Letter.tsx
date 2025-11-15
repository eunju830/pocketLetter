import { HStack, VStack } from '@chakra-ui/react'

import { overlay } from 'overlay-kit'

import { CustomMenu } from '@/components/CustomMenu'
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
  return (
    <VStack w={'100vw'} h={'100dvh'} borderRadius={'8px'} flexDir={'column'}>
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
              onClick: () => {
                console.log('save')
              },
              style: {
                bg: 'grey.1',
              },
            },
          ]}
        />
      </HStack>
      <LetterViewer
        image={image}
        imageDescription={imageDescription}
        title={title}
        letter={letter}
      />
    </VStack>
  )
}
