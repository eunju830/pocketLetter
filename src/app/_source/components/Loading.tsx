import { Center, Image, Text, VStack } from '@chakra-ui/react'

import { MY_IMAGES } from '@/generated/path/images'

import { CommonBackground } from './CommonBackground'

export const Loading = () => {
  return (
    <Center w="100vw" h="100vh">
      <CommonBackground />
      <VStack gap={'24px'}>
        <Image
          boxSize={'64px'}
          src={MY_IMAGES.COMMON_FLOWER.src}
          alt={MY_IMAGES.COMMON_FLOWER.alt}
          animation="spin 3s linear infinite"
        />
        <Text textStyle={'ridi-20'} color={'grey.8'}>
          편지를 불러오고 있어요..
        </Text>
      </VStack>
    </Center>
  )
}
