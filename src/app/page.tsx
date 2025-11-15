import { Suspense } from 'react'

import { HomeContainer } from './_source/components/HomeContainer'

export default function HomePage() {
  return (
    <Suspense>
      <HomeContainer />
    </Suspense>
  )
}
