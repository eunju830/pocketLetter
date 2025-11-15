'use client'

import { useEffect } from 'react'

import { useSearchParams } from 'next/navigation'

import { Center } from '@chakra-ui/react'

import { ENV } from '@/configs/env'
import { useGlobalStore } from '@/stores/global/store'

import { Error } from './_source/components/Error'
import { Home } from './_source/components/Home'
import { Letter } from './_source/components/Letter'
import { Loading } from './_source/components/Loading'
import { useGetLetter } from './_source/hook/api/usePocketLetter'
import { useTagMeUid } from './_source/hook/api/useTagMeUid'

export default function HomePage() {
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
      {shouldShowLoading && <Loading />}
      {shouldShowError && <Error />}
      {shouldShowHome && <Home />}
      {shouldShowLetter && (
        <Letter
          image={letterData?.data?.image_url}
          imageDescription={letterData?.data?.image_description}
          title={letterData?.data?.title}
          letter={letterData?.data?.letter || ''}
        />
      )}
    </Center>
  )
}
