import ProductCard from "@/features/network-call/components/ProductCard";
import useGetProduct from "@/features/network-call/hooks/useGetProduct";
import { Toaster } from "react-hot-toast";

export default function NetworkCallPage() {
  const {products, getProductsLoading} = useGetProduct()
  return (
    <>
      <Toaster />
      <div className="flex flex-col items-center justify-center mt-10">
        <h1 className="font-bold text-2xl mb-5">List Product</h1>
        <div className="overflow-x-auto w-3xl shadow-xl">
          <table className="table">
            {/* head */}
            <thead className="text-black">
              <tr>
                <th>
                  <label>
                    <input type="checkbox" className="checkbox" />
                  </label>
                </th>
                <th>No.</th>
                <th>Image</th>
                <th>Name</th>
                <th>Price</th>
                <th>Stock</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {getProductsLoading && <tr><td><h1>Loading...</h1></td></tr>}
              {!getProductsLoading && products.map((product, index) => (
                <ProductCard
                  imageUrl={product.imageUrl}
                  name={product.name}
                  price={product.price}
                  stocks={product.stocks}
                  index={++index}
                  key={product.objectId}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
