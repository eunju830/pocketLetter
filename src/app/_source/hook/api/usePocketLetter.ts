import { useRouter } from 'next/navigation'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { overlay } from 'overlay-kit'

import { showToast } from '@/components/toaster'
import { PocketLetter } from '@/types/pocketletter'

import { OVERLAY_IDS } from '../../components/drawer/overlayIds'

// Query Keys
export const POCKET_LETTER_KEYS = {
  all: ['pocketletter'] as const,
  detail: (uid: string) => ['pocketletter', uid] as const,
}

// Types
interface GetLetterResponse {
  data: PocketLetter
}

interface CreateLetterRequest {
  uid: string
  title?: string
  letter: string
  imageDescription?: string
  image?: File | null
}

interface DeleteLetterRequest {
  uid: string
}

// API Functions
const getLetterData = async (uid: string): Promise<GetLetterResponse> => {
  const response = await fetch(`/api/data/${uid}`)

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Data not found')
    }
    throw new Error('Failed to fetch data')
  }

  return response.json()
}

const createLetter = async (
  data: CreateLetterRequest,
): Promise<GetLetterResponse> => {
  const formData = new FormData()
  formData.append('uid', data.uid)
  if (data.title) {
    formData.append('title', data.title)
  }
  formData.append('letter', data.letter)
  if (data.imageDescription) {
    formData.append('image_description', data.imageDescription)
  }
  if (data.image) {
    formData.append('image', data.image)
  }

  const response = await fetch('/api/data', {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || 'Failed to create letter')
  }

  return response.json()
}

const deleteLetter = async (uid: string): Promise<{ message: string }> => {
  const response = await fetch(`/api/data/${uid}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || 'Failed to delete letter')
  }

  return response.json()
}

// Hooks
/**
 * GET /api/data/[uid]
 * uid로 편지 데이터를 조회하는 hook
 */
export const useGetLetter = (uid: string) => {
  return useQuery({
    queryKey: POCKET_LETTER_KEYS.detail(uid),
    queryFn: () => getLetterData(uid!),
    enabled: !!uid, // uid가 있을 때만 실행
    retry: 1, // 404는 재시도 안 함
    retryOnMount: false,
  })
}

/**
 * POST /api/data
 * 새로운 편지를 생성하는 hook
 */
export const useCreateLetter = () => {
  const queryClient = useQueryClient()
  const router = useRouter()

  return useMutation({
    mutationFn: createLetter,
    onSuccess: (data, variables) => {
      // 생성된 편지를 캐시에 추가
      queryClient.setQueryData(POCKET_LETTER_KEYS.detail(variables.uid), data)
      // 편지 데이터 쿼리 무효화하여 갱신
      queryClient.invalidateQueries({
        queryKey: POCKET_LETTER_KEYS.detail(variables.uid),
      })
      router.push('/')
      overlay.close(OVERLAY_IDS.CREATE)
      showToast({ description: '편지 작성이 완료되었어요' })
    },
    onError: (error) => {
      showToast({ description: '편지 작성에 실패했어요' })
      console.error(error)
    },
  })
}

/**
 * DELETE /api/data/[uid]
 * 편지를 삭제하는 hook
 */
export const useDeleteLetter = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: DeleteLetterRequest) => deleteLetter(data.uid),
    onSuccess: (_, variables) => {
      queryClient.setQueryData(POCKET_LETTER_KEYS.detail(variables.uid), null)
      overlay.close(OVERLAY_IDS.RESET)
      showToast({ description: '편지가 초기화되었어요' })
    },
    onError: (error) => {
      showToast({ description: '편지 초기화에 실패했어요' })

      console.error('편지 삭제 실패: ' + error.message)
    },
  })
}
