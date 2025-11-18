import { useState } from 'react'

import { Box, Button, Image, Spinner, Text, VStack } from '@chakra-ui/react'

import { overlay } from 'overlay-kit'

import { MY_IMAGES } from '@/generated/path/images'

import {
  CommonBackground,
  type CommonBackgroundPosition,
} from './CommonBackground'
import { ImageDrawer } from './drawer/ImageDrawer'
import { OVERLAY_IDS } from './drawer/overlayIds'

interface LetterViewerProps {
  image?: string | null
  imageDescription?: string
  title?: string
  letter: string
  onSaveLetter?: () => void
  backgroundPosition?: CommonBackgroundPosition
  contentRef?: React.RefObject<HTMLDivElement>
}

export const LetterViewer = ({
  image,
  imageDescription,
  title,
  letter,
  onSaveLetter,
  backgroundPosition = 'absolute',
  contentRef,
}: LetterViewerProps) => {
  return (
    <VStack
      w={'100%'}
      gap={'0'}
      position={'relative'}
      overflow={'hidden'}
      alignItems={'stretch'}
    >
      <Box ref={contentRef} position={'relative'}>
        <CommonBackground position={backgroundPosition} />
        <VStack w={'100%'} gap={'40px'} overflowX={'hidden'}>
          {(image || imageDescription) && (
            <ImageWrapper image={image} imageDescription={imageDescription} />
          )}
          <VStack w={'100%'} gap={'40px'} p={'0px 40px 64px'} maxW={'100%'}>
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
      </Box>

      {onSaveLetter && (
        <Box w={'100%'} p={'0 20px 16px'}>
          <Button
            w={'100%'}
            variant={'primary'}
            size={'lg'}
            onClick={onSaveLetter}
          >
            편지 저장하기
          </Button>
        </Box>
      )}
    </VStack>
  )
}

interface ImageWrapperProps {
  image?: string | null
  imageDescription?: string
}

const ImageWrapper = ({ image, imageDescription }: ImageWrapperProps) => {
  const [isImageLoading, setIsImageLoading] = useState(!!image)

  const handleImageClick = () => {
    if (!image) return

    overlay.open(
      ({ isOpen, close, unmount }) => {
        return (
          <ImageDrawer
            open={isOpen}
            onClose={() => {
              close()
              setTimeout(() => {
                unmount()
              }, 300)
            }}
            image={image}
          />
        )
      },
      {
        overlayId: OVERLAY_IDS.IMAGE,
      },
    )
  }

  const handleImageLoad = () => {
    setIsImageLoading(false)
  }

  const handleImageError = () => {
    setIsImageLoading(false)
  }

  return (
    <VStack
      w={'100%'}
      minW={'100%'}
      h={'100%'}
      p={'0 37px'}
      position={'relative'}
      gap={0}
      justifyContent={'center'}
      alignItems={'stretch'}
      mt={'34px'}
    >
      <Image
        src={MY_IMAGES.COMMON_FLOWER.src}
        alt={MY_IMAGES.COMMON_FLOWER.alt}
        boxSize={'64px'}
        zIndex={1000}
        position={'absolute'}
        top={'-34px'}
        left={'50%'}
        style={{ transform: 'translateX(-50%) rotate(2deg)' }}
      />
      <VStack
        w={'100%'}
        minW={'100%'}
        minH={image ? 'auto' : '300px'}
        p={'32px 16px 12px'}
        bg={'#F8FAF8'}
        transform={'rotate(2deg)'}
        boxShadow={'0 4px 16px 0 rgba(0, 0, 0, 0.16)'}
        onClick={handleImageClick}
        gap={'12px'}
        justifyContent={image ? 'flex-start' : 'center'}
        alignItems={'stretch'}
      >
        {image && (
          <Box
            w={'100%'}
            minW={'100%'}
            position={'relative'}
            minH={isImageLoading ? '200px' : 'auto'}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'center'}
          >
            {isImageLoading && (
              <Box
                position={'absolute'}
                top={'50%'}
                left={'50%'}
                transform={'translate(-50%, -50%)'}
              >
                <Spinner size="lg" color="primary.500" />
              </Box>
            )}
            <Image
              src={image}
              w={'100%'}
              minW={'100%'}
              h={'auto'}
              objectFit={'contain'}
              onLoad={handleImageLoad}
              onError={handleImageError}
              style={{
                display: isImageLoading ? 'none' : 'block',
                width: '100%',
              }}
            />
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
