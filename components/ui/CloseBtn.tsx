'use client'
import { useRouter } from 'next/navigation'
import React from 'react'
import { IoMdClose } from 'react-icons/io'

const CloseBtn = () => {
  const router = useRouter()
  return (
    <IoMdClose className='absolute top-5 right-5' size={25} onClick={()=>router.back()}  />
  )
}

export default CloseBtn