import { IoMdClose } from "react-icons/io";
import type { ListHeaderProps } from "../types/ListHeaderType";

export default function ListHeader(props: ListHeaderProps) {
  return (
    <div className="px-6 py-5 flex justify-between items-center">
      <button
        className="border border-gray-100 text-xs py-1 px-2 rounded-full bg-green-500 text-white hover:cursor-pointer hover:bg-green-700"
        onClick={props.onClickAdd}
      >
        + New
      </button>
      <IoMdClose
        onClick={props.onClickCloseAdd}
        className="hover:cursor-pointer hover:scale-125"
      />
    </div>
  );
}
