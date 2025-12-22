import { useEffect, useState } from "react"
import { deleteProduct, getProductById } from "../services/ProductService"
import type { Product } from "../types"
import { formatCurrency } from "../utils"
import { useNavigate, type ActionFunctionArgs, useFetcher } from "react-router-dom"
import { toast } from "sonner"
import ConfirmModal from "./ConfirmModal"

type ProductDetailProps = {
    product: Product
}

// eslint-disable-next-line react-refresh/only-export-components
export async function action({params} : ActionFunctionArgs) {  
    const productId = Number(params.id)

    if(isNaN(productId)) {
        throw new Error("ID no válido")
    }

    const product = await getProductById(productId)

    if(!product) {
        throw new Error("El producto no existe")
    }

    await deleteProduct(product.id)
    return "deleted"
}

export default function ProductDetail({product} : ProductDetailProps) {
    const isAvailability = product.availability
    const fetcher = useFetcher()
    const [isModalOpen, setIsModalOpen] = useState(false)  
    const navigate = useNavigate()
    
    useEffect(() => {
        if(fetcher.data === "deleted") {
            toast.success("Producto eliminado", {
                description: "Se eliminó correctamente de la base de datos",
            })
        }
    }, [fetcher.data])

    const handleDeleteClick = () => setIsModalOpen(true)
    const cancelDelete = () => setIsModalOpen(false)
    const confirmDelete = () => {
        fetcher.submit(
            {},
            {
                method: "POST",
                action: `productos/${product.id}/eliminar`
            }
        )
    }

    return (
    <>
        <ConfirmModal open={isModalOpen} message="Eliminar completamente este producto?" onCancel={cancelDelete} onConfirm={confirmDelete} />
        <tr className="border-b font-medium">
            <td className="p-3 text-lg text-gray-800">
                {product.name}
            </td>
            <td className="p-3 text-lg text-gray-800">
                {formatCurrency(product.price)}
            </td>
            <td className="p-3 text-lg">
                <fetcher.Form method="POST">
                    <button
                        type="submit"
                        name="id"
                        value={product.id}
                        onClick={() => !product.availability}
                        className={`${isAvailability ? "text-black" : "text-red-600"} rounded-lg p-2 text-sm w-full cursor-pointer font-bold border border-slate-600 hover:bg-gray-100`}
                    >
                        {isAvailability ? "Disponible" : "No Disponible"}
                    </button>
                </fetcher.Form>
            </td>
            <td className="p-3 text-lg text-gray-800 ">
                <div className="flex gap-2 items-center">
                    <button 
                        onClick={() => navigate(`productos/${product.id}/editar`)}
                        className="cursor-pointer bg-indigo-600 text-white rounded-lg w-full p-2 font-bold text-sm text-center transition hover:opacity-80">
                        Editar
                    </button>
                    
                    <button 
                        onClick={handleDeleteClick}
                        className="cursor-pointer bg-red-600 text-white rounded-lg w-full p-2 font-bold text-sm text-center transition hover:opacity-80"
                        >
                        Eliminar
                    </button>
                </div>
            </td>
        </tr> 
    </>
  )
}