import { IBrand } from "@/app/interface/brand.interface";
import Link from "next/link";
import Image from "next/image";
export default function BrandCard({ brand }: { brand: IBrand }) {
 return (
  <div
    key={brand._id}
    className="relative rounded-2xl overflow-hidden bg-white border shadow-sm"
  >
    <div className="relative w-full h-48 p-6 overflow-hidden">
      <Image
        src={brand.image}
        alt={brand.name}
        fill
        sizes="(max-width: 768px) 100vw, 20vw"
        className="object-contain transition-transform duration-300 hover:scale-105"
      />
    </div>

    <div className="pb-4 text-center">
      <h2 className="text-gray-800 text-base font-semibold">
        {brand.name}
      </h2>

      <Link href={`/brands/${brand._id}`}>
        <span className="inline-block mt-2 text-sm text-pink-500 hover:underline">
          View brand
        </span>
      </Link>
    </div>
  </div>
);

}
