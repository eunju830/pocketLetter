import { defineRecipe } from '@chakra-ui/react'

export const buttonRecipe = defineRecipe({
  className: 'chakra-button',
  base: {
    display: 'inline-flex',
    appearance: 'none',
    alignItems: 'center',
    justifyContent: 'center',
    userSelect: 'none',
    position: 'relative',
    borderRadius: '10px',
    whiteSpace: 'nowrap',
    verticalAlign: 'middle',
    borderWidth: '1px',
    borderColor: 'transparent',
    cursor: 'button',
    flexShrink: '0',
    outline: '0',
    lineHeight: '1.2',
    isolation: 'isolate',
    fontWeight: 'medium',
    transitionProperty: 'common',
    transitionDuration: 'moderate',
    focusVisibleRing: 'outside',
    _disabled: {
      layerStyle: 'disabled',
    },
    _icon: {
      flexShrink: '0',
    },
    _focusVisible: {
      outline: 'none',
      boxShadow: 'none',
    },
  },
  variants: {
    size: {
      sm: {
        h: '38px',
        textStyle: 'ridi-14',
        p: '8px 16px',
      },
      md: {
        h: '48px',
        textStyle: 'pre-heading-4',
      },
      lg: {
        h: '52px',
        textStyle: 'pre-heading-5',
      },
    },
    variant: {
      primary: {
        bg: 'primary.1',
        color: 'grey.0',
      },
      outline: {
        bg: 'grey.0',
        color: 'grey.8',
        borderColor: 'grey.3',
      },
    },
  },
  defaultVariants: {
    size: 'md',
    variant: 'primary',
  },
})
