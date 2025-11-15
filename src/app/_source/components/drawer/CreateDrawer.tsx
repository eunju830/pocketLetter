import { useRef, useState } from 'react'

import {
  Box,
  Button,
  Center,
  HStack,
  IconButton,
  Image,
  Input,
  Text,
  Textarea,
  VStack,
} from '@chakra-ui/react'

import { overlay } from 'overlay-kit'

import { DrawerBasis } from '@/components/@drawer/drawer-basis'
import {
  CaretLeftIcon,
  ImageSquareIcon,
  XIcon,
} from '@/generated/icons/MyIcons'
import { useGlobalStore } from '@/stores/global/store'

import { useCreateLetter } from '../../hook/api/usePocketLetter'
import { useCreateLetterForm } from '../../hook/useCreateLetterForm'
import { PreviewDrawer } from './PreviewDrawer'
import { OVERLAY_IDS } from './overlayIds'

interface CreateDrawerProps {
  open: boolean
  onClose: () => void
}
export const CreateDrawer = ({ open, onClose }: CreateDrawerProps) => {
  const {
    register,
    handleSubmit,
    formState: { isValid },
    watch,
    setValue,
  } = useCreateLetterForm()

  const fileInputRef = useRef<HTMLInputElement>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const uid = useGlobalStore((state) => state.uid)

  const { mutate, isPending } = useCreateLetter()

  const letterValue = watch('letter')

  const handleImageClick = () => {
    fileInputRef.current?.click()
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setValue('image', file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleImageRemove = () => {
    setValue('image', null)
    setImagePreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleCreateLetter = handleSubmit((data) => {
    if (!uid) {
      return
    }

    mutate({
      uid,
      title: data.title,
      letter: data.letter,
      imageDescription: data.imageDescription,
      image: data.image,
    })

    console.log(data)
  })

  const handlePreview = () => {
    const title = watch('title')
    const letter = watch('letter')
    const imageDescription = watch('imageDescription')
    const image = imagePreview

    if (!letter) {
      return
    }

    overlay.open(
      ({ isOpen, close, unmount }) => {
        return (
          <PreviewDrawer
            open={isOpen}
            onClose={() => {
              close()
              setTimeout(() => {
                unmount()
              }, 300)
            }}
            title={title}
            letter={letter}
            imageDescription={imageDescription}
            image={image}
          />
        )
      },
      {
        overlayId: OVERLAY_IDS.PREVIEW,
      },
    )
  }
  return (
    <DrawerBasis
      open={open}
      onClose={onClose}
      header={
        <HStack w={'100%'} justifyContent={'space-between'}>
          <HStack gap={'8px'}>
            <CaretLeftIcon
              boxSize={'28px'}
              onClick={onClose}
              color={'grey.8'}
            />
            <Text textStyle={'ridi-18'} color={'grey.8'}>
              편지 작성
            </Text>
          </HStack>

          <Button
            variant={'outline'}
            size={'sm'}
            disabled={!isValid}
            onClick={handlePreview}
          >
            미리보기
          </Button>
        </HStack>
      }
      body={
        <VStack gap={'24px'}>
          <VStack w={'100%'} gap={'8px'}>
            <Input
              placeholder={'제목을 입력해주세요.'}
              {...register('title')}
            />
            <VStack w={'100%'} gap={'8px'}>
              <Textarea
                placeholder={'내용을 입력해주세요.'}
                {...register('letter')}
              />
              <Box w={'100%'} textAlign={'right'}>
                <Text>{letterValue?.length || 0}/10,000</Text>
              </Box>
            </VStack>
          </VStack>
          <VStack w={'100%'} gap={'8px'}>
            {imagePreview && (
              <ImagePreview
                imagePreview={imagePreview}
                handleImageRemove={handleImageRemove}
              />
            )}

            <Center
              w={'100%'}
              h={'50px'}
              p={'0 12px'}
              border={'1px solid'}
              borderColor={'grey.3'}
              borderRadius={'8px'}
              cursor={'pointer'}
              onClick={handleImageClick}
              position={'relative'}
              bg={imagePreview ? 'grey.1' : 'transparent'}
            >
              <HStack w={'100%'} h={'50px'} justify={'space-between'}>
                <Text textStyle={'body-14'} color={'grey.5'}>
                  함께 보낼 사진을 첨부해주세요
                </Text>
                <ImageSquareIcon boxSize={'24px'} color={'grey.5'} />
              </HStack>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleImageChange}
              />
            </Center>
            <Input
              placeholder={'사진에 대한 설명을 입력해주세요'}
              {...register('imageDescription')}
            />
          </VStack>
        </VStack>
      }
      footer={
        <Button
          w={'100%'}
          variant={'primary'}
          size={'lg'}
          disabled={!isValid}
          loading={isPending}
          onClick={handleCreateLetter}
        >
          작성 완료
        </Button>
      }
      styles={{
        content: {
          bg: 'white',
        },
        body: {
          p: '25px 36px',
        },
      }}
    />
  )
}

interface ImagePreviewProps {
  imagePreview: string
  handleImageRemove: () => void
}

const ImagePreview = ({
  imagePreview,
  handleImageRemove,
}: ImagePreviewProps) => {
  return (
    <Box w={'100%'} justifyContent={'left'}>
      <Box w={'80px'} h={'80px'} position={'relative'}>
        <Image
          src={imagePreview}
          alt="Preview"
          w={'100%'}
          h={'100%'}
          objectFit={'cover'}
          borderRadius={'8px'}
        />
        <IconButton
          boxSize={'20px'}
          aria-label="Remove image"
          position={'absolute'}
          top={'-4px'}
          right={'-4px'}
          size={'sm'}
          borderRadius={'full'}
          bg={'yellow.5'}
          color={'white'}
          onClick={handleImageRemove}
        >
          <XIcon boxSize={'16px'} color={'white'} />
        </IconButton>
      </Box>
    </Box>
  )
}
