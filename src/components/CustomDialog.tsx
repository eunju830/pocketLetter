import { ReactNode } from 'react'

import {
  Button,
  Dialog,
  HStack,
  Portal,
  SystemStyleObject,
  VStack,
} from '@chakra-ui/react'

interface CustomDialogProps {
  title?: string
  description?: string
  body?: ReactNode
  footer?: ReactNode
  trigger?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  action: {
    label: string
    onClick: () => void
    disabled?: boolean
    loading?: boolean
  }
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onCancel?: () => void
  styles?: {
    title?: SystemStyleObject
    description?: SystemStyleObject
    body?: SystemStyleObject
    footer?: SystemStyleObject
  }
}

export const CustomDialog = ({
  title,
  description,
  body,
  footer,
  trigger,
  size = 'md',
  action,
  onCancel,
  open,
  onOpenChange,
  styles,
}: CustomDialogProps) => {
  return (
    <Dialog.Root
      size={size}
      open={open}
      onOpenChange={onOpenChange ? ({ open }) => onOpenChange(open) : undefined}
    >
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            {(title || description) && (
              <Dialog.Header>
                {title && (
                  <Dialog.Title {...styles?.title}>{title}</Dialog.Title>
                )}
                {description && (
                  <Dialog.Description
                    whiteSpace={'pre-line'}
                    {...styles?.description}
                  >
                    {description}
                  </Dialog.Description>
                )}
              </Dialog.Header>
            )}
            {body && <Dialog.Body {...styles?.body}>{body}</Dialog.Body>}
            <Dialog.Footer {...styles?.footer}>
              <VStack w={'100%'} gap={'16px'}>
                {footer}
                <HStack w={'100%'} gap={'8px'}>
                  {(trigger || onCancel) && (
                    <Dialog.CloseTrigger asChild>
                      <Button
                        flex={1}
                        size={'lg'}
                        onClick={onCancel}
                        bg={'grey.0'}
                        color={'grey.8'}
                        border={'1px solid'}
                        borderColor={'grey.3'}
                        disabled={action.loading}
                      >
                        취소
                      </Button>
                    </Dialog.CloseTrigger>
                  )}
                  <Button
                    flex={1}
                    bg={'primary.1'}
                    color={'grey.0'}
                    size={'lg'}
                    onClick={action.onClick}
                    disabled={action.disabled}
                    loading={action.loading}
                  >
                    {action.label}
                  </Button>
                </HStack>
              </VStack>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}
