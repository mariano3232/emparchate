'use client'
import React, { useEffect, useState } from 'react'
import { getProducts } from '../woocommerce'
import type { Product } from '../types'
import ProductCard from '../components/ProductCard'
import FilterMenu from '../components/FilterMenu'
import CategoryMenu from '../components/CategoryMenu'
import Loading from '../components/Loading'

export default function Stock() {

const [products, setProducts] = useState<Product[]>([])
const [loading, setLoading] = useState(true)
const [filtersOpen, setFiltersOpen] = useState(false)
const [categoriesOpen, setCategoriesOpen] = useState(false)

useEffect(() => {
    getProducts()
      .then((res: Product[]) => {
        setProducts(res)
      })
      .finally(() => setLoading(false))
}, [])

return (
    <>
    <section>
        <div className='flex mx-10 gap-5 mt-26 mb-15'>
            <button
                type="button"
                aria-expanded={categoriesOpen}
                onClick={() => {
                    setCategoriesOpen(true)
                    setFiltersOpen(false)
                }}
                className={`border flex gap-4 items-center p-2 rounded-md cursor-pointer ${categoriesOpen ? 'bg-black text-white' : ''}`}
            >
                <img src={categoriesOpen ? '/icons/categoriesWhite.png' : '/icons/categories.png'} alt="" className='h-[14px]'/>
                <p className='text-2xl tracking-[-7%]'>Categoría</p>
            </button>
            <button
                type="button"
                aria-expanded={filtersOpen}
                onClick={() => {
                    setFiltersOpen(true)
                    setCategoriesOpen(false)
                }}
                className={`border flex gap-4 items-end p-2 rounded-md cursor-pointer ${filtersOpen?"bg-black text-white":""}`}
            >
                <img src={filtersOpen?"/icons/filtersWhite.png":"/icons/filters.png"} alt="" className='h-[24px] pb-1'/>
                <p className='text-2xl tracking-[-7%]'>Filtro</p>
            </button>
        </div>
        <CategoryMenu open={categoriesOpen} onClose={() => setCategoriesOpen(false)} />
        <FilterMenu open={filtersOpen} onClose={() => setFiltersOpen(false)} />
        
        {loading ? <Loading /> : (
        <div className="mx-10 mb-30 grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-5">
        {products.map((product) => (
            <ProductCard key={product.id} product={product} />
        ))}
        </div>
        )}
    </section>
    </>
  )
}
