import Image from "next/image";
import { FaEye } from "react-icons/fa";
import ProductItem from "../ui/ProductItem";

const getTopRatedProducts = async (): Promise<Product[] | []> => {
    try {
        const res = await fetch("http://localhost:4000/products?_sort=-rating&_page=1&_per_page=3", {
            cache: "force-cache",
            next: {
                "revalidate": 3600
            }
        })

        if (!res.ok) {
            throw new Error('Failed to fetch products');
        }

        const products = (await res.json()).data
        console.log(products);

        return products
    }
    catch (error) {
        console.error('Error fetching products:', error);
        // Return fallback data or empty array
        return [];
    }
}


const TopRatedProducts = async () => {
    const products = await getTopRatedProducts()
    return (
        <section className=" min-h-screen py-25 px-8 bg-gray-50 flex flex-col gap-10 ">
            {/* Header */}
            <div className="text-center ">
                <h2 className="text-4xl font-bold text-gray-800 mb-2">
                    Top Rated Products
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
                <p className="text-gray-500 mt-4">
                    Our customers' favorite picks
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full h-full mx-auto max-w-7xl gap-6 ">
                {products?.map((product) => (
                    <ProductItem product={product} key={product.id} />
                ))}
            </div>
        </section>
    )
}

export default TopRatedProducts