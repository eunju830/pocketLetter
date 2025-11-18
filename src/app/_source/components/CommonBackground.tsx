import { Box } from '@chakra-ui/react'

import { MY_IMAGES } from '@/generated/path/images'

export type CommonBackgroundPosition = 'fixed' | 'absolute'

interface CommonBackgroundProps {
  position?: CommonBackgroundPosition
}

export const CommonBackground = ({
  position = 'fixed',
}: CommonBackgroundProps) => {
  return (
    <Box
      w={'100%'}
      h={'100%'}
      minH={'100%'}
      position={position}
      top={0}
      left={0}
      right={0}
      bottom={0}
      zIndex={-1}
      bg={'#FEFDF9'}
      backgroundImage={`url(${MY_IMAGES.COMMON_BACKGROUND.src})`}
      backgroundRepeat={'repeat'}
      backgroundSize={'auto'}
      backgroundPosition={'top left'}
      pointerEvents={'none'}
    />
  )
}
