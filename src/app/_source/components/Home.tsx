import { Button, Center, Image, Text, VStack } from '@chakra-ui/react'

import { overlay } from 'overlay-kit'

import { MY_IMAGES } from '@/generated/path/images'

import { CommonBackground } from './CommonBackground'
import { CreateDrawer } from './drawer/CreateDrawer'
import { OVERLAY_IDS } from './drawer/overlayIds'

export const Home = () => {
  const handleCreateLetter = () => {
    overlay.open(
      ({ isOpen, close, unmount }) => {
        return (
          <CreateDrawer
            open={isOpen}
            onClose={() => {
              close()
              setTimeout(() => {
                unmount()
              }, 300)
            }}
          />
        )
      },
      {
        overlayId: OVERLAY_IDS.CREATE,
      },
    )
  }

  return (
    <Center w={'100vw'} h={'100dvh'} borderRadius={'8px'} flexDir={'column'}>
      <CommonBackground />
      <VStack gap={'40px'}>
        <VStack gap={'8px'}>
          <Image
            w={'180px'}
            h={'64px'}
            src={MY_IMAGES.COMMON_LOGO.src}
            alt={MY_IMAGES.COMMON_LOGO.alt}
          />
          <Text
            textStyle={'ridi-18'}
            color={'grey.8'}
            whiteSpace={'pre-line'}
            textAlign={'center'}
          >
            {`마음의 힘이 되는
        온기 한 조각,`}
          </Text>
        </VStack>

        <Image
          boxSize={'200px'}
          src={MY_IMAGES.COMMON_LETTER.src}
          alt={MY_IMAGES.COMMON_LETTER.alt}
        />

        <Button w={'240px'} onClick={handleCreateLetter}>
          편지 작성하기
        </Button>
      </VStack>
    </Center>
  )
}
