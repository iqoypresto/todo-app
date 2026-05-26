import { useEffect, useState } from "react";
import type { NetworkCall } from "../types/networkcall-types";
import { AxiosError } from "axios";
import toast from "react-hot-toast";
import getProductsApi from "../api/getProductsApi";

export default function useGetProduct() {
  const [products, setProducts] = useState<NetworkCall[]>([]);
  const [getProductsLoading, setGetProductsLoading] = useState<boolean>(true);

  const onGetProducts = async () => {
    try {
        const productData = await getProductsApi()
      setProducts(productData);
    } catch (err) {
      if (err instanceof AxiosError) toast.error(err?.response?.data?.message);
      console.log(err);
    } finally {
      setGetProductsLoading(false);
    }
  };

  useEffect(() => {
    onGetProducts();
  }, []);
  return {
    products,
    getProductsLoading
  }
}
