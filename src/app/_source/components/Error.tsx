import { Center, Image, Text, VStack } from '@chakra-ui/react'

import { MY_IMAGES } from '@/generated/path/images'

import { CommonBackground } from './CommonBackground'

export const Error = () => {
  return (
    <Center w={'100vw'} h={'100vh'} borderRadius={'8px'} flexDir={'column'}>
      <CommonBackground />
      <VStack gap={'24px'}>
        <Image
          w={'180px'}
          h={'64px'}
          src={MY_IMAGES.COMMON_LOGO.src}
          alt={MY_IMAGES.COMMON_LOGO.alt}
        />

        <Image
          boxSize={'100px'}
          src={MY_IMAGES.COMMON_LETTER.src}
          alt={MY_IMAGES.COMMON_LETTER.alt}
        />

        <Text
          textStyle={'ridi-18'}
          color={'grey.8'}
          whiteSpace={'pre-line'}
          textAlign={'center'}
        >
          {`오류가 발생했어요.
키링을 다시 태그해주세요`}
        </Text>
      </VStack>
    </Center>
  )
}
