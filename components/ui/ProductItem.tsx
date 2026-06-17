
"use client"
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import React from 'react'
import { FaEye } from 'react-icons/fa6'


const ProductItem = ({ product }: { product: Product }) => {
    const router = useRouter()

    const handleFullDetailPage = (e: React.MouseEvent) => {
        // e.preventDefault()
        // e.stopPropagation()
        // router.replace(`/products/${product.id}`)
        window.location.href = `/products/${product.id}`
    }

    return (
        <div key={product.id} className="flex p-4  gap-8 border-1  border-gray-300 flex-col w-full bg-white overflow-hidden rounded-xl">
            <div onClick={handleFullDetailPage} className="img-con  w-full aspect-square rounded-lg flex items-center justify-center relative overflow-hidden ">
                <Image src={product.image} fill alt={product.name} className="object-contain" />
            </div>
            <div className="info h-40">
                <p className="text-lg font-semibold">{product.name}</p>
                <p className="text-2xl mt-2 font-bold">{product.price} $</p>
                <div className="flex justify-between mt-7">
                    <button className="bg-blue-600 text-white hover:bg-blue-700 outline-0  font-medium duration-200 text-md px-4 py-2 rounded-md">Add To Cart</button>
                    <Link href={`/products/${product.id}`} className="flex justify-center items-center p-2 bg-gray-100 hover:bg-gray-200 duration-200  rounded-md"><FaEye size={28} />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default ProductItem