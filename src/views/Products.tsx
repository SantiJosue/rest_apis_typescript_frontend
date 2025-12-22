import { Link, useLoaderData, type ActionFunctionArgs } from "react-router-dom"
import { getProducts, updateAvailability } from "../services/ProductService"
import ProductDetail from "../components/ProductDetail"
import type { Product } from "../types"
import ProductFilter from "../components/ProductFilter"
import { useState } from "react"

// eslint-disable-next-line react-refresh/only-export-components
export async function loader() {
  const products = await getProducts()
  
  return products
}

// eslint-disable-next-line react-refresh/only-export-components
export async function action({request} : ActionFunctionArgs) {
  const data = Object.fromEntries(await request.formData())
  await updateAvailability(Number(data.id))
  
  return {}
}

export default function Products() {
  const products = useLoaderData() as Product[]
  const [search, setSearch] = useState("")
  const [availability, setAvailability] = useState<"all" | "available" | "unvailable">("all")
  const [priceOrder, setPriceOrder] = useState<"none" | "asc" | "desc">("none")
  
  const filteredProducts = products
    .filter((product) => {
      const matchesName = product.name.toLowerCase().includes(search.toLowerCase())
      const matchesAvailability = availability === "all" ? true : availability === "available" ? product.availability === true : product.availability === false
      return matchesName && matchesAvailability  
    })
    .sort((a, b) => {
      if(priceOrder === "asc") return a.price - b.price
      if(priceOrder === "desc") return b.price - a.price
      return 0
    })

  return (
    <>
      <div className="flex justify-between ml-2">
        <div className="flex flex-col gap-2">
          <h2 className="text-4xl font-black text-slate-500">Productos</h2>
          <ProductFilter
            value={search}
            onChange={setSearch}
            availability={availability}
            setAvailability={setAvailability}
            priceOrder={priceOrder}
            setPriceOrder={setPriceOrder}
          />
        </div>
          <Link to={"/productos/nuevo"} className="h-11 rounded-md bg-indigo-600 p-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500 transition">
              Agregar Producto
          </Link>
      </div>
      {products.length > 0 ? (
        <div className="p-2">
        <table className="w-full mt-5 table-auto">
          <thead className="bg-slate-800 text-white">
              <tr className="text-left">
                  <th scope="col" className="p-2">Producto</th>
                  <th scope="col" className="p-2">Precio</th>
                  <th scope="col" className="p-2">Disponibilidad</th>
                  <th scope="col" className="p-2">Acciones</th>
              </tr>
          </thead>
          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
              <ProductDetail key={product.id} product={product} />
            ))
            ) : (
              <tr>
                <td colSpan={4} className="text-center p-4 text-gray-500">
                  No se encontraron productos
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      ) : (
        <div className="text-center mt-5">
          <h1>Aquí se mostraran los productos que agregues.</h1>
        </div>
      )}
    </>
  )
}
