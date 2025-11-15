import { defineRecipe } from '@chakra-ui/react'

export const textareaRecipe = defineRecipe({
  className: 'chakra-textarea',
  base: {
    width: '100%',
    minWidth: '0',
    minHeight: '258px',
    outline: '0',
    position: 'relative',
    appearance: 'none',
    textAlign: 'start',
    p: '12px',
    border: '1px solid',
    borderColor: 'grey.2',
    borderRadius: '10px',
    color: 'grey.8',
    textStyle: 'pre-body-5',
    resize: 'none',
    _placeholder: {
      color: 'grey.5',
    },
    _disabled: {
      layerStyle: 'disabled',
    },
    '--focus-color': 'colors.colorPalette.focusRing',
    '--error-color': 'colors.border.error',
    _invalid: {
      focusRingColor: 'var(--error-color)',
      borderColor: 'var(--error-color)',
    },
  },

  defaultVariants: {},
})
