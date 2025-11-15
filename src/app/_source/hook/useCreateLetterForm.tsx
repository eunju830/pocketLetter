import { yupResolver } from '@hookform/resolvers/yup'

import { useForm } from 'react-hook-form'
import * as yup from 'yup'

export interface CreateLetterFormData {
  title?: string
  letter: string
  imageDescription?: string
  image?: File | null
}

const createLetterSchema = yup.object({
  title: yup.string().optional(),
  letter: yup
    .string()
    .required('편지 내용을 입력해주세요.')
    .max(10000, '편지 내용은 10,000자를 초과할 수 없습니다.'),
  imageDescription: yup.string().optional(),
  image: yup.mixed<File>().nullable().optional(),
})

export const useCreateLetterForm = () => {
  const form = useForm<CreateLetterFormData>({
    resolver: yupResolver(createLetterSchema),
    defaultValues: {
      title: '',
      letter: '',
      imageDescription: '',
      image: null,
    },
    mode: 'onChange',
  })

  return form
}
