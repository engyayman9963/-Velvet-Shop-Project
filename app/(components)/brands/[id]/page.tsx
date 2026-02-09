import ProductCard from "@/app/_components/productCard/page";
import GetBrandDetails from "@/app/Api/brandDetails.api";
import { IProduct } from "@/app/interface/product.interface";

export default async function BrandDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data: IProduct[] = await GetBrandDetails(id);
  const brandName = data.length > 0 ? data[0].brand.name : "Brand";

 return (
  <div className="min-h-screen bg-linear-to-br from-rose-50 via-pink-50 to-fuchsia-50">
    <div className="max-w-7xl mx-auto px-4 py-14">

   
      <div className="text-center mb-14">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight
          bg-linear-to-r from-rose-600 to-pink-500 bg-clip-text text-transparent">
          {brandName}
        </h1>
        <p className="mt-3 text-gray-600 text-sm sm:text-base">
          Discover the latest pieces from this collection
        </p>
      </div>

      
      {data.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24">
          <div className="w-20 h-20 rounded-full bg-rose-100 flex items-center justify-center mb-6">
            <i className="fa-solid fa-box-open text-rose-500 text-2xl"></i>
          </div>
          <p className="text-gray-500 text-lg font-medium">
            No products available at the moment
          </p>
          <p className="text-sm text-gray-400 mt-1">
            Please check back soon
          </p>
        </div>
      ) : (
        <>
        
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {data.map((product: IProduct) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  </div>
);

}
