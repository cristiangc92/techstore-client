import { products } from "../data/products"
import ProductCard from "../components/ProductCard"
import Cart from "../components/Cart"
import { useCart } from "../context/CartContext"

export default function Home() {
    const { itemCount } = useCart()

    return (
        <div className="min-h-screen bg-gray-950 text-white">
            <header className="border-b border-gray-800 px-6 py-4">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-violet-400">TechStore</h1>
                    <span className="text-gray-400 text-sm">
                        🛒 {itemCount} {itemCount === 1 ? "item" : "items"}
                    </span>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-10">
                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="flex-1">
                        <h2 className="text-xl font-semibold mb-6">Productos</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                    <div className="w-full lg:w-80 shrink-0">
                        <div className="sticky top-6">
                            <Cart />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}