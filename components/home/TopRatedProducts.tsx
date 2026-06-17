import Image from "next/image";
import { FaEye } from "react-icons/fa";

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
                    <div key={product.id} className="flex p-4  gap-8 border-1  border-gray-300 flex-col w-full bg-white overflow-hidden rounded-xl">
                        <div className="img-con w-full aspect-square rounded-lg flex items-center justify-center relative overflow-hidden ">
                            <Image src={product.image} fill alt={product.name} className="object-contain" />
                        </div>
                        <div className="info h-40">
                            <p className="text-lg font-semibold">{product.name}</p>
                            <p className="text-2xl mt-2 font-bold">{product.price} $</p>
                            <div className="flex justify-between mt-7">
                                <button className="bg-blue-600 text-white hover:bg-blue-700 outline-0  font-medium duration-200 text-md px-4 py-2 rounded-md">Add To Cart</button>
                                <button className="flex justify-center items-center p-2 bg-gray-100 hover:bg-gray-200 duration-200  rounded-md"><FaEye size={28} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default TopRatedProducts