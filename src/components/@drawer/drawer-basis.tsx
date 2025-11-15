import {
  Box,
  Drawer,
  DrawerRootProps,
  Flex,
  Portal,
  SystemStyleObject,
  Text,
} from '@chakra-ui/react'

import { XIcon } from '@/generated/icons/MyIcons'

interface DrawerBasisProps extends Omit<DrawerRootProps, 'children'> {
  trigger?: React.ReactNode

  header?: React.ReactNode
  body?: React.ReactNode
  footer?: React.ReactNode
  container?: React.RefObject<HTMLElement>

  styles?: {
    content?: SystemStyleObject
    header?: SystemStyleObject
    body?: SystemStyleObject
    footer?: SystemStyleObject
  }
  onClose: () => void
}
export const DrawerBasis = ({
  trigger,
  header,
  body,
  footer,
  // container,
  styles,
  open,
  // onOpenChange,
  onClose,
  ...props
}: DrawerBasisProps) => {
  return (
    <Drawer.Root
      open={open}
      onOpenChange={(details) => {
        // onOpenChange(details)
        if (details.open) {
          onClose()
        }
      }}
      {...props}
    >
      {trigger && <Drawer.Trigger asChild>{trigger}</Drawer.Trigger>}
      <Portal>
        <Drawer.Backdrop
          w={'100% !important'}
          h={'100% !important'}
          bg={'transparent.basic.2'}
          position="absolute"
          top={0}
          left={0}
        />
        <Drawer.Positioner
          position="absolute"
          top={0}
          left={0}
          w="100%"
          h="100%"
        >
          <Drawer.Content bg="background.basic.1" p={'0'} {...styles?.content}>
            {header && (
              <Drawer.Header {...styles?.header}>{header}</Drawer.Header>
            )}

            {body && <Drawer.Body {...styles?.body}>{body}</Drawer.Body>}

            {footer && (
              <Drawer.Footer {...styles?.footer}>
                <Box w={'100%'}>{footer}</Box>
              </Drawer.Footer>
            )}
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  )
}

interface BottomDrawerHeaderProps {
  title?: string
  onClose?: () => void
  isDark?: boolean
}

export function BottomDrawerHeader({
  title,
  onClose,
  isDark,
}: BottomDrawerHeaderProps) {
  return (
    <Flex
      w={'100%'}
      h={'48px'}
      alignItems={'center'}
      justifyContent={'space-between'}
    >
      <Text
        textStyle={'pre-heading-05'}
        color={isDark ? 'content.8' : 'content.1'}
      >
        {title}
      </Text>
      <XIcon
        as={'button'}
        boxSize={'24px'}
        onClick={onClose}
        color={isDark ? 'background.basic.1' : 'content.1'}
        _focusVisible={{
          outline: 'none !important',
          boxShadow: 'none !important',
        }}
        _focus={{
          outline: 'none !important',
          boxShadow: 'none !important',
        }}
      />
    </Flex>
  )
}
