import { Box, HStack, Text } from '@chakra-ui/react'

import { DrawerBasis } from '@/components/@drawer/drawer-basis'
import { CaretLeftIcon } from '@/generated/icons/MyIcons'

import { LetterViewer } from '../LetterViewer'

interface PreviewDrawerProps {
  open: boolean
  onClose: () => void
  title?: string
  letter: string
  imageDescription?: string
  image?: string | null
}

export const PreviewDrawer = ({
  open,
  onClose,
  title,
  letter,
  imageDescription,
  image,
}: PreviewDrawerProps) => {
  return (
    <DrawerBasis
      open={open}
      onClose={onClose}
      header={
        <Box pos={'relative'}>
          <HStack w={'100%'} justifyContent={'space-between'}>
            <HStack gap={'8px'}>
              <CaretLeftIcon
                boxSize={'28px'}
                onClick={onClose}
                color={'grey.8'}
              />
              <Text textStyle={'ridi-18'} color={'grey.8'}>
                편지 미리보기
              </Text>
            </HStack>
          </HStack>
        </Box>
      }
      body={
        <LetterViewer
          image={image}
          imageDescription={imageDescription}
          title={title}
          letter={letter}
          backgroundPosition="fixed"
        />
      }
    />
  )
}
