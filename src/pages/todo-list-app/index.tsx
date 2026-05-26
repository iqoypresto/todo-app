import {
  TodoHeader,
  TodoInput,
  ListFooter,
  ListFooterMobile,
  TodoList,
  AddActivityLayer,
} from "@/features/todo-list-app/components";
import { db } from "@/lib/firebase";
import { ref, push, set } from "firebase/database";
import { useState } from "react";
import ListHeader from "@/features/todo-list-app/components/ListHeader";
import useGetTodoList from "@/features/todo-list-app/hooks/useGetTodoList";
import useDeleteTodo from "@/features/todo-list-app/hooks/useDeleteTodo";

export default function TodoListPage() {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [isAdd, setIsAdd] = useState<boolean>(false);
  const [activityName, setActivityName] = useState<string>("");
  const [filter, setFilter] = useState<string>("");
  const { todoData, onGetTodoList, loading } = useGetTodoList();
  const { onRemoveTodoList } = useDeleteTodo(onGetTodoList);

  const onChangeFilter = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter(e.target.value);
  };

  const onCreateTodo = async (e: React.SubmitEvent<HTMLFormElement>) => {
    // Tambahkan async di sini
    e.preventDefault();

    try {
      // 1. Ambil referensi ke path "lists" di Firebase
      const todoRef = ref(db, "lists");

      // 2. Buat lokasi/ID unik baru di dalam path "lists"
      const newTodoRef = push(todoRef);

      // 3. Set atau masukkan data dummy ke ID unik tersebut
      await set(newTodoRef, {
        name: activityName,
        status: true,
        objectId: newTodoRef.key, // Menggunakan ID unik yang digenerate Firebase sebagai objectId
      });

      console.log("Data berhasil masuk ke Firebase!");

      // 4. Refresh data list setelah berhasil push
      onGetTodoList();
    } catch (error) {
      console.error("Gagal push ke Firebase:", error);
    }

    setIsAdd(false);
    setActivityName("");
  };

  const displayData = Object.keys(todoData).filter((keys) => {
    const data = todoData[keys];
    // 1. Filter berdasarkan teks pencarian (Nama Todo)
    const matchResult = data?.name
      ?.toLowerCase()
      .includes(filter.toLowerCase());
    return matchResult;
  });

  if(loading) return <h1>Loading...</h1>

  return (
    <div className="w-screen h-screen relative overflow-hidden">
      <AddActivityLayer
        isAdd={isAdd}
        onClick={() => setIsAdd(false)}
        value={activityName}
        onChange={(e) => {
          setActivityName(e.target.value);
        }}
        onSubmit={onCreateTodo}
      />
      <div className="bg-[url(/images/bg-hero.png)] h-75 bg-position-[60%_40%]">
        <div className="bg-linear-to-tr from-[#ac2deb]/70 to-[#5596ff8b]/70 h-75"></div>
        <div className="absolute inset-x-0 top-12 bottom-10 md:top-17.5 w-screen flex justify-center">
          <div className="w-135 mx-6 h-full flex flex-col min-h-0">
            {/* header */}
            <TodoHeader />

            {/* input field */}
            <TodoInput
              onFocus={() => setIsActive(true)}
              onChange={onChangeFilter}
            />
            <div
              className={`${isActive ? "" : "opacity-0"} mt-6 bg-white rounded-box shadow-xl min-h-0 overflow-hidden flex flex-col transition-opacity duration-500`}
            >
              {/* list item */}
              <ListHeader
                onClickAdd={() => setIsAdd(true)}
                onClickCloseAdd={() => setIsActive(false)}
              />

              <ul className={`overflow-y-auto flex-1 `}>
                {todoData &&
                  displayData?.map((key: string) => {
                    const data = todoData[key];
                    return (
                      <TodoList
                        name={data?.name}
                        status={data?.status}
                        objectId={key}
                        key={key}
                        onClick={() => {
                          onRemoveTodoList(key);
                        }}
                      />
                    );
                  })}
              </ul>
              <ListFooter length={displayData.length} />
              <ListFooterMobile isActive={isActive} />
            </div>
            <div
              className={` ${isActive ? " " : "opacity-0"} text-center mt-10 flex justify-center text-xs text-gray-400 transition-opacity duration-500`}
            >
              Drag an drop to reorder list
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
