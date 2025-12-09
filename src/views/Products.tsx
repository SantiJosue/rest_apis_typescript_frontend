import { Link, useLoaderData, type ActionFunctionArgs } from "react-router-dom"
import { getProducts, updateAvailability } from "../services/ProductService"
import ProductDetail from "../components/ProductDetail"
import type { Product } from "../types"

// eslint-disable-next-line react-refresh/only-export-components
export async function loader() {
  const products = await getProducts()
  
  return products
}

export async function action({request} : ActionFunctionArgs) {
  const data = Object.fromEntries(await request.formData())
  await updateAvailability(Number(data.id))
  
  return {}
}

export default function Products() {
  const products = useLoaderData() as Product[]

  return (
    <>
      <div className="flex justify-between">
          <h2 className="text-4xl font-black text-slate-500">Productos</h2>
          <Link to={"/productos/nuevo"} className="rounded-md bg-indigo-600 p-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500 transition">
              Agregar Producto
          </Link>
      </div>
      {products.length > 0 ? (
        <div className="p-2">
        <table className="w-full mt-5 table-auto">
          <thead className="bg-slate-800 text-white">
              <tr className="text-left">
                  <th className="p-2">Producto</th>
                  <th className="p-2">Precio</th>
                  <th className="p-2">Disponibilidad</th>
                  <th className="p-2">Acciones</th>
              </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <ProductDetail key={product.id} product={product} />
            ))}
          </tbody>
        </table>
      </div>
      ) : (
        <h1>Aquí se mostraran los productos que agregues.</h1>
      )}
    </>
  )
}
