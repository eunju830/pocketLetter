import { Box, Image } from '@chakra-ui/react'

import { MY_IMAGES } from '@/generated/path/images'

export const CommonBackground = () => {
  return (
    <Box
      w={'100vw'}
      h={'100vh'}
      position={'absolute'}
      top={0}
      left={0}
      zIndex={-1}
      bg={'#FEFDF9'}
    >
      <Image
        w={'100vw'}
        h={'100vh'}
        src={MY_IMAGES.COMMON_BACKGROUND.src}
        alt={MY_IMAGES.COMMON_BACKGROUND.alt}
      />
    </Box>
  )
}
