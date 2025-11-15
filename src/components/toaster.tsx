'use client'

import {
  Toaster as ChakraToaster,
  Portal,
  Text,
  Toast,
  createToaster,
} from '@chakra-ui/react'

const toaster = createToaster({
  placement: 'bottom',
  pauseOnPageIdle: true,
  duration: 3000,
})

interface ToastOptions {
  description?: string
  action?: { label: string; onClick: () => void }
}

export const showToast = ({ description, action }: ToastOptions) => {
  toaster.create({
    description,
    action,
  })
}

export const Toaster = () => {
  return (
    <Portal>
      <ChakraToaster toaster={toaster} insetInline={{ mdDown: '4' }}>
        {(toast) => (
          <Toast.Root
            w={'auto'}
            h={'48px'}
            maxWidth={'90%'}
            p={'12px 16px'}
            bg={'transparent.basic.3'}
            borderRadius={'8px'}
          >
            {toast.description && (
              <Text textStyle={'pre-body-7'} color={'grey.0'}>
                {toast.description}
              </Text>
            )}
            {toast.action && (
              <Text
                as="button"
                textStyle={'pre-body-7'}
                color={'grey.0'}
                onClick={toast.action.onClick}
              >
                {toast.action.label}
              </Text>
            )}
          </Toast.Root>
        )}
      </ChakraToaster>
    </Portal>
  )
}
