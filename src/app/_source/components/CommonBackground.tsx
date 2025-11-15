import { Box, Image } from '@chakra-ui/react'

import { MY_IMAGES } from '@/generated/path/images'

export const CommonBackground = () => {
  return (
    <Box
      w={'100%'}
      h={'100%'}
      position={'absolute'}
      top={0}
      left={0}
      zIndex={-1}
      bg={'#FEFDF9'}
    >
      <Image
        w={'100%'}
        h={'100%'}
        src={MY_IMAGES.COMMON_BACKGROUND.src}
        alt={MY_IMAGES.COMMON_BACKGROUND.alt}
        objectFit={'cover'}
      />
    </Box>
  )
}
