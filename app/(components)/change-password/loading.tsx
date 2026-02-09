export default function ChangePasswordLoading() {
    return (
  <div className="flex flex-col justify-center items-center h-[calc(100vh-64px)] bg-linear-to-br from-[#f7f2f4] to-white">
    <div className="relative mb-6">
    
      <div className="w-20 h-20 rounded-full border-4 border-pink-100" />

     
      <div className="absolute top-0 left-0 w-20 h-20 rounded-full border-4 border-transparent border-t-pink-500 animate-spin" />

    
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-pink-500 rounded-full" />
    </div>

    <p className="text-base font-semibold tracking-wide text-gray-700 animate-pulse">
      Velvet Shop Loading…
    </p>
  </div>
);

}
