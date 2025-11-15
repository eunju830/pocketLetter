import { useMutation } from '@tanstack/react-query'

import { UseMutationParams } from '@/types/module/react-query/use-mutation-params'

import { TagMeUidRequest, TagMeUidResponse, postTagMeUid } from '../../api'

export const useTagMeUid = ({
  options,
}: UseMutationParams<typeof postTagMeUid>) => {
  return useMutation<TagMeUidResponse, Error, TagMeUidRequest>({
    mutationFn: postTagMeUid,
    ...options,
  })
}
