import { type Dispatch } from "react"

type ProductFilterProps = {
  value: string
  onChange: Dispatch<React.SetStateAction<string>>
  availability: "all" | "available" | "unvailable"
  priceOrder: "none" | "asc" | "desc"
  setAvailability: (value: "all" | "available" | "unvailable") => void
  setPriceOrder: Dispatch<React.SetStateAction<"none" | "asc" | "desc">>
}

export default function ProductFilter({value, onChange, availability, setAvailability, priceOrder, setPriceOrder} : ProductFilterProps) {
  return (
    <>
        <div className="flex gap-4">
            <input 
                type="text"
                placeholder="Buscar por nombre..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="p-2 border border-gray-400 rounded-xs outline-0"
            />
            <select 
              className="p-2 border border-gray-400 rounded-xs outline-0"
              value={availability}
              onChange={(e) => setAvailability(e.target.value as ProductFilterProps["availability"])}
            >
              <option value="all">Todos</option>
              <option value="available">Disponible</option>
              <option value="unvailable">No Disponible</option>
            </select>

            <div className="flex gap-2">
              <select 
                className="p-2 border border-gray-400 rounded-xs outline-0"
                value={priceOrder}
                onChange={e => setPriceOrder(e.target.value as ProductFilterProps["priceOrder"])}
              >
                <option value="none">Sin orden</option>
                <option value="asc">Precio: menor a mayor</option>
                <option value="desc">Precio: mayor a menor</option>
              </select>
            </div>
        </div>
    </>
  )
}
