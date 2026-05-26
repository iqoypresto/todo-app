import { IoPencil } from "react-icons/io5";
import type { ListProps } from "../types/TodoListType";
import { IoMdTrash } from "react-icons/io";

export default function TodoList(props: ListProps) {
  return (
    <li className="flex items-center justify-between w-full gap-3 px-6 border-b border-gray-100 hover:font-bold hover:bg-gray-100 hover:border-none">
      <label className="peer flex gap-3 items-center w-full h-full py-5">
        <input
          type="checkbox"
          className="peer checkbox checkbox-xs checkbox-neutral"
          defaultChecked={!props.status}
        />
        <p className="peer-checked:line-through">{props.name}</p>
      </label>
      <div className="flex items-center gap-3 peer-has-checked:hidden">
        <IoPencil color="green" />
        <IoMdTrash color="red" className="hover:cursor-pointer" onClick={props.onClick} />
      </div>
    </li>
  );
}