import { ICat } from "@/app/interface/cat.interface";
import Link from "next/link";
import Image from "next/image";
export default function CatCard({ cat }: { cat: ICat }) {
  return (
  <div className="rounded-2xl overflow-hidden bg-white border shadow-sm">
    
   
    <div className="relative w-full h-56 overflow-hidden">
      <Image
        src={cat.image}
        alt={cat.name}
        fill
        sizes="(max-width: 768px) 100vw, 25vw"
        className="object-cover transition-transform duration-300 hover:scale-105"
      />
    </div>

   
    <div className="p-4 text-center">
      <h2 className="text-gray-800 text-base font-semibold">
        {cat.name}
      </h2>

      <Link href={`/Categories/${cat._id}`}>
        <span className="inline-block mt-2 text-sm text-pink-500 hover:underline">
          View Category
        </span>
      </Link>
    </div>

  </div>
);

}
