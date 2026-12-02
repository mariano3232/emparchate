'use client'
import { useEffect, useState } from "react";
import { getProducts } from "./services";
import type { Product } from "./types";
import { formatPrice } from "./utils";
import ProductCard from "./components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    getProducts().then((res: Product[]) => {
      setProducts(res)
    })
  }, [])

  return (
    <main className="text-[#30231F]">
      <section className="relative aspect-[5/2] mt-15 w-full bg-[url('/images/china.png')] bg-cover bg-no-repeat">
        <h1 className="absolute top-1/2 left-6 max-w-[12ch] -translate-y-1/2 text-4xl leading-[0.95] font-normal tracking-tight sm:left-10 sm:text-5xl md:text-[68px]">
          Soluciones que se pegan.
        </h1>
      </section>
      
      <div className="flex justify-around mt-30">
        <div className="border h-100 w-100"/>
        <div className="border h-100 w-100"/>
        <div className="border h-100 w-100"/>
      </div>
      

      <section className="mx-10 mt-24 grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-4">
        {products.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>

      <section className="mx-10 mt-24 mb-16">
        <h2 className="text-7xl w-fit mx-auto tracking-tight font-normal lowercase">modo de uso</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mx-30">
          <div>
            <img src="/images/use1.png" className="" />
            <p className="text-[27px] m-5 mr-15 tracking-[-7%] leading-none">(1) Despegar el parche de la caja por bla bla  bla bla. bla.</p>
          </div>
          <div>
            <img src="/images/use2.png" className="" />
            <p className="text-[27px] m-5 mr-15 tracking-[-7%] leading-none">(2) Controlar que el parche este en condiciones bla  bla.</p>
          </div>
          <div>
            <img src="/images/use3.png" className="" />
            <p className="text-[27px] m-5 mr-15 tracking-[-7%] leading-none">(3) Aplicar sobre una zona sin vello bla  blabla  blabla  bla.</p>
          </div>
        </div>
      </section>

      <section className="mx-10 mt-24 mb-16">
        <h2 className="text-7xl w-fit mx-auto tracking-tight font-normal lowercase">¿Por que elegir parches?</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mx-30">
          <div>
            <img src="/images/use1.png" className="" />
            <p className="text-[27px] m-5 mr-15 tracking-[-7%] leading-none">(1) Despegar el parche de la caja por bla bla  bla bla. bla.</p>
          </div>
          <div>
            <img src="/images/use2.png" className="" />
            <p className="text-[27px] m-5 mr-15 tracking-[-7%] leading-none">(2) Controlar que el parche este en condiciones bla  bla.</p>
          </div>
          <div>
            <img src="/images/use3.png" className="" />
            <p className="text-[27px] m-5 mr-15 tracking-[-7%] leading-none">(3) Aplicar sobre una zona sin vello bla  blabla  blabla  bla.</p>
          </div>
        </div>
      </section>

    </main>
  );
}
