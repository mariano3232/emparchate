import Link from "next/link";

const payments: Array<{ src: string; alt: string } | null> = [
  { src: "/icons/footer/visa.png", alt: "Visa" },
  { src: "/icons/footer/visa.png", alt: "Visa" },
  { src: "/icons/footer/visa.png", alt: "Visa" },
  { src: "/icons/footer/visa.png", alt: "Visa" },
  { src: "/icons/footer/visa.png", alt: "Visa" },
  { src: "/icons/footer/visa.png", alt: "Visa" },
  { src: "/icons/footer/visa.png", alt: "Visa" },
  { src: "/icons/footer/visa.png", alt: "Visa" },
  { src: "/icons/footer/visa.png", alt: "Visa" },
  { src: "/icons/footer/visa.png", alt: "Visa" },
];

export default function Footer() {
  return (
    <footer className="w-full">
      <div className="flex flex-col items-start justify-between gap-12 bg-[#C6D66B] px-6 pt-[40px] pb-[100px] lg:flex-row lg:px-[83px]">
        <div className="flex items-center gap-[74px] pt-[20px] text-[18px] tracking-[-0.96px] text-[#30231F]">
          <nav className="flex flex-col gap-4">
            <Link href="/" className="font-medium leading-none">
              Explorar
            </Link>
            <Link href="/stock" className="leading-none">
              Stock
            </Link>
            <Link href="/faqs" className="leading-none">
              FAQs
            </Link>
            <p className="leading-none">Contacto</p>
          </nav>
          <nav className="flex flex-col gap-4">
            <p className="leading-6">Test de parches</p>
            <p className="leading-none">¿Porque comprar paches?</p>
          </nav>
        </div>

        <div className="grid grid-cols-6 gap-x-[13px] gap-y-[18px]">
          {payments.map((item, index) =>
            item ? (
              <img
                key={index}
                src={item.src}
                alt={item.alt}
                className="w-[50px] rounded-[2.823px] object-cover"
              />
            ) : (
              <div
                key={index}
                className="h-[37px] w-[70px] rounded-[2.823px] bg-[#F5F3ED]"
              />
            ),
          )}
        </div>
      </div>

      <div className="flex h-[120px] items-center justify-between gap-6 bg-[#322521] px-6 lg:px-[50px]">
        <p className="m-0 text-7xl leading-none tracking-[-0.07em] whitespace-nowrap text-[#F5F3ED]">
          Emparchate
        </p>
        <div className="flex shrink-0 gap-[17px]">
          <img src="/icons/footer/social-1.svg" alt="" width={70} height={70} />
          <img src="/icons/footer/social-2.svg" alt="" width={70} height={70} />
        </div>
      </div>
    </footer>
  );
}
