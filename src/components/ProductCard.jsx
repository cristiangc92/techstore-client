import { useCart } from "../context/CartContext"

export default function ProductCard({ product }) {
    const { addToCart } = useCart()

    const formatPrice = (price) =>
        new Intl.NumberFormat("es-AR", {
            style: "currency",
            currency: "ARS",
            maximumFractionDigits: 0
        }).format(price)

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-violet-500 transition">
            <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-cover"
            />
            <div className="p-4 flex flex-col gap-3">
                <h3 className="text-white font-semibold text-lg">{product.title}</h3>
                <p className="text-gray-400 text-sm">{product.description}</p>
                <div className="flex items-center justify-between mt-2">
                    <span className="text-violet-400 font-bold text-xl">
                        {formatPrice(product.price)}
                    </span>
                    <button
                        onClick={() => addToCart(product)}
                        className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition"
                    >
                        Agregar
                    </button>
                </div>
            </div>
        </div>
    )
}