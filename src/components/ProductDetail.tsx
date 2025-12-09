import { deleteProduct, getProductById } from "../services/ProductService"
import type { Product } from "../types"
import { formatCurrency } from "../utils"
import { useNavigate, type ActionFunctionArgs, redirect, useFetcher } from "react-router-dom"

type ProductDetailProps = {
    product: Product
}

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
    return redirect("/")
}

export default function ProductDetail({product} : ProductDetailProps) {
    const isAvailability = product.availability
    const fetcher = useFetcher()
    
    const navigate = useNavigate()

    return (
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
                    className="cursor-pointer bg-indigo-600 text-white rounded-lg w-full p-2 font-bold text-sm text-center">
                    Editar
                </button>
                
                <fetcher.Form className="w-full" method="POST" action={`productos/${product.id}/eliminar`} onSubmit={ (e) => {
                    if(!confirm("¿Eliminar completamente?")) {
                        e.preventDefault()
                    }
                } }>
                    <input type="submit"
                        value={"Eliminar"}
                        className="cursor-pointer bg-red-600 text-white rounded-lg w-full p-2 font-bold text-sm text-center"
                    />
                </fetcher.Form>
            </div>
        </td>
    </tr> 
  )
}
