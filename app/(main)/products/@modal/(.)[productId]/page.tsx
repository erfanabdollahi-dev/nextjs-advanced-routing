

import { notFound } from 'next/navigation';
import CloseBtn from '@/components/ui/CloseBtn';

interface ProductDetailPageProps {
  params: Promise<{ productId: string }>;
}

const getProductDetail = async (productId: string): Promise<Product | null> => {
  console.log(productId);
  
  try {
    const res = await fetch(`http://localhost:4000/products/${productId}`, {
      cache: "force-cache",
      next: {
        "revalidate": 3600
      }
    })
    console.log(res);
    
    if (!res.ok) {
      throw new Error('Failed to fetch products');
    }

    const product = await res.json()


    return product
  }
  catch (error) {
    console.error('Error fetching products:', error);
    // Return fallback data or empty array
    return null;
  }
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { productId } = await params
  const product = await getProductDetail(productId);

  
  if (!product) return notFound();

  return (
    <div className='h-screen fixed top-0 left-0 bg-black/15 w-full flex items-center justify-center backdrop-blur-sm' >
    <div className="duration-200 relative container max-w-4xl  px-4 py-8 w-full    bg-white rounded-2xl flex justify-center items-center">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="object-cover w-full h-full"
          />
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-4xl font-bold text-blue-600">${product.price}</p>

          <div className="flex items-center gap-4">
            <span className="text-lg">⭐ {product.rating} / 5</span>

          </div>

          <p className="text-gray-700 text-lg">{product.description}</p>

          <div className="border-t pt-6">
            <h3 className="font-semibold mb-4">Product Details</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Category: {product.category}</li>
              <li>• In Stock: {product.inStock ? '✅ Yes' : '❌ No'}</li>
            </ul>
          </div>

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition text-lg font-semibold">
            Add to Cart
          </button>

        </div>
      </div>

      <CloseBtn/>
    </div>
    </div>
  );
}