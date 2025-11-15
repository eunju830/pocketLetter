import { Box, Image, Text, VStack } from '@chakra-ui/react'

import { overlay } from 'overlay-kit'

import { MY_IMAGES } from '@/generated/path/images'

import { CommonBackground } from './CommonBackground'
import { ImageDrawer } from './drawer/ImageDrawer'
import { OVERLAY_IDS } from './drawer/overlayIds'

interface LetterViewerProps {
  image?: string | null
  imageDescription?: string
  title?: string
  letter: string
}

export const LetterViewer = ({
  image,
  imageDescription,
  title,
  letter,
}: LetterViewerProps) => {
  return (
    <VStack w={'100%'} gap={'40px'}>
      <CommonBackground />
      {(image || imageDescription) && (
        <ImageWrapper image={image} imageDescription={imageDescription} />
      )}
      <VStack w={'100%'} gap={'40px'} p={'0px 40px 64px'}>
        {title && (
          <Text
            w={'100%'}
            textStyle={'ridi-32'}
            color={'grey.8'}
            textAlign={'left'}
          >
            {title}
          </Text>
        )}
        <Text
          w={'100%'}
          textStyle={'ridi-20'}
          color={'grey.8'}
          whiteSpace={'pre-line'}
          textAlign={'left'}
        >
          {letter}
        </Text>
      </VStack>
    </VStack>
  )
}

interface ImageWrapperProps {
  image?: string | null
  imageDescription?: string
}

const ImageWrapper = ({ image, imageDescription }: ImageWrapperProps) => {
  const handleImageClick = () => {
    if (!image) return

    overlay.open(
      ({ isOpen, close }) => {
        return <ImageDrawer open={isOpen} onClose={close} image={image} />
      },
      {
        overlayId: OVERLAY_IDS.IMAGE,
      },
    )
  }
  return (
    <VStack
      w={'100%'}
      h={'100%'}
      p={'0 37px'}
      position={'relative'}
      gap={0}
      justifyContent={'center'}
      alignItems={'center'}
      mt={'34px'}
    >
      <Image
        w={'100%'}
        src={MY_IMAGES.COMMON_FLOWER.src}
        alt={MY_IMAGES.COMMON_FLOWER.alt}
        boxSize={'64px'}
        transform={'rotate(2deg)'}
        zIndex={1000}
        position={'absolute'}
        top={'-34px'}
      />
      <VStack
        w={'100%'}
        h={'100%'}
        p={'32px 16px 12px'}
        bg={'#F8FAF8'}
        transform={'rotate(2deg)'}
        boxShadow={'0 4px 16px 0 rgba(0, 0, 0, 0.16)'}
        onClick={handleImageClick}
      >
        {image && (
          <Box w={'100%'} h={'100%'}>
            <Image src={image} />
          </Box>
        )}

        {imageDescription && (
          <Text textStyle={'ownglyph'} color={'#433C35'}>
            {imageDescription}
          </Text>
        )}
      </VStack>
    </VStack>
  )
}
