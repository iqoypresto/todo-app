import { instance } from "@/utils/axios-instance";
import { useEffect, useState } from "react";
import type { Lists } from "../types/TodoListType";

export default function useGetTodoList() {
  const [todoData, setTodoData] = useState<Lists>({});
  const [loading, setLoading] = useState<boolean>(true)
  const onGetTodoList = async () => {
    try {
      const res = await instance.get("/lists.json");

      setTodoData(res?.data);
    } catch (err) {
      console.log("Error mengambil data:", err);
    } finally {
      setLoading(false)
    }
  };

  useEffect(() => {
    onGetTodoList()
  }, [])

  return{
    todoData,
    onGetTodoList,
    loading
  };
}
