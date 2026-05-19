import { useEffect } from "react"
import { useCart } from "../context/CartContext"
import { Link } from "react-router-dom"

export default function Success() {
    const { clearCart } = useCart()

    useEffect(() => {
        clearCart()
    }, [])

    return (
        <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-10 max-w-md w-full text-center flex flex-col gap-6">
                <div className="text-6xl">✅</div>
                <h1 className="text-2xl font-bold">¡Pago exitoso!</h1>
                <p className="text-gray-400">
                    Tu compra fue procesada correctamente. Recibirás un email con los detalles.
                </p>
                <Link
                    to="/"
                    className="bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl font-semibold transition"
                >
                    Volver a la tienda
                </Link>
            </div>
        </div>
    )
}