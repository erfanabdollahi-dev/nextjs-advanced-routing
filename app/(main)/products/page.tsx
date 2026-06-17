import ProductItem from '@/components/ui/ProductItem';
import React from 'react'
const getProducts = async (): Promise<Product[] | []> => {
  try {
    const res = await fetch("http://localhost:4000/products", {
      cache: "force-cache",
      next: {
        "revalidate": 3600
      }
    })

    if (!res.ok) {
      throw new Error('Failed to fetch products');
    }

    const products = await res.json()


    return products
  }
  catch (error) {
    console.error('Error fetching products:', error);
    // Return fallback data or empty array
    return [];
  }
}

const Products = async () => {
  const products = await getProducts()
  return (
    <section className=" min-h-screen py-25 px-8 bg-gray-50 flex flex-col gap-10 ">
      {/* Header */}
      <div className="text-center ">
        <h2 className="text-4xl font-bold text-gray-800 mb-2">
          Products List
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full h-full mx-auto max-w-7xl gap-6 ">
        {products?.map((product) => (
          <ProductItem product={product} key={product.id} />
        ))}
      </div>
    </section>
  )
}

export default Products