import { instance } from "@/utils/axios-instance";

export default function useDeleteTodo(onGetTodoList: () => void) {
  const onRemoveTodoList = async (key: string) => {
    try {
      const res = await instance.delete(`lists/${key}.json`);
      console.log(res.data);
      await onGetTodoList();
    } catch (err) {
      console.log(err);
    }
  };

  return{
    onRemoveTodoList
  }
}
