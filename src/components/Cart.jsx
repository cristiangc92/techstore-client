import { useState } from "react"
import { useCart } from "../context/CartContext"
import axios from "axios"

export default function Cart() {
    const { cart, removeFromCart, updateQuantity, total, itemCount, clearCart } = useCart()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const formatPrice = (price) =>
        new Intl.NumberFormat("es-AR", {
            style: "currency",
            currency: "ARS",
            maximumFractionDigits: 0
        }).format(price)

    const handleCheckout = async () => {
        setLoading(true)
        setError(null)

        try {
            const { data } = await axios.post(
                `${import.meta.env.VITE_API_URL}/payment/create-preference`,
                { items: cart }
            )
            window.location.href = data.initPoint
        } catch (error) {
            setError("Error al procesar el pago. Intentá de nuevo.")
        } finally {
            setLoading(false)
        }
    }

    if (cart.length === 0) {
        return (
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <h2 className="text-white font-bold text-xl mb-4">
                    Carrito
                </h2>
                <p className="text-gray-400 text-sm">Tu carrito está vacío.</p>
            </div>
        )
    }

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col gap-4">
            <h2 className="text-white font-bold text-xl">
                Carrito ({itemCount} {itemCount === 1 ? "item" : "items"})
            </h2>

            <div className="flex flex-col gap-3">
                {cart.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 border-b border-gray-800 pb-3"
                    >
                        <div className="flex-1">
                            <p className="text-white text-sm font-semibold">{item.title}</p>
                            <p className="text-gray-400 text-xs">{formatPrice(item.price)} c/u</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="bg-gray-800 text-white w-7 h-7 rounded-lg text-sm font-bold hover:bg-gray-700 transition"
                            >
                                -
                            </button>
                            <span className="text-white text-sm w-4 text-center">
                                {item.quantity}
                            </span>
                            <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="bg-gray-800 text-white w-7 h-7 rounded-lg text-sm font-bold hover:bg-gray-700 transition"
                            >
                                +
                            </button>
                        </div>
                        <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-400 hover:text-red-300 text-xs transition"
                        >
                            Eliminar
                        </button>
                    </div>
                ))}
            </div>

            <div className="flex justify-between items-center pt-2">
                <span className="text-gray-400 text-sm">Total</span>
                <span className="text-violet-400 font-bold text-xl">
                    {formatPrice(total)}
                </span>
            </div>

            {error && (
                <p className="text-red-400 text-sm text-center">{error}</p>
            )}

            <button
                onClick={handleCheckout}
                disabled={loading}
                className="bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-60"
            >
                {loading ? "Procesando..." : "Pagar con MercadoPago"}
            </button>

            <button
                onClick={clearCart}
                className="text-gray-500 hover:text-gray-400 text-sm text-center transition"
            >
                Vaciar carrito
            </button>
        </div>
    )
}