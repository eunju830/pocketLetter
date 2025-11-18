'use client'

import { useEffect } from 'react'

import { useSearchParams } from 'next/navigation'

import { Center } from '@chakra-ui/react'

import { useGetLetter } from '@/app/_source/hook/api/usePocketLetter'
import { useTagMeUid } from '@/app/_source/hook/api/useTagMeUid'
import { ENV } from '@/configs/env'
import { useGlobalStore } from '@/stores/global/store'

import { Letter } from './Letter'

export const HomeContainer = () => {
  const searchParams = useSearchParams()

  const picc = searchParams.get('picc_data')
  const enc = searchParams.get('enc')
  const mac = searchParams.get('cmac')

  // GlobalStore에서 uid 가져오기 및 setter
  const uid = useGlobalStore((state) => state.uid)
  const setUid = useGlobalStore((state) => state.setUid)

  // 1단계: NFC 정보로 uid 조회
  const {
    mutate: getUid,
    isPending: isLoadingUid,
    isError: isUidError,
  } = useTagMeUid({
    options: {
      onSuccess: (data) => {
        console.log('UID 획득 성공:', data)
        // GlobalStore에 uid 저장
        if (data?.data?.uid) {
          setUid(data.data.uid)
        }
      },
      onError: (error) => {
        console.error('UID 획득 실패:', error)
      },
    },
  })

  // 2단계: uid로 편지 데이터 조회 (GlobalStore의 uid 사용)
  const {
    data: letterData,
    isLoading: isLoadingLetter,
    isError: isLetterError,
    error: letterError,
  } = useGetLetter(uid || '')

  // NFC 정보가 있으면 자동으로 uid 조회
  useEffect(() => {
    if (uid) return

    if (picc && enc && mac) {
      getUid({
        projectCode: ENV.TAGME_PROJECT_CODE || '',
        secretCode: ENV.TAGME_SECRET_CODE || '',
        nfc: {
          picc: picc,
          enc: enc,
          mac: mac,
        },
      })
    }
  }, [uid, picc, enc, mac, getUid])

  const isLoading = isLoadingUid || isLoadingLetter
  const hasUid = !!uid

  const hasCriticalError =
    isUidError || (isLetterError && letterError?.message !== 'Data not found')

  const shouldShowLoading = isLoading || (!hasCriticalError && !hasUid)

  const shouldShowError = !isLoading && hasCriticalError
  const shouldShowHome =
    !isLoading && !hasCriticalError && hasUid && !letterData
  const shouldShowLetter =
    !isLoading && !hasCriticalError && hasUid && !!letterData

  return (
    <Center h={'100%'}>
      {/* <Home /> */}
      {/* {shouldShowLoading && <Loading />}
      {shouldShowError && <Error />}
      {shouldShowHome && <Home />}
      {shouldShowLetter && (
        <Letter
          image={letterData?.data?.image_url}
          imageDescription={letterData?.data?.image_description}
          title={letterData?.data?.title}
          letter={letterData?.data?.letter || ''}
        />
      )} */}

      <Letter
        image={
          'data:image/jpeg;base64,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'
        }
        imageDescription={'test'}
        title={'test'}
        letter={
          'data:image/jpeg;base64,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'
        }
      />
    </Center>
  )
}
