import type { AxiosResponse } from "axios";
import type { NetworkCall } from "../types/networkcall-types";
import { axiosInstance } from "@/utils/axios-instance";

export default async function getProductsApi():Promise<NetworkCall[]> {
  const res: AxiosResponse<NetworkCall[]> =
    await axiosInstance.get("/Products");

  return res?.data;
}
