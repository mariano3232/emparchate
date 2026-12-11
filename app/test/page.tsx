'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useTest } from '../components/TestProvider'

export default function TestPage() {
  const { openTest } = useTest()
  const router = useRouter()

  useEffect(() => {
    openTest()
    router.replace('/')
  }, [openTest, router])

  return null
}
