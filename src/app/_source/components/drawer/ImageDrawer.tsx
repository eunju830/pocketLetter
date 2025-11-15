import { Center, HStack, Image } from '@chakra-ui/react'

import { DrawerBasis } from '@/components/@drawer/drawer-basis'
import { CaretLeftIcon } from '@/generated/icons/MyIcons'

interface ImageDrawerProps {
  open: boolean
  onClose: () => void
  image: string
}
export const ImageDrawer = ({ open, onClose, image }: ImageDrawerProps) => {
  return (
    <DrawerBasis
      open={open}
      onClose={onClose}
      header={
        <HStack w={'100%'} justifyContent={'space-between'}>
          <HStack gap={'8px'}>
            <CaretLeftIcon boxSize={'28px'} onClick={onClose} color={'white'} />
          </HStack>
        </HStack>
      }
      body={
        <Center w={'100%'} h={'100%'}>
          <Image src={image} alt={'편지 이미지'} />
        </Center>
      }
      styles={{
        content: {
          bg: '#1B1C1D',
        },
      }}
    />
  )
}
